'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import {
  FaSearch,
  FaMapMarkerAlt,
  FaStar,
  FaFilter,
  FaDollarSign,
  FaCheck,
  FaDog,
} from 'react-icons/fa';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import Rating from '@/components/ui/Rating';
import Sidebar from '@/components/layout/Sidebar';
import { formatPrice } from '@/utils/helpers';

interface Walker {
  id: string;
  userId: string;
  bio: string;
  experience: string;
  hourlyRate: number;
  serviceRadius: number;
  address: string;
  rating: number;
  totalReviews: number;
  totalWalks: number;
  isBackgroundChecked: boolean;
  isPetFirstAidCertified: boolean;
  acceptedDogSizes: string;
  distance?: number;
  user: {
    id: string;
    name: string;
    avatar: string | null;
    isVerified: boolean;
  };
}

const dogSizeOptions = [
  { value: '', label: 'All Sizes' },
  { value: 'SMALL', label: 'Small Dogs' },
  { value: 'MEDIUM', label: 'Medium Dogs' },
  { value: 'LARGE', label: 'Large Dogs' },
  { value: 'EXTRA_LARGE', label: 'Extra Large Dogs' },
];

const ratingOptions = [
  { value: '', label: 'Any Rating' },
  { value: '4.5', label: '4.5+ Stars' },
  { value: '4', label: '4+ Stars' },
  { value: '3.5', label: '3.5+ Stars' },
];

export default function WalkersPage() {
  const { data: session } = useSession();
  const [walkers, setWalkers] = useState<Walker[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    dogSize: '',
    minRating: '',
    maxPrice: '',
  });

  useEffect(() => {
    fetchWalkers();
  }, []);

  const fetchWalkers = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.dogSize) params.append('dogSize', filters.dogSize);
      if (filters.minRating) params.append('minRating', filters.minRating);
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);

      const response = await fetch(`/api/walkers?${params.toString()}`);
      const data = await response.json();

      if (data.success) {
        setWalkers(data.data);
      }
    } catch (error) {
      console.error('Error fetching walkers:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = () => {
    setIsLoading(true);
    fetchWalkers();
  };

  const filteredWalkers = walkers.filter((walker) => {
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        walker.user.name.toLowerCase().includes(searchLower) ||
        walker.bio?.toLowerCase().includes(searchLower) ||
        walker.address?.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="flex">
      {session && <Sidebar />}
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Find Dog Walkers</h1>
          <p className="text-gray-600 mt-1">
            Browse trusted walkers in your area
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <Input
                name="search"
                placeholder="Search by name, location, or keywords..."
                value={filters.search}
                onChange={handleFilterChange}
                leftIcon={<FaSearch />}
              />
            </div>
            <Button
              variant="outline"
              leftIcon={<FaFilter />}
              onClick={() => setShowFilters(!showFilters)}
            >
              Filters
            </Button>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="grid md:grid-cols-4 gap-4">
                <Select
                  name="dogSize"
                  label="Dog Size"
                  options={dogSizeOptions}
                  value={filters.dogSize}
                  onChange={handleFilterChange}
                />
                <Select
                  name="minRating"
                  label="Minimum Rating"
                  options={ratingOptions}
                  value={filters.minRating}
                  onChange={handleFilterChange}
                />
                <Input
                  name="maxPrice"
                  type="number"
                  label="Max Price ($/hr)"
                  placeholder="e.g., 30"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                />
                <div className="flex items-end">
                  <Button onClick={applyFilters} fullWidth>
                    Apply Filters
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Results Count */}
        <p className="text-sm text-gray-500 mb-4">
          {filteredWalkers.length} walker{filteredWalkers.length !== 1 ? 's' : ''} found
        </p>

        {/* Walkers Grid */}
        {filteredWalkers.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWalkers.map((walker) => (
              <Link key={walker.id} href={`/walkers/${walker.userId}`}>
                <Card hover className="h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar
                      src={walker.user.avatar}
                      name={walker.user.name}
                      size="lg"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900">{walker.user.name}</h3>
                        {walker.user.isVerified && (
                          <Badge color="green" size="sm">
                            <FaCheck className="mr-1" /> Verified
                          </Badge>
                        )}
                      </div>
                      <Rating
                        value={walker.rating}
                        showValue
                        reviewCount={walker.totalReviews}
                        size="sm"
                      />
                    </div>
                  </div>

                  {walker.bio && (
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{walker.bio}</p>
                  )}

                  <div className="flex flex-wrap gap-2 mb-4">
                    {walker.isBackgroundChecked && (
                      <Badge color="blue" size="sm">
                        Background Checked
                      </Badge>
                    )}
                    {walker.isPetFirstAidCertified && (
                      <Badge color="green" size="sm">
                        Pet First Aid
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    {walker.address && (
                      <span className="flex items-center gap-1">
                        <FaMapMarkerAlt className="text-gray-400" />
                        {walker.address}
                      </span>
                    )}
                    {walker.distance !== undefined && (
                      <span>{walker.distance.toFixed(1)} mi away</span>
                    )}
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1">
                      <FaDog className="text-orange-500" />
                      {walker.totalWalks} walks
                    </span>
                    <span className="flex items-center gap-1 text-green-600 font-semibold">
                      <FaDollarSign />
                      {formatPrice(walker.hourlyRate)}/hr
                    </span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-400">
                      Accepts: {walker.acceptedDogSizes.split(',').join(', ')} dogs
                    </p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <FaSearch className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No walkers found</h3>
            <p className="text-gray-500">Try adjusting your filters or search criteria</p>
          </Card>
        )}
      </div>
    </div>
  );
}
