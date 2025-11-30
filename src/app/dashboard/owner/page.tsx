'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  FaDog,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaPlus,
  FaClock,
  FaStar,
  FaArrowRight,
} from 'react-icons/fa';
import Card, { CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import Sidebar from '@/components/layout/Sidebar';
import { formatDate, formatTime, formatPrice } from '@/utils/helpers';

export default function OwnerDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalDogs: 0,
    upcomingWalks: 0,
    completedWalks: 0,
    totalSpent: 0,
  });
  const [upcomingBookings, setUpcomingBookings] = useState<any[]>([]);
  const [recentWalks, setRecentWalks] = useState<any[]>([]);

  useEffect(() => {
    if (status === 'loading') return;
    if (!session) {
      router.push('/auth/login');
      return;
    }
    if (session.user.role !== 'OWNER') {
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
            Here&apos;s what&apos;s happening with your furry friends.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <div className="flex items-center gap-4">
              <div className="bg-orange-100 p-3 rounded-xl">
                <FaDog className="text-orange-500 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-500">My Dogs</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalDogs}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-xl">
                <FaCalendarAlt className="text-blue-500 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Upcoming Walks</p>
                <p className="text-2xl font-bold text-gray-900">{stats.upcomingWalks}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-xl">
                <FaMapMarkerAlt className="text-green-500 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Completed Walks</p>
                <p className="text-2xl font-bold text-gray-900">{stats.completedWalks}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 p-3 rounded-xl">
                <FaStar className="text-purple-500 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Spent</p>
                <p className="text-2xl font-bold text-gray-900">{formatPrice(stats.totalSpent)}</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Link
                  href="/walkers"
                  className="flex flex-col items-center gap-2 p-4 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors"
                >
                  <FaMapMarkerAlt className="text-orange-500 text-2xl" />
                  <span className="text-sm font-medium text-gray-700">Find Walker</span>
                </Link>
                <Link
                  href="/dogs/new"
                  className="flex flex-col items-center gap-2 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                >
                  <FaPlus className="text-blue-500 text-2xl" />
                  <span className="text-sm font-medium text-gray-700">Add Dog</span>
                </Link>
                <Link
                  href="/bookings"
                  className="flex flex-col items-center gap-2 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
                >
                  <FaCalendarAlt className="text-green-500 text-2xl" />
                  <span className="text-sm font-medium text-gray-700">My Bookings</span>
                </Link>
                <Link
                  href="/messages"
                  className="flex flex-col items-center gap-2 p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors"
                >
                  <FaClock className="text-purple-500 text-2xl" />
                  <span className="text-sm font-medium text-gray-700">Messages</span>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Walks */}
          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Upcoming Walks</CardTitle>
              <Link href="/bookings" className="text-sm text-orange-600 hover:text-orange-700">
                View all
              </Link>
            </CardHeader>
            <CardContent>
              {upcomingBookings.length > 0 ? (
                <div className="space-y-4">
                  {upcomingBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar
                          src={booking.walker?.avatar}
                          name={booking.walker?.name || 'Walker'}
                          size="sm"
                        />
                        <div>
                          <p className="font-medium text-gray-900">{booking.dog?.name}</p>
                          <p className="text-sm text-gray-500">
                            {formatDate(booking.scheduledDate)} at{' '}
                            {formatTime(booking.scheduledDate)}
                          </p>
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
                  <FaCalendarAlt className="text-gray-300 text-4xl mx-auto mb-3" />
                  <p className="text-gray-500">No upcoming walks</p>
                  <Link href="/walkers">
                    <Button variant="outline" size="sm" className="mt-3">
                      Book a Walk
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Active Walk Banner (if any) */}
        <div className="mt-8">
          <Card className="bg-gradient-to-r from-green-500 to-green-600 border-none">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-xl">
                  <FaMapMarkerAlt className="text-2xl" />
                </div>
                <div>
                  <p className="font-semibold text-lg">No Active Walk</p>
                  <p className="text-green-100">Your pups are resting at home</p>
                </div>
              </div>
              <Link href="/walkers">
                <Button
                  variant="ghost"
                  className="bg-white/20 text-white hover:bg-white/30"
                  rightIcon={<FaArrowRight />}
                >
                  Book a Walk
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
