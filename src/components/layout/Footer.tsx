'use client';

import React from 'react';
import Link from 'next/link';
import { FaDog, FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-orange-400 to-orange-600 p-2 rounded-xl">
                <FaDog className="text-white text-xl" />
              </div>
              <span className="text-xl font-bold text-white">FurLove</span>
            </Link>
            <p className="mt-4 text-sm">
              Connecting dog owners with trusted, professional dog walkers in your neighborhood.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaTwitter className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaFacebook className="text-xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaInstagram className="text-xl" />
              </a>
            </div>
          </div>

          {/* For Dog Owners */}
          <div>
            <h3 className="text-white font-semibold mb-4">For Dog Owners</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/walkers" className="hover:text-white transition-colors">
                  Find a Walker
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/safety" className="hover:text-white transition-colors">
                  Safety
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* For Walkers */}
          <div>
            <h3 className="text-white font-semibold mb-4">For Walkers</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/auth/register/walker" className="hover:text-white transition-colors">
                  Become a Walker
                </Link>
              </li>
              <li>
                <Link href="/walker-resources" className="hover:text-white transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/walker-faq" className="hover:text-white transition-colors">
                  Walker FAQ
                </Link>
              </li>
              <li>
                <Link href="/earnings-calculator" className="hover:text-white transition-colors">
                  Earnings Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/help" className="hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} FurLove. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
