import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma';
import { authOptions } from '@/lib/auth';

// GET /api/bookings - Get bookings for current user
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const role = session.user.role;

    const where: any = {};

    // Filter by role
    if (role === 'OWNER') {
      where.ownerId = session.user.id;
    } else if (role === 'WALKER') {
      where.walkerId = session.user.id;
    }
    // ADMIN can see all bookings

    if (status) {
      where.status = status;
    }

    const bookings = await prisma.booking.findMany({
      where,
      include: {
        owner: {
          select: { id: true, name: true, avatar: true, phone: true },
        },
        walker: {
          select: { id: true, name: true, avatar: true, phone: true },
        },
        dog: true,
        walk: true,
        review: true,
      },
      orderBy: { scheduledDate: 'desc' },
    });

    return NextResponse.json({ success: true, data: bookings });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

// POST /api/bookings - Create a new booking
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    if (session.user.role !== 'OWNER') {
      return NextResponse.json(
        { success: false, error: 'Only owners can create bookings' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const {
      walkerId,
      dogId,
      scheduledDate,
      duration,
      walkType,
      pickupAddress,
      pickupLat,
      pickupLng,
      specialInstructions,
      price,
    } = body;

    // Validate required fields
    if (!walkerId || !dogId || !scheduledDate || !pickupAddress || !price) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Verify the dog belongs to the owner
    const dog = await prisma.dog.findUnique({
      where: { id: dogId },
    });

    if (!dog || dog.ownerId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: 'Invalid dog selection' },
        { status: 400 }
      );
    }

    // Verify the walker exists
    const walker = await prisma.user.findUnique({
      where: { id: walkerId, role: 'WALKER' },
    });

    if (!walker) {
      return NextResponse.json(
        { success: false, error: 'Walker not found' },
        { status: 400 }
      );
    }

    const booking = await prisma.booking.create({
      data: {
        ownerId: session.user.id,
        walkerId,
        dogId,
        scheduledDate: new Date(scheduledDate),
        duration: duration || 30,
        walkType: walkType || 'STANDARD',
        pickupAddress,
        pickupLat: pickupLat ? parseFloat(pickupLat) : null,
        pickupLng: pickupLng ? parseFloat(pickupLng) : null,
        specialInstructions,
        price: parseFloat(price),
        status: 'PENDING',
        paymentStatus: 'PENDING',
      },
      include: {
        owner: { select: { id: true, name: true, avatar: true } },
        walker: { select: { id: true, name: true, avatar: true } },
        dog: true,
      },
    });

    // Create notification for walker
    await prisma.notification.create({
      data: {
        userId: walkerId,
        type: 'BOOKING_REQUEST',
        title: 'New Booking Request',
        message: `${session.user.name} has requested a walk for ${dog.name}`,
        data: JSON.stringify({ bookingId: booking.id }),
      },
    });

    return NextResponse.json({ success: true, data: booking }, { status: 201 });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}
