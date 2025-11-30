import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma';
import { authOptions } from '@/lib/auth';

// GET /api/bookings/[id] - Get a specific booking
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    const { id } = await params;

    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        owner: {
          select: { id: true, name: true, email: true, phone: true, avatar: true },
        },
        walker: {
          select: { id: true, name: true, email: true, phone: true, avatar: true },
        },
        dog: true,
        walk: {
          include: {
            locationUpdates: {
              orderBy: { timestamp: 'asc' },
            },
            photos: true,
          },
        },
        review: {
          include: {
            reviewer: { select: { id: true, name: true, avatar: true } },
          },
        },
      },
    });

    if (!booking) {
      return NextResponse.json({ success: false, error: 'Booking not found' }, { status: 404 });
    }

    // Only owner, walker, or admin can view
    const isOwner = booking.ownerId === session.user.id;
    const isWalker = booking.walkerId === session.user.id;
    const isAdmin = session.user.role === 'ADMIN';

    if (!isOwner && !isWalker && !isAdmin) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }

    return NextResponse.json({ success: true, data: booking });
  } catch (error) {
    console.error('Error fetching booking:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch booking' },
      { status: 500 }
    );
  }
}

// PUT /api/bookings/[id] - Update a booking (status changes)
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    const { id } = await params;

    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: { dog: true, owner: true, walker: true },
    });

    if (!booking) {
      return NextResponse.json({ success: false, error: 'Booking not found' }, { status: 404 });
    }

    const body = await request.json();
    const { status, paymentStatus } = body;

    const isOwner = booking.ownerId === session.user.id;
    const isWalker = booking.walkerId === session.user.id;
    const isAdmin = session.user.role === 'ADMIN';

    // Validate status transitions
    if (status) {
      // Walker can accept/decline pending bookings
      if (status === 'CONFIRMED' && booking.status === 'PENDING') {
        if (!isWalker && !isAdmin) {
          return NextResponse.json({ success: false, error: 'Only walker can confirm' }, { status: 403 });
        }
      }

      // Owner or walker can cancel
      if (status === 'CANCELLED') {
        if (!isOwner && !isWalker && !isAdmin) {
          return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
        }
      }

      // Walker can start walk
      if (status === 'IN_PROGRESS' && booking.status === 'CONFIRMED') {
        if (!isWalker && !isAdmin) {
          return NextResponse.json({ success: false, error: 'Only walker can start walk' }, { status: 403 });
        }

        // Create walk record
        await prisma.walk.create({
          data: {
            bookingId: id,
            startTime: new Date(),
            status: 'IN_PROGRESS',
          },
        });
      }

      // Walker can complete walk
      if (status === 'COMPLETED' && booking.status === 'IN_PROGRESS') {
        if (!isWalker && !isAdmin) {
          return NextResponse.json({ success: false, error: 'Only walker can complete walk' }, { status: 403 });
        }

        // Update walk record
        await prisma.walk.updateMany({
          where: { bookingId: id },
          data: {
            endTime: new Date(),
            status: 'COMPLETED',
          },
        });
      }
    }

    const updatedBooking = await prisma.booking.update({
      where: { id },
      data: {
        status: status || undefined,
        paymentStatus: paymentStatus || undefined,
      },
      include: {
        owner: { select: { id: true, name: true, avatar: true } },
        walker: { select: { id: true, name: true, avatar: true } },
        dog: true,
      },
    });

    // Create notifications based on status change
    if (status === 'CONFIRMED') {
      await prisma.notification.create({
        data: {
          userId: booking.ownerId,
          type: 'BOOKING_CONFIRMED',
          title: 'Booking Confirmed',
          message: `${booking.walker?.name} has confirmed the walk for ${booking.dog.name}`,
          data: JSON.stringify({ bookingId: id }),
        },
      });
    } else if (status === 'CANCELLED') {
      const notifyUserId = isOwner ? booking.walkerId : booking.ownerId;
      if (notifyUserId) {
        await prisma.notification.create({
          data: {
            userId: notifyUserId,
            type: 'BOOKING_CANCELLED',
            title: 'Booking Cancelled',
            message: `The walk for ${booking.dog.name} has been cancelled`,
            data: JSON.stringify({ bookingId: id }),
          },
        });
      }
    }

    return NextResponse.json({ success: true, data: updatedBooking });
  } catch (error) {
    console.error('Error updating booking:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update booking' },
      { status: 500 }
    );
  }
}

// DELETE /api/bookings/[id] - Delete a booking
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    const { id } = await params;

    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const booking = await prisma.booking.findUnique({ where: { id } });

    if (!booking) {
      return NextResponse.json({ success: false, error: 'Booking not found' }, { status: 404 });
    }

    // Only admin can delete bookings
    if (session.user.role !== 'ADMIN') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }

    await prisma.booking.delete({ where: { id } });

    return NextResponse.json({ success: true, message: 'Booking deleted successfully' });
  } catch (error) {
    console.error('Error deleting booking:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete booking' },
      { status: 500 }
    );
  }
}
