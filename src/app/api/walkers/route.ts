import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma';
import { authOptions } from '@/lib/auth';
import { calculateDistance } from '@/utils/helpers';

// GET /api/walkers - Get all walkers (with optional filters)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const lat = searchParams.get('lat');
    const lng = searchParams.get('lng');
    const radius = searchParams.get('radius') || '10';
    const minRating = searchParams.get('minRating');
    const maxPrice = searchParams.get('maxPrice');
    const dogSize = searchParams.get('dogSize');
    const date = searchParams.get('date');

    // Build where clause
    const where: any = {
      user: {
        role: 'WALKER',
        isActive: true,
      },
    };

    if (minRating) {
      where.rating = { gte: parseFloat(minRating) };
    }

    if (maxPrice) {
      where.hourlyRate = { lte: parseFloat(maxPrice) };
    }

    if (dogSize) {
      where.acceptedDogSizes = { contains: dogSize };
    }

    // Fetch walkers
    let walkers = await prisma.walkerProfile.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
            isVerified: true,
          },
        },
      },
      orderBy: { rating: 'desc' },
    });

    // Filter by distance if location provided
    if (lat && lng) {
      const userLat = parseFloat(lat);
      const userLng = parseFloat(lng);
      const searchRadius = parseFloat(radius);

      walkers = walkers.filter((walker) => {
        if (!walker.latitude || !walker.longitude) return false;
        const distance = calculateDistance(
          userLat,
          userLng,
          walker.latitude,
          walker.longitude
        );
        return distance <= searchRadius;
      });

      // Add distance to each walker
      walkers = walkers.map((walker) => ({
        ...walker,
        distance: walker.latitude && walker.longitude
          ? calculateDistance(userLat, userLng, walker.latitude, walker.longitude)
          : null,
      }));

      // Sort by distance
      walkers.sort((a: any, b: any) => (a.distance || 999) - (b.distance || 999));
    }

    // Filter by availability day
    if (date) {
      const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'short' });
      walkers = walkers.filter((walker) =>
        walker.availableDays.includes(dayOfWeek)
      );
    }

    return NextResponse.json({ success: true, data: walkers });
  } catch (error) {
    console.error('Error fetching walkers:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch walkers' },
      { status: 500 }
    );
  }
}
