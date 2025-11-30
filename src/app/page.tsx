import Link from 'next/link';
import { FaDog, FaMapMarkerAlt, FaShieldAlt, FaCreditCard, FaStar, FaCheck } from 'react-icons/fa';
import Footer from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 via-white to-orange-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Your Dog Deserves the
                <span className="text-orange-500"> Best Walks</span>
              </h1>
              <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                Connect with trusted, background-checked dog walkers in your neighborhood.
                Track every walk in real-time and keep your furry friend happy and healthy.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/auth/register/owner"
                  className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition-colors text-center"
                >
                  Find a Walker
                </Link>
                <Link
                  href="/auth/register/walker"
                  className="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-gray-300 hover:bg-gray-50 transition-colors text-center"
                >
                  Become a Walker
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-8">
                <div>
                  <p className="text-3xl font-bold text-gray-900">10k+</p>
                  <p className="text-sm text-gray-500">Happy Dogs</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">2k+</p>
                  <p className="text-sm text-gray-500">Trusted Walkers</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">4.9</p>
                  <p className="text-sm text-gray-500">Average Rating</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl p-8 aspect-square flex items-center justify-center">
                <FaDog className="text-white text-[200px] opacity-80" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="bg-green-100 p-3 rounded-xl">
                  <FaMapMarkerAlt className="text-green-600 text-xl" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Live Tracking</p>
                  <p className="text-xs text-gray-500">Follow every step</p>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="bg-yellow-100 p-3 rounded-xl">
                  <FaStar className="text-yellow-500 text-xl" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">5-Star Walkers</p>
                  <p className="text-xs text-gray-500">Verified & trusted</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Why Choose FurLove?
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              We make dog walking safe, convenient, and enjoyable for everyone involved.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <FaShieldAlt className="text-orange-500 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Verified Walkers</h3>
              <p className="mt-2 text-gray-600 text-sm">
                All walkers undergo background checks and identity verification for your peace of mind.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <FaMapMarkerAlt className="text-green-500 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">GPS Tracking</h3>
              <p className="mt-2 text-gray-600 text-sm">
                Watch your dog&apos;s walk in real-time with live GPS updates and route mapping.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <FaCreditCard className="text-blue-500 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Secure Payments</h3>
              <p className="mt-2 text-gray-600 text-sm">
                Safe, cashless transactions with automatic payments after each walk.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-purple-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <FaStar className="text-purple-500 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Reviews & Ratings</h3>
              <p className="mt-2 text-gray-600 text-sm">
                Read honest reviews from other dog owners to find the perfect walker.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              How It Works
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Getting started with FurLove is easy. Just three simple steps.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto">
                1
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900">Create Your Profile</h3>
              <p className="mt-3 text-gray-600">
                Sign up and add your dog&apos;s details, including breed, size, and any special needs.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto">
                2
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900">Find a Walker</h3>
              <p className="mt-3 text-gray-600">
                Browse walkers in your area, read reviews, and book the perfect match for your pup.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto">
                3
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900">Track & Relax</h3>
              <p className="mt-3 text-gray-600">
                Follow the walk in real-time, receive photos, and enjoy peace of mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Simple, Transparent Pricing
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the walk type that best fits your dog&apos;s needs.
            </p>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-900">Standard Walk</h3>
              <p className="mt-2 text-gray-500">Perfect for a quick bathroom break</p>
              <p className="mt-6">
                <span className="text-4xl font-bold text-gray-900">$20</span>
                <span className="text-gray-500">/walk</span>
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-2 text-gray-600">
                  <FaCheck className="text-green-500" /> 30 minutes
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <FaCheck className="text-green-500" /> GPS tracking
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <FaCheck className="text-green-500" /> Photo updates
                </li>
              </ul>
            </div>

            <div className="bg-orange-500 rounded-2xl p-8 shadow-lg relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-600 text-white text-sm px-4 py-1 rounded-full">
                Most Popular
              </div>
              <h3 className="text-xl font-semibold text-white">Extended Walk</h3>
              <p className="mt-2 text-orange-100">Great for daily exercise</p>
              <p className="mt-6">
                <span className="text-4xl font-bold text-white">$35</span>
                <span className="text-orange-100">/walk</span>
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-2 text-white">
                  <FaCheck className="text-orange-200" /> 60 minutes
                </li>
                <li className="flex items-center gap-2 text-white">
                  <FaCheck className="text-orange-200" /> GPS tracking
                </li>
                <li className="flex items-center gap-2 text-white">
                  <FaCheck className="text-orange-200" /> Photo updates
                </li>
                <li className="flex items-center gap-2 text-white">
                  <FaCheck className="text-orange-200" /> Playtime included
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold text-gray-900">Adventure Walk</h3>
              <p className="mt-2 text-gray-500">For the active pup</p>
              <p className="mt-6">
                <span className="text-4xl font-bold text-gray-900">$50</span>
                <span className="text-gray-500">/walk</span>
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-2 text-gray-600">
                  <FaCheck className="text-green-500" /> 90 minutes
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <FaCheck className="text-green-500" /> GPS tracking
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <FaCheck className="text-green-500" /> Photo updates
                </li>
                <li className="flex items-center gap-2 text-gray-600">
                  <FaCheck className="text-green-500" /> Park visit
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Ready to Give Your Dog the Best?
          </h2>
          <p className="mt-4 text-lg text-orange-100">
            Join thousands of happy dog owners who trust FurLove for their dog walking needs.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/register/owner"
              className="bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-50 transition-colors"
            >
              Get Started Free
            </Link>
            <Link
              href="/how-it-works"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
