'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
  FaHome,
  FaDog,
  FaWalking,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaStar,
  FaCreditCard,
  FaCog,
  FaUsers,
  FaChartBar,
} from 'react-icons/fa';

interface SidebarLink {
  href: string;
  label: string;
  icon: React.ReactNode;
  roles?: string[];
}

const ownerLinks: SidebarLink[] = [
  { href: '/dashboard/owner', label: 'Dashboard', icon: <FaHome /> },
  { href: '/dogs', label: 'My Dogs', icon: <FaDog /> },
  { href: '/walkers', label: 'Find Walkers', icon: <FaWalking /> },
  { href: '/bookings', label: 'My Bookings', icon: <FaCalendarAlt /> },
  { href: '/messages', label: 'Messages', icon: <FaEnvelope /> },
  { href: '/reviews', label: 'Reviews', icon: <FaStar /> },
  { href: '/payments', label: 'Payments', icon: <FaCreditCard /> },
  { href: '/settings', label: 'Settings', icon: <FaCog /> },
];

const walkerLinks: SidebarLink[] = [
  { href: '/dashboard/walker', label: 'Dashboard', icon: <FaHome /> },
  { href: '/bookings', label: 'Bookings', icon: <FaCalendarAlt /> },
  { href: '/walks', label: 'Active Walks', icon: <FaMapMarkerAlt /> },
  { href: '/messages', label: 'Messages', icon: <FaEnvelope /> },
  { href: '/reviews', label: 'My Reviews', icon: <FaStar /> },
  { href: '/earnings', label: 'Earnings', icon: <FaCreditCard /> },
  { href: '/settings', label: 'Settings', icon: <FaCog /> },
];

const adminLinks: SidebarLink[] = [
  { href: '/dashboard/admin', label: 'Dashboard', icon: <FaHome /> },
  { href: '/admin/users', label: 'Users', icon: <FaUsers /> },
  { href: '/admin/bookings', label: 'All Bookings', icon: <FaCalendarAlt /> },
  { href: '/admin/analytics', label: 'Analytics', icon: <FaChartBar /> },
  { href: '/admin/reviews', label: 'Reviews', icon: <FaStar /> },
  { href: '/admin/payments', label: 'Payments', icon: <FaCreditCard /> },
  { href: '/settings', label: 'Settings', icon: <FaCog /> },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  if (!session) return null;

  const role = session.user.role;
  const links = role === 'ADMIN' ? adminLinks : role === 'WALKER' ? walkerLinks : ownerLinks;

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-gray-100 min-h-[calc(100vh-64px)]">
      <div className="p-4">
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-4 text-white">
          <p className="text-sm opacity-90">Welcome back,</p>
          <p className="font-semibold text-lg">{session.user.name}</p>
          <p className="text-xs mt-1 opacity-80 capitalize">{role.toLowerCase()} Account</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map((link) => {
          const isActive = pathname === link.href || pathname?.startsWith(link.href + '/');
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                transition-all duration-200
                ${
                  isActive
                    ? 'bg-orange-50 text-orange-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }
              `}
            >
              <span className={`text-lg ${isActive ? 'text-orange-500' : 'text-gray-400'}`}>
                {link.icon}
              </span>
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="bg-gray-50 rounded-xl p-4">
          <p className="text-sm font-medium text-gray-900">Need Help?</p>
          <p className="text-xs text-gray-500 mt-1">Contact our support team</p>
          <Link
            href="/support"
            className="mt-3 block text-center bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Get Support
          </Link>
        </div>
      </div>
    </aside>
  );
}
