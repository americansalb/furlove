'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaDog,
  FaCheck,
  FaTimes,
  FaPlay,
  FaStar,
} from 'react-icons/fa';
import Card, { CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import Modal from '@/components/ui/Modal';
import Rating from '@/components/ui/Rating';
import Textarea from '@/components/ui/Textarea';
import Sidebar from '@/components/layout/Sidebar';
import { formatDate, formatTime, formatPrice, formatWalkType } from '@/utils/helpers';
import { Booking } from '@/types';

type TabType = 'upcoming' | 'completed' | 'cancelled';

export default function BookingsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('upcoming');
  const [reviewModal, setReviewModal] = useState<{ open: boolean; booking: Booking | null }>({
    open: false,
    booking: null,
  });
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  useEffect(() => {
    if (status === 'loading') return;
    if (!session) {
      router.push('/auth/login');
      return;
    }
    fetchBookings();
  }, [session, status, router]);

  const fetchBookings = async () => {
    try {
      const response = await fetch('/api/bookings');
      const data = await response.json();

      if (data.success) {
        setBookings(data.data);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async (bookingId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/bookings/${bookingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        fetchBookings();
      }
    } catch (error) {
      console.error('Error updating booking:', error);
    }
  };

  const handleSubmitReview = async () => {
    if (!reviewModal.booking) return;

    setIsSubmittingReview(true);

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingId: reviewModal.booking.id,
          rating: reviewData.rating,
          comment: reviewData.comment,
        }),
      });

      if (response.ok) {
        setReviewModal({ open: false, booking: null });
        setReviewData({ rating: 5, comment: '' });
        fetchBookings();
      }
    } catch (error) {
      console.error('Error submitting review:', error);
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const getFilteredBookings = () => {
    switch (activeTab) {
      case 'upcoming':
        return bookings.filter((b) =>
          ['PENDING', 'CONFIRMED', 'IN_PROGRESS'].includes(b.status)
        );
      case 'completed':
        return bookings.filter((b) => b.status === 'COMPLETED');
      case 'cancelled':
        return bookings.filter((b) => b.status === 'CANCELLED');
      default:
        return bookings;
    }
  };

  const isOwner = session?.user.role === 'OWNER';
  const filteredBookings = getFilteredBookings();

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">My Bookings</h1>
          <p className="text-gray-600 mt-1">
            {isOwner ? 'Manage your walk bookings' : 'Manage your walk requests'}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(['upcoming', 'completed', 'cancelled'] as TabType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium capitalize transition-colors ${
                activeTab === tab
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {filteredBookings.length > 0 ? (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <Card key={booking.id}>
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {/* User Info */}
                  <div className="flex items-center gap-4 flex-1">
                    <Avatar
                      src={isOwner ? booking.walker?.avatar : booking.owner?.avatar}
                      name={isOwner ? booking.walker?.name || 'Walker' : booking.owner?.name || 'Owner'}
                      size="lg"
                    />
                    <div>
                      <p className="font-semibold text-gray-900">
                        {isOwner ? booking.walker?.name : booking.owner?.name}
                      </p>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <FaDog className="text-orange-500" />
                        {booking.dog?.name} ({booking.dog?.breed})
                      </p>
                    </div>
                  </div>

                  {/* Booking Details */}
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <FaCalendarAlt className="text-gray-400" />
                      {formatDate(booking.scheduledDate)}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaClock className="text-gray-400" />
                      {formatTime(booking.scheduledDate)}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaMapMarkerAlt className="text-gray-400" />
                      {booking.pickupAddress}
                    </span>
                  </div>

                  {/* Price & Status */}
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-bold text-green-600">
                      {formatPrice(booking.price)}
                    </span>
                    <Badge variant="status" status={booking.status}>
                      {booking.status}
                    </Badge>
                  </div>
                </div>

                {/* Walk Type & Instructions */}
                <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <Badge color="orange">{formatWalkType(booking.walkType)}</Badge>
                    {booking.specialInstructions && (
                      <p className="text-sm text-gray-500 mt-2">
                        Note: {booking.specialInstructions}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    {/* Walker actions for pending bookings */}
                    {!isOwner && booking.status === 'PENDING' && (
                      <>
                        <Button
                          size="sm"
                          leftIcon={<FaCheck />}
                          onClick={() => handleStatusUpdate(booking.id, 'CONFIRMED')}
                        >
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          leftIcon={<FaTimes />}
                          onClick={() => handleStatusUpdate(booking.id, 'CANCELLED')}
                        >
                          Decline
                        </Button>
                      </>
                    )}

                    {/* Walker can start confirmed walks */}
                    {!isOwner && booking.status === 'CONFIRMED' && (
                      <Button
                        size="sm"
                        leftIcon={<FaPlay />}
                        onClick={() => handleStatusUpdate(booking.id, 'IN_PROGRESS')}
                      >
                        Start Walk
                      </Button>
                    )}

                    {/* Walker can complete in-progress walks */}
                    {!isOwner && booking.status === 'IN_PROGRESS' && (
                      <Button
                        size="sm"
                        leftIcon={<FaCheck />}
                        onClick={() => handleStatusUpdate(booking.id, 'COMPLETED')}
                      >
                        Complete Walk
                      </Button>
                    )}

                    {/* Owner can cancel pending bookings */}
                    {isOwner && booking.status === 'PENDING' && (
                      <Button
                        size="sm"
                        variant="outline"
                        leftIcon={<FaTimes />}
                        onClick={() => handleStatusUpdate(booking.id, 'CANCELLED')}
                      >
                        Cancel
                      </Button>
                    )}

                    {/* Track active walk */}
                    {booking.status === 'IN_PROGRESS' && booking.walk && (
                      <Link href={`/walks/${booking.walk.id}`}>
                        <Button size="sm" leftIcon={<FaMapMarkerAlt />}>
                          Track Walk
                        </Button>
                      </Link>
                    )}

                    {/* Leave review for completed walks */}
                    {booking.status === 'COMPLETED' && !booking.review && isOwner && (
                      <Button
                        size="sm"
                        variant="outline"
                        leftIcon={<FaStar />}
                        onClick={() => setReviewModal({ open: true, booking })}
                      >
                        Leave Review
                      </Button>
                    )}

                    {/* View review if exists */}
                    {booking.review && (
                      <Badge color="green" size="sm">
                        <FaStar className="mr-1" /> Reviewed
                      </Badge>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <FaCalendarAlt className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No {activeTab} bookings</h3>
            <p className="text-gray-500">
              {activeTab === 'upcoming' && isOwner
                ? 'Find a walker to book your first walk!'
                : 'Check back later for new bookings'}
            </p>
            {activeTab === 'upcoming' && isOwner && (
              <Link href="/walkers">
                <Button className="mt-4">Find Walkers</Button>
              </Link>
            )}
          </Card>
        )}

        {/* Review Modal */}
        <Modal
          isOpen={reviewModal.open}
          onClose={() => setReviewModal({ open: false, booking: null })}
          title="Leave a Review"
          size="md"
        >
          <div className="space-y-4">
            <div className="text-center">
              <Avatar
                src={reviewModal.booking?.walker?.avatar}
                name={reviewModal.booking?.walker?.name || 'Walker'}
                size="lg"
                className="mx-auto"
              />
              <p className="font-medium text-gray-900 mt-2">
                How was your experience with {reviewModal.booking?.walker?.name}?
              </p>
            </div>

            <div className="flex justify-center">
              <Rating
                value={reviewData.rating}
                onChange={(value) => setReviewData({ ...reviewData, rating: value })}
                readOnly={false}
                size="lg"
              />
            </div>

            <Textarea
              label="Comments (optional)"
              placeholder="Share your experience..."
              value={reviewData.comment}
              onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
              rows={4}
            />

            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                fullWidth
                onClick={() => setReviewModal({ open: false, booking: null })}
              >
                Cancel
              </Button>
              <Button fullWidth onClick={handleSubmitReview} isLoading={isSubmittingReview}>
                Submit Review
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}
