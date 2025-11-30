'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  FaUsers,
  FaDog,
  FaCalendarAlt,
  FaDollarSign,
  FaChartLine,
  FaExclamationTriangle,
} from 'react-icons/fa';
import Card, { CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import Sidebar from '@/components/layout/Sidebar';
import { formatPrice, formatDate } from '@/utils/helpers';

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOwners: 0,
    totalWalkers: 0,
    totalDogs: 0,
    totalBookings: 0,
    activeWalks: 0,
    totalRevenue: 0,
    pendingVerifications: 0,
  });
  const [recentUsers, setRecentUsers] = useState<any[]>([]);
  const [recentBookings, setRecentBookings] = useState<any[]>([]);

  useEffect(() => {
    if (status === 'loading') return;
    if (!session) {
      router.push('/auth/login');
      return;
    }
    if (session.user.role !== 'ADMIN') {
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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Platform overview and management</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-xl">
                <FaUsers className="text-blue-500 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
                <p className="text-xs text-gray-400">
                  {stats.totalOwners} owners, {stats.totalWalkers} walkers
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="bg-orange-100 p-3 rounded-xl">
                <FaDog className="text-orange-500 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Dogs</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalDogs}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-xl">
                <FaCalendarAlt className="text-green-500 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Bookings</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalBookings}</p>
                <p className="text-xs text-gray-400">{stats.activeWalks} active now</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 p-3 rounded-xl">
                <FaDollarSign className="text-purple-500 text-xl" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">{formatPrice(stats.totalRevenue)}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Alerts */}
        {stats.pendingVerifications > 0 && (
          <Card className="mb-8 bg-yellow-50 border-yellow-200">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-100 p-3 rounded-xl">
                <FaExclamationTriangle className="text-yellow-600 text-xl" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-yellow-800">
                  {stats.pendingVerifications} walker(s) pending verification
                </p>
                <p className="text-sm text-yellow-600">Review and verify new walker applications</p>
              </div>
              <Link
                href="/admin/users?filter=pending"
                className="text-yellow-700 font-medium hover:text-yellow-800"
              >
                Review Now &rarr;
              </Link>
            </div>
          </Card>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Users */}
          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Recent Users</CardTitle>
              <Link href="/admin/users" className="text-sm text-orange-600 hover:text-orange-700">
                View all
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentUsers.length > 0 ? (
                  recentUsers.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar src={user.avatar} name={user.name} size="sm" />
                        <div>
                          <p className="font-medium text-gray-900">{user.name}</p>
                          <p className="text-sm text-gray-500">{user.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge color={user.role === 'WALKER' ? 'blue' : 'green'}>
                          {user.role}
                        </Badge>
                        <p className="text-xs text-gray-400 mt-1">
                          {formatDate(user.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500 py-4">No recent users</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Bookings */}
          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Recent Bookings</CardTitle>
              <Link href="/admin/bookings" className="text-sm text-orange-600 hover:text-orange-700">
                View all
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentBookings.length > 0 ? (
                  recentBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                    >
                      <div>
                        <p className="font-medium text-gray-900">
                          {booking.owner?.name} &rarr; {booking.walker?.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {booking.dog?.name} - {formatDate(booking.scheduledDate)}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge variant="status" status={booking.status}>
                          {booking.status}
                        </Badge>
                        <p className="text-sm font-medium text-gray-900 mt-1">
                          {formatPrice(booking.price)}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500 py-4">No recent bookings</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats Chart Placeholder */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FaChartLine className="text-orange-500" />
              Platform Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-xl">
              <p className="text-gray-400">Analytics charts coming soon...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
