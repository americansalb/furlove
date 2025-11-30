'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  FaArrowLeft,
  FaDog,
  FaClock,
  FaMapMarkerAlt,
  FaCamera,
  FaPlay,
  FaPause,
  FaStop,
} from 'react-icons/fa';
import Card, { CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import Sidebar from '@/components/layout/Sidebar';
import WalkMap from '@/components/tracking/WalkMap';
import { formatDate, formatTime, formatPrice } from '@/utils/helpers';

interface WalkDetails {
  walkId: string;
  status: string;
  startTime: string | null;
  endTime: string | null;
  distance: number | null;
  locationUpdates: Array<{
    id: string;
    latitude: number;
    longitude: number;
    timestamp: string;
  }>;
}

interface BookingDetails {
  id: string;
  scheduledDate: string;
  duration: number;
  walkType: string;
  pickupAddress: string;
  pickupLat: number | null;
  pickupLng: number | null;
  price: number;
  status: string;
  dog: {
    id: string;
    name: string;
    breed: string;
    photo: string | null;
  };
  owner: {
    id: string;
    name: string;
    avatar: string | null;
    phone: string | null;
  };
  walker: {
    id: string;
    name: string;
    avatar: string | null;
    phone: string | null;
  };
}

export default function WalkTrackingPage() {
  const { id } = useParams();
  const { data: session, status } = useSession();
  const router = useRouter();
  const [walk, setWalk] = useState<WalkDetails | null>(null);
  const [booking, setBooking] = useState<BookingDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isTracking, setIsTracking] = useState(false);

  useEffect(() => {
    if (status === 'loading') return;
    if (!session) {
      router.push('/auth/login');
      return;
    }
    fetchWalkData();

    // Poll for updates if walk is in progress
    const interval = setInterval(() => {
      if (walk?.status === 'IN_PROGRESS') {
        fetchWalkData();
      }
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, [session, status, router, id, walk?.status]);

  const fetchWalkData = async () => {
    try {
      // Fetch tracking data
      const trackingResponse = await fetch(`/api/walks/${id}/tracking`);
      const trackingData = await trackingResponse.json();

      if (trackingData.success) {
        setWalk(trackingData.data);
      }

      // TODO: Also fetch booking details
    } catch (error) {
      console.error('Error fetching walk data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const startGPSTracking = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }

    setIsTracking(true);

    const watchId = navigator.geolocation.watchPosition(
      async (position) => {
        try {
          await fetch(`/api/walks/${id}/tracking`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            }),
          });

          // Refresh data
          fetchWalkData();
        } catch (error) {
          console.error('Error sending location:', error);
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        setIsTracking(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 5000,
      }
    );

    // Store watchId to clear later
    (window as any).gpsWatchId = watchId;
  };

  const stopGPSTracking = () => {
    if ((window as any).gpsWatchId) {
      navigator.geolocation.clearWatch((window as any).gpsWatchId);
    }
    setIsTracking(false);
  };

  const isWalker = session?.user.role === 'WALKER';
  const isOwner = session?.user.role === 'OWNER';

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!walk) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="text-center py-12 px-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Walk not found</h2>
          <p className="text-gray-500 mb-4">The walk you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/bookings">
            <Button>Back to Bookings</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <Link
              href="/bookings"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-2"
            >
              <FaArrowLeft /> Back to Bookings
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Walk Tracking</h1>
          </div>
          <Badge variant="status" status={walk.status} size="md">
            {walk.status}
          </Badge>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className="lg:col-span-2">
            <Card padding="none">
              <WalkMap
                walkId={walk.walkId}
                locationUpdates={walk.locationUpdates}
                isLive={walk.status === 'IN_PROGRESS'}
                pickupLocation={
                  booking?.pickupLat && booking?.pickupLng
                    ? { lat: booking.pickupLat, lng: booking.pickupLng }
                    : undefined
                }
                dogName={booking?.dog?.name}
                walkerName={booking?.walker?.name}
              />
            </Card>

            {/* Walker Controls */}
            {isWalker && walk.status === 'IN_PROGRESS' && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Walker Controls</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-4">
                    {!isTracking ? (
                      <Button leftIcon={<FaPlay />} onClick={startGPSTracking}>
                        Start GPS Tracking
                      </Button>
                    ) : (
                      <Button variant="outline" leftIcon={<FaPause />} onClick={stopGPSTracking}>
                        Pause Tracking
                      </Button>
                    )}
                    <Button variant="outline" leftIcon={<FaCamera />}>
                      Add Photo
                    </Button>
                  </div>

                  {isTracking && (
                    <p className="text-sm text-green-600 mt-3 flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      GPS tracking is active
                    </p>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Walk Details */}
          <div className="space-y-6">
            {/* Walk Info */}
            <Card>
              <CardHeader>
                <CardTitle>Walk Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <FaClock className="text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Start Time</p>
                      <p className="font-medium">
                        {walk.startTime ? formatTime(walk.startTime) : 'Not started'}
                      </p>
                    </div>
                  </div>

                  {walk.endTime && (
                    <div className="flex items-center gap-3">
                      <FaClock className="text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">End Time</p>
                        <p className="font-medium">{formatTime(walk.endTime)}</p>
                      </div>
                    </div>
                  )}

                  {walk.distance !== null && (
                    <div className="flex items-center gap-3">
                      <FaMapMarkerAlt className="text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Distance</p>
                        <p className="font-medium">{walk.distance.toFixed(2)} miles</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <FaMapMarkerAlt className="text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Location Updates</p>
                      <p className="font-medium">{walk.locationUpdates.length} points</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Dog Info */}
            {booking?.dog && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FaDog className="text-orange-500" />
                    Dog Info
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    {booking.dog.photo ? (
                      <img
                        src={booking.dog.photo}
                        alt={booking.dog.name}
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center">
                        <FaDog className="text-orange-500 text-2xl" />
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-gray-900">{booking.dog.name}</p>
                      <p className="text-sm text-gray-500">{booking.dog.breed}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Contact Info */}
            {(booking?.owner || booking?.walker) && (
              <Card>
                <CardHeader>
                  <CardTitle>Contact</CardTitle>
                </CardHeader>
                <CardContent>
                  {isOwner && booking?.walker && (
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={booking.walker.avatar}
                        name={booking.walker.name}
                        size="md"
                      />
                      <div>
                        <p className="font-medium text-gray-900">{booking.walker.name}</p>
                        {booking.walker.phone && (
                          <p className="text-sm text-gray-500">{booking.walker.phone}</p>
                        )}
                      </div>
                    </div>
                  )}
                  {isWalker && booking?.owner && (
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={booking.owner.avatar}
                        name={booking.owner.name}
                        size="md"
                      />
                      <div>
                        <p className="font-medium text-gray-900">{booking.owner.name}</p>
                        {booking.owner.phone && (
                          <p className="text-sm text-gray-500">{booking.owner.phone}</p>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
