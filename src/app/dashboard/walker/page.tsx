'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  FaDollarSign,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaStar,
  FaClock,
  FaCheck,
  FaTimes,
} from 'react-icons/fa';
import Card, { CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import Sidebar from '@/components/layout/Sidebar';
import { formatDate, formatTime, formatPrice } from '@/utils/helpers';

export default function WalkerDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState({
    todayEarnings: 0,
    weeklyEarnings: 0,
    totalWalks: 0,
    rating: 0,
    pendingRequests: 0,
  });
  const [pendingBookings, setPendingBookings] = useState<any[]>([]);
  const [todaySchedule, setTodaySchedule] = useState<any[]>([]);

  useEffect(() => {
    if (status === 'loading') return;
    if (!session) {
      router.push('/auth/login');
      return;
    }
    if (session.user.role !== 'WALKER') {
      router.push('/dashboard');
    }
  }, [session, status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  const handleAcceptBooking = async (bookingId: string) => {
    // TODO: Implement accept booking
    console.log('Accept booking:', bookingId);
  };

  const handleDeclineBooking = async (bookingId: string) => {
    // TODO: Implement decline booking
    console.log('Decline booking:', bookingId);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {session?.user.name?.split(' ')[0]}!
          </h1>
          <p className="text-gray-600 mt-1">
            Ready to make some pups happy today?
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card>
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-xl">
                <FaDollarSign className="text-green-500 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Today</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatPrice(stats.todayEarnings)}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-xl">
                <FaDollarSign className="text-blue-500 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-500">This Week</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatPrice(stats.weeklyEarnings)}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="bg-orange-100 p-3 rounded-xl">
                <FaMapMarkerAlt className="text-orange-500 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Walks</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalWalks}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="bg-yellow-100 p-3 rounded-xl">
                <FaStar className="text-yellow-500 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Rating</p>
                <p className="text-2xl font-bold text-gray-900">{stats.rating.toFixed(1)}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 p-3 rounded-xl">
                <FaClock className="text-purple-500 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Pending</p>
                <p className="text-2xl font-bold text-gray-900">{stats.pendingRequests}</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Pending Requests */}
          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Pending Requests</CardTitle>
              <Badge color="orange">{pendingBookings.length} new</Badge>
            </CardHeader>
            <CardContent>
              {pendingBookings.length > 0 ? (
                <div className="space-y-4">
                  {pendingBookings.map((booking) => (
                    <div key={booking.id} className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <Avatar
                            src={booking.owner?.avatar}
                            name={booking.owner?.name || 'Owner'}
                            size="md"
                          />
                          <div>
                            <p className="font-medium text-gray-900">{booking.owner?.name}</p>
                            <p className="text-sm text-gray-500">{booking.dog?.name} - {booking.dog?.breed}</p>
                          </div>
                        </div>
                        <span className="text-lg font-bold text-green-600">
                          {formatPrice(booking.price)}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <span className="flex items-center gap-1">
                          <FaCalendarAlt /> {formatDate(booking.scheduledDate)}
                        </span>
                        <span className="flex items-center gap-1">
                          <FaClock /> {formatTime(booking.scheduledDate)}
                        </span>
                        <span>{booking.duration} min</span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleAcceptBooking(booking.id)}
                          leftIcon={<FaCheck />}
                        >
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeclineBooking(booking.id)}
                          leftIcon={<FaTimes />}
                        >
                          Decline
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FaCalendarAlt className="text-gray-300 text-4xl mx-auto mb-3" />
                  <p className="text-gray-500">No pending requests</p>
                  <p className="text-sm text-gray-400 mt-1">
                    New booking requests will appear here
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Today's Schedule */}
          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Today&apos;s Schedule</CardTitle>
              <Link href="/bookings" className="text-sm text-orange-600 hover:text-orange-700">
                View all
              </Link>
            </CardHeader>
            <CardContent>
              {todaySchedule.length > 0 ? (
                <div className="space-y-4">
                  {todaySchedule.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-center">
                          <p className="text-lg font-bold text-gray-900">
                            {formatTime(booking.scheduledDate)}
                          </p>
                          <p className="text-xs text-gray-500">{booking.duration} min</p>
                        </div>
                        <div className="w-px h-10 bg-gray-200" />
                        <div>
                          <p className="font-medium text-gray-900">{booking.dog?.name}</p>
                          <p className="text-sm text-gray-500">{booking.pickupAddress}</p>
                        </div>
                      </div>
                      <Badge variant="status" status={booking.status}>
                        {booking.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FaClock className="text-gray-300 text-4xl mx-auto mb-3" />
                  <p className="text-gray-500">No walks scheduled for today</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Enjoy your day off!
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Start Walk Button (if there's an upcoming walk) */}
        <div className="mt-8">
          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 border-none">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-xl">
                  <FaMapMarkerAlt className="text-2xl" />
                </div>
                <div>
                  <p className="font-semibold text-lg">Ready to Walk?</p>
                  <p className="text-orange-100">Start tracking when you begin a walk</p>
                </div>
              </div>
              <Link href="/walks">
                <Button variant="ghost" className="bg-white/20 text-white hover:bg-white/30">
                  View Walks
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
