import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma';
import { authOptions } from '@/lib/auth';

// GET /api/reviews - Get reviews
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const bookingId = searchParams.get('bookingId');

    const where: any = {};

    if (userId) {
      where.revieweeId = userId;
    }

    if (bookingId) {
      where.bookingId = bookingId;
    }

    const reviews = await prisma.review.findMany({
      where,
      include: {
        reviewer: { select: { id: true, name: true, avatar: true } },
        reviewee: { select: { id: true, name: true, avatar: true } },
        booking: {
          include: {
            dog: { select: { name: true, breed: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, data: reviews });
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}

// POST /api/reviews - Create a review
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { bookingId, rating, comment } = body;

    if (!bookingId || !rating) {
      return NextResponse.json(
        { success: false, error: 'Booking ID and rating are required' },
        { status: 400 }
      );
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { success: false, error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }

    // Get booking
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { review: true },
    });

    if (!booking) {
      return NextResponse.json({ success: false, error: 'Booking not found' }, { status: 404 });
    }

    // Check if review already exists
    if (booking.review) {
      return NextResponse.json(
        { success: false, error: 'Review already exists for this booking' },
        { status: 400 }
      );
    }

    // Only completed bookings can be reviewed
    if (booking.status !== 'COMPLETED') {
      return NextResponse.json(
        { success: false, error: 'Can only review completed walks' },
        { status: 400 }
      );
    }

    // Determine reviewer and reviewee
    const isOwner = booking.ownerId === session.user.id;
    const isWalker = booking.walkerId === session.user.id;

    if (!isOwner && !isWalker) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }

    // Owner reviews walker, walker reviews owner
    const revieweeId = isOwner ? booking.walkerId : booking.ownerId;

    if (!revieweeId) {
      return NextResponse.json(
        { success: false, error: 'Cannot determine reviewee' },
        { status: 400 }
      );
    }

    const review = await prisma.review.create({
      data: {
        bookingId,
        reviewerId: session.user.id,
        revieweeId,
        rating,
        comment,
      },
      include: {
        reviewer: { select: { id: true, name: true, avatar: true } },
        reviewee: { select: { id: true, name: true, avatar: true } },
      },
    });

    // Update walker's rating if reviewer is owner
    if (isOwner && booking.walkerId) {
      const walkerReviews = await prisma.review.findMany({
        where: { revieweeId: booking.walkerId },
      });

      const avgRating =
        walkerReviews.reduce((sum, r) => sum + r.rating, 0) / walkerReviews.length;

      await prisma.walkerProfile.updateMany({
        where: { userId: booking.walkerId },
        data: {
          rating: avgRating,
          totalReviews: walkerReviews.length,
        },
      });
    }

    // Create notification for reviewee
    await prisma.notification.create({
      data: {
        userId: revieweeId,
        type: 'NEW_REVIEW',
        title: 'New Review',
        message: `${session.user.name} left you a ${rating}-star review`,
        data: JSON.stringify({ reviewId: review.id, bookingId }),
      },
    });

    return NextResponse.json({ success: true, data: review }, { status: 201 });
  } catch (error) {
    console.error('Error creating review:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create review' },
      { status: 500 }
    );
  }
}
