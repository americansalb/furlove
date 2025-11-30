import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma';
import { authOptions } from '@/lib/auth';

// GET /api/walks/[id]/tracking - Get location updates for a walk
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

    const walk = await prisma.walk.findUnique({
      where: { id },
      include: {
        booking: {
          include: {
            owner: { select: { id: true } },
            walker: { select: { id: true } },
          },
        },
        locationUpdates: {
          orderBy: { timestamp: 'asc' },
        },
      },
    });

    if (!walk) {
      return NextResponse.json({ success: false, error: 'Walk not found' }, { status: 404 });
    }

    // Only owner, walker, or admin can view tracking
    const isOwner = walk.booking.ownerId === session.user.id;
    const isWalker = walk.booking.walkerId === session.user.id;
    const isAdmin = session.user.role === 'ADMIN';

    if (!isOwner && !isWalker && !isAdmin) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }

    return NextResponse.json({
      success: true,
      data: {
        walkId: walk.id,
        status: walk.status,
        startTime: walk.startTime,
        endTime: walk.endTime,
        distance: walk.distance,
        locationUpdates: walk.locationUpdates,
      },
    });
  } catch (error) {
    console.error('Error fetching tracking data:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch tracking data' },
      { status: 500 }
    );
  }
}

// POST /api/walks/[id]/tracking - Add location update
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    const { id } = await params;

    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const walk = await prisma.walk.findUnique({
      where: { id },
      include: {
        booking: {
          include: {
            walker: { select: { id: true } },
          },
        },
      },
    });

    if (!walk) {
      return NextResponse.json({ success: false, error: 'Walk not found' }, { status: 404 });
    }

    // Only walker can add location updates
    if (walk.booking.walkerId !== session.user.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }

    // Walk must be in progress
    if (walk.status !== 'IN_PROGRESS') {
      return NextResponse.json(
        { success: false, error: 'Walk is not in progress' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { latitude, longitude } = body;

    if (typeof latitude !== 'number' || typeof longitude !== 'number') {
      return NextResponse.json(
        { success: false, error: 'Valid latitude and longitude are required' },
        { status: 400 }
      );
    }

    const locationUpdate = await prisma.locationUpdate.create({
      data: {
        walkId: id,
        latitude,
        longitude,
      },
    });

    return NextResponse.json({ success: true, data: locationUpdate }, { status: 201 });
  } catch (error) {
    console.error('Error adding location update:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add location update' },
      { status: 500 }
    );
  }
}
