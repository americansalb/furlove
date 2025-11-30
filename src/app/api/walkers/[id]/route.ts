import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma';
import { authOptions } from '@/lib/auth';

// GET /api/walkers/[id] - Get a specific walker's profile
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const walker = await prisma.walkerProfile.findFirst({
      where: {
        OR: [{ id }, { userId: id }],
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            avatar: true,
            isVerified: true,
            createdAt: true,
            reviewsReceived: {
              take: 10,
              orderBy: { createdAt: 'desc' },
              include: {
                reviewer: {
                  select: { id: true, name: true, avatar: true },
                },
                booking: {
                  include: {
                    dog: { select: { name: true, breed: true } },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!walker) {
      return NextResponse.json({ success: false, error: 'Walker not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: walker });
  } catch (error) {
    console.error('Error fetching walker:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch walker' },
      { status: 500 }
    );
  }
}

// PUT /api/walkers/[id] - Update walker profile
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

    const walker = await prisma.walkerProfile.findFirst({
      where: {
        OR: [{ id }, { userId: id }],
      },
    });

    if (!walker) {
      return NextResponse.json({ success: false, error: 'Walker not found' }, { status: 404 });
    }

    // Only the walker themselves or admin can update
    if (walker.userId !== session.user.id && session.user.role !== 'ADMIN') {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }

    const body = await request.json();

    const updatedWalker = await prisma.walkerProfile.update({
      where: { id: walker.id },
      data: {
        bio: body.bio,
        experience: body.experience,
        hourlyRate: body.hourlyRate ? parseFloat(body.hourlyRate) : undefined,
        serviceRadius: body.serviceRadius ? parseFloat(body.serviceRadius) : undefined,
        latitude: body.latitude ? parseFloat(body.latitude) : undefined,
        longitude: body.longitude ? parseFloat(body.longitude) : undefined,
        address: body.address,
        availableDays: body.availableDays,
        availableFrom: body.availableFrom,
        availableTo: body.availableTo,
        acceptedDogSizes: body.acceptedDogSizes,
        maxDogsPerWalk: body.maxDogsPerWalk ? parseInt(body.maxDogsPerWalk) : undefined,
      },
    });

    return NextResponse.json({ success: true, data: updatedWalker });
  } catch (error) {
    console.error('Error updating walker:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update walker' },
      { status: 500 }
    );
  }
}
