'use client';

import React from 'react';
import Link from 'next/link';
import { FaDog, FaUserAlt, FaWalking } from 'react-icons/fa';

export default function RegisterChoicePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="bg-gradient-to-br from-orange-400 to-orange-600 p-3 rounded-xl">
              <FaDog className="text-white text-2xl" />
            </div>
            <span className="text-2xl font-bold text-gray-900">FurLove</span>
          </Link>
          <h1 className="mt-6 text-3xl font-bold text-gray-900">Join FurLove</h1>
          <p className="mt-2 text-gray-600">Choose how you want to use FurLove</p>
        </div>

        {/* Choice Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Dog Owner Card */}
          <Link
            href="/auth/register/owner"
            className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow group"
          >
            <div className="bg-orange-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors">
              <FaUserAlt className="text-2xl text-orange-500 group-hover:text-white transition-colors" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">I&apos;m a Dog Owner</h2>
            <p className="text-gray-600 mb-4">
              Find trusted dog walkers in your neighborhood and give your furry friend the exercise and attention they deserve.
            </p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-green-500">&#10003;</span> Browse verified walkers
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">&#10003;</span> Track walks in real-time
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">&#10003;</span> Receive photos & updates
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">&#10003;</span> Secure payments
              </li>
            </ul>
            <div className="mt-6 text-orange-600 font-medium group-hover:translate-x-2 transition-transform inline-flex items-center gap-2">
              Sign up as Owner &rarr;
            </div>
          </Link>

          {/* Dog Walker Card */}
          <Link
            href="/auth/register/walker"
            className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow group"
          >
            <div className="bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors">
              <FaWalking className="text-2xl text-blue-500 group-hover:text-white transition-colors" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">I&apos;m a Dog Walker</h2>
            <p className="text-gray-600 mb-4">
              Turn your love for dogs into income. Set your own schedule and rates while helping pet parents in your area.
            </p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-green-500">&#10003;</span> Flexible schedule
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">&#10003;</span> Set your own rates
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">&#10003;</span> Get paid weekly
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-500">&#10003;</span> Insurance coverage
              </li>
            </ul>
            <div className="mt-6 text-blue-600 font-medium group-hover:translate-x-2 transition-transform inline-flex items-center gap-2">
              Sign up as Walker &rarr;
            </div>
          </Link>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-orange-600 hover:text-orange-700 font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
