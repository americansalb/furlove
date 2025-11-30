'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  FaArrowLeft,
  FaMapMarkerAlt,
  FaStar,
  FaCheck,
  FaDog,
  FaClock,
  FaCalendarAlt,
  FaEnvelope,
  FaShieldAlt,
  FaMedkit,
} from 'react-icons/fa';
import Card, { CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import Rating from '@/components/ui/Rating';
import Modal from '@/components/ui/Modal';
import Select from '@/components/ui/Select';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Sidebar from '@/components/layout/Sidebar';
import { formatPrice, formatDate, formatRelativeTime, getWalkDuration, calculateWalkPrice } from '@/utils/helpers';
import { Dog } from '@/types';

interface WalkerDetails {
  id: string;
  userId: string;
  bio: string;
  experience: string;
  hourlyRate: number;
  serviceRadius: number;
  address: string;
  availableDays: string;
  availableFrom: string;
  availableTo: string;
  acceptedDogSizes: string;
  maxDogsPerWalk: number;
  rating: number;
  totalReviews: number;
  totalWalks: number;
  isBackgroundChecked: boolean;
  isPetFirstAidCertified: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    avatar: string | null;
    isVerified: boolean;
    createdAt: string;
    reviewsReceived: any[];
  };
}

const walkTypeOptions = [
  { value: 'STANDARD', label: '30 min Standard Walk' },
  { value: 'EXTENDED', label: '60 min Extended Walk' },
  { value: 'ADVENTURE', label: '90 min Adventure Walk' },
];

export default function WalkerDetailPage() {
  const { id } = useParams();
  const { data: session } = useSession();
  const router = useRouter();
  const [walker, setWalker] = useState<WalkerDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [myDogs, setMyDogs] = useState<Dog[]>([]);
  const [bookingData, setBookingData] = useState({
    dogId: '',
    walkType: 'STANDARD',
    scheduledDate: '',
    scheduledTime: '',
    pickupAddress: '',
    specialInstructions: '',
  });
  const [isBooking, setIsBooking] = useState(false);
  const [bookingError, setBookingError] = useState('');

  useEffect(() => {
    fetchWalker();
    if (session) {
      fetchMyDogs();
    }
  }, [id, session]);

  const fetchWalker = async () => {
    try {
      const response = await fetch(`/api/walkers/${id}`);
      const data = await response.json();

      if (data.success) {
        setWalker(data.data);
      }
    } catch (error) {
      console.error('Error fetching walker:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMyDogs = async () => {
    try {
      const response = await fetch('/api/dogs');
      const data = await response.json();
      if (data.success) {
        setMyDogs(data.data);
      }
    } catch (error) {
      console.error('Error fetching dogs:', error);
    }
  };

  const calculatePrice = () => {
    if (!walker) return 0;
    const duration = getWalkDuration(bookingData.walkType);
    return calculateWalkPrice(walker.hourlyRate, duration, bookingData.walkType);
  };

  const handleBookingChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setBookingData({ ...bookingData, [e.target.name]: e.target.value });
  };

  const handleBookWalk = async () => {
    if (!session) {
      router.push('/auth/login?callbackUrl=' + encodeURIComponent(`/walkers/${id}`));
      return;
    }

    setIsBooking(true);
    setBookingError('');

    try {
      const scheduledDateTime = new Date(
        `${bookingData.scheduledDate}T${bookingData.scheduledTime}`
      );

      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          walkerId: walker?.userId,
          dogId: bookingData.dogId,
          scheduledDate: scheduledDateTime.toISOString(),
          duration: getWalkDuration(bookingData.walkType),
          walkType: bookingData.walkType,
          pickupAddress: bookingData.pickupAddress,
          specialInstructions: bookingData.specialInstructions,
          price: calculatePrice(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create booking');
      }

      setShowBookingModal(false);
      router.push('/bookings');
    } catch (err) {
      setBookingError(err instanceof Error ? err.message : 'Booking failed');
    } finally {
      setIsBooking(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!walker) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="text-center py-12 px-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Walker not found</h2>
          <p className="text-gray-500 mb-4">The walker you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/walkers">
            <Button>Back to Walkers</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex">
      {session && <Sidebar />}
      <div className="flex-1 p-8">
        {/* Back Link */}
        <Link
          href="/walkers"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <FaArrowLeft /> Back to Walkers
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Header */}
            <Card>
              <div className="flex flex-col md:flex-row gap-6">
                <Avatar src={walker.user.avatar} name={walker.user.name} size="xl" />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl font-bold text-gray-900">{walker.user.name}</h1>
                    {walker.user.isVerified && (
                      <Badge color="green">
                        <FaCheck className="mr-1" /> Verified
                      </Badge>
                    )}
                  </div>
                  <Rating
                    value={walker.rating}
                    showValue
                    reviewCount={walker.totalReviews}
                    size="md"
                  />
                  <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600">
                    {walker.address && (
                      <span className="flex items-center gap-1">
                        <FaMapMarkerAlt className="text-gray-400" />
                        {walker.address}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <FaDog className="text-orange-500" />
                      {walker.totalWalks} walks completed
                    </span>
                    <span className="flex items-center gap-1">
                      <FaCalendarAlt className="text-gray-400" />
                      Member since {formatDate(walker.user.createdAt)}
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 whitespace-pre-line">{walker.bio || 'No bio provided.'}</p>
                {walker.experience && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <h4 className="font-medium text-gray-900 mb-2">Experience</h4>
                    <p className="text-gray-600">{walker.experience}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card>
              <CardHeader>
                <CardTitle>Certifications & Badges</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  {walker.isBackgroundChecked && (
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                      <FaShieldAlt className="text-blue-500 text-xl" />
                      <div>
                        <p className="font-medium text-gray-900">Background Checked</p>
                        <p className="text-xs text-gray-500">Identity verified</p>
                      </div>
                    </div>
                  )}
                  {walker.isPetFirstAidCertified && (
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                      <FaMedkit className="text-green-500 text-xl" />
                      <div>
                        <p className="font-medium text-gray-900">Pet First Aid Certified</p>
                        <p className="text-xs text-gray-500">Trained in pet emergencies</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Reviews ({walker.totalReviews})</CardTitle>
              </CardHeader>
              <CardContent>
                {walker.user.reviewsReceived?.length > 0 ? (
                  <div className="space-y-6">
                    {walker.user.reviewsReceived.map((review: any) => (
                      <div key={review.id} className="pb-6 border-b border-gray-100 last:border-0">
                        <div className="flex items-start gap-3">
                          <Avatar
                            src={review.reviewer?.avatar}
                            name={review.reviewer?.name || 'User'}
                            size="sm"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="font-medium text-gray-900">{review.reviewer?.name}</p>
                              <span className="text-sm text-gray-500">
                                {formatRelativeTime(review.createdAt)}
                              </span>
                            </div>
                            <Rating value={review.rating} size="sm" />
                            {review.booking?.dog && (
                              <p className="text-xs text-gray-500 mt-1">
                                Walk with {review.booking.dog.name}
                              </p>
                            )}
                            {review.comment && (
                              <p className="text-gray-600 mt-2">{review.comment}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">No reviews yet</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Booking Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Book a Walk</CardTitle>
                  <span className="text-2xl font-bold text-green-600">
                    {formatPrice(walker.hourlyRate)}/hr
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Availability */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                      <FaClock className="text-gray-400" /> Availability
                    </h4>
                    <p className="text-sm text-gray-600">
                      {walker.availableDays.split(',').join(', ')}
                    </p>
                    <p className="text-sm text-gray-500">
                      {walker.availableFrom} - {walker.availableTo}
                    </p>
                  </div>

                  {/* Dog Sizes */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                      <FaDog className="text-gray-400" /> Accepted Dog Sizes
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {walker.acceptedDogSizes.split(',').map((size) => (
                        <Badge key={size} color="gray" size="sm">
                          {size}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Service Area */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                      <FaMapMarkerAlt className="text-gray-400" /> Service Area
                    </h4>
                    <p className="text-sm text-gray-600">
                      Within {walker.serviceRadius} miles
                    </p>
                  </div>

                  <Button
                    fullWidth
                    onClick={() => setShowBookingModal(true)}
                    className="mt-4"
                  >
                    Book Now
                  </Button>

                  <Link href={`/messages/${walker.userId}`}>
                    <Button variant="outline" fullWidth leftIcon={<FaEnvelope />}>
                      Message Walker
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Booking Modal */}
        <Modal
          isOpen={showBookingModal}
          onClose={() => setShowBookingModal(false)}
          title="Book a Walk"
          size="lg"
        >
          {bookingError && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm mb-4">
              {bookingError}
            </div>
          )}

          <div className="space-y-4">
            <Select
              name="dogId"
              label="Select Your Dog"
              options={[
                { value: '', label: 'Choose a dog...' },
                ...myDogs.map((dog) => ({ value: dog.id, label: `${dog.name} (${dog.breed})` })),
              ]}
              value={bookingData.dogId}
              onChange={handleBookingChange}
            />

            <Select
              name="walkType"
              label="Walk Type"
              options={walkTypeOptions}
              value={bookingData.walkType}
              onChange={handleBookingChange}
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                type="date"
                name="scheduledDate"
                label="Date"
                value={bookingData.scheduledDate}
                onChange={handleBookingChange}
                min={new Date().toISOString().split('T')[0]}
              />
              <Input
                type="time"
                name="scheduledTime"
                label="Time"
                value={bookingData.scheduledTime}
                onChange={handleBookingChange}
              />
            </div>

            <Input
              name="pickupAddress"
              label="Pickup Address"
              placeholder="Enter your address"
              value={bookingData.pickupAddress}
              onChange={handleBookingChange}
            />

            <Textarea
              name="specialInstructions"
              label="Special Instructions (optional)"
              placeholder="Any special notes for the walker..."
              value={bookingData.specialInstructions}
              onChange={handleBookingChange}
              rows={3}
            />

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Walk Duration</span>
                <span className="font-medium">{getWalkDuration(bookingData.walkType)} minutes</span>
              </div>
              <div className="flex justify-between text-lg font-bold mt-2">
                <span>Total</span>
                <span className="text-green-600">{formatPrice(calculatePrice())}</span>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="outline" fullWidth onClick={() => setShowBookingModal(false)}>
                Cancel
              </Button>
              <Button
                fullWidth
                onClick={handleBookWalk}
                isLoading={isBooking}
                disabled={!bookingData.dogId || !bookingData.scheduledDate || !bookingData.scheduledTime || !bookingData.pickupAddress}
              >
                Confirm Booking
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}
