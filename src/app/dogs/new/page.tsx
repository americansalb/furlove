'use client';

import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaDog, FaArrowLeft } from 'react-icons/fa';
import Card, { CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Sidebar from '@/components/layout/Sidebar';

const dogSizeOptions = [
  { value: 'SMALL', label: 'Small (0-25 lbs)' },
  { value: 'MEDIUM', label: 'Medium (26-50 lbs)' },
  { value: 'LARGE', label: 'Large (51-100 lbs)' },
  { value: 'EXTRA_LARGE', label: 'Extra Large (100+ lbs)' },
];

const genderOptions = [
  { value: 'MALE', label: 'Male' },
  { value: 'FEMALE', label: 'Female' },
];

export default function NewDogPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    breed: '',
    age: '',
    weight: '',
    size: 'MEDIUM',
    gender: 'MALE',
    isNeutered: false,
    isVaccinated: true,
    specialNeeds: '',
    medicalInfo: '',
    behaviorNotes: '',
    veterinarianContact: '',
    emergencyContact: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/dogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to add dog');
      }

      router.push('/dogs');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add dog');
      setIsLoading(false);
    }
  };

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
      <div className="flex-1 p-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/dogs"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <FaArrowLeft /> Back to My Dogs
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Add a New Dog</h1>
          <p className="text-gray-600 mt-1">Tell us about your furry friend</p>
        </div>

        <form onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm mb-6">
              {error}
            </div>
          )}

          {/* Basic Information */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FaDog className="text-orange-500" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  name="name"
                  label="Dog's Name"
                  placeholder="e.g., Buddy"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <Input
                  name="breed"
                  label="Breed"
                  placeholder="e.g., Golden Retriever"
                  value={formData.breed}
                  onChange={handleChange}
                  required
                />
                <Input
                  name="age"
                  label="Age (years)"
                  type="number"
                  placeholder="e.g., 3"
                  value={formData.age}
                  onChange={handleChange}
                  required
                />
                <Input
                  name="weight"
                  label="Weight (lbs)"
                  type="number"
                  placeholder="e.g., 65"
                  value={formData.weight}
                  onChange={handleChange}
                  required
                />
                <Select
                  name="size"
                  label="Size"
                  options={dogSizeOptions}
                  value={formData.size}
                  onChange={handleChange}
                  required
                />
                <Select
                  name="gender"
                  label="Gender"
                  options={genderOptions}
                  value={formData.gender}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="flex gap-6 mt-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="isNeutered"
                    checked={formData.isNeutered}
                    onChange={handleChange}
                    className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-700">Neutered/Spayed</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="isVaccinated"
                    checked={formData.isVaccinated}
                    onChange={handleChange}
                    className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-700">Vaccinations Up-to-Date</span>
                </label>
              </div>
            </CardContent>
          </Card>

          {/* Health & Behavior */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Health & Behavior</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <Textarea
                  name="specialNeeds"
                  label="Special Needs"
                  placeholder="Any special requirements or needs..."
                  value={formData.specialNeeds}
                  onChange={handleChange}
                  rows={3}
                />
                <Textarea
                  name="medicalInfo"
                  label="Medical Information"
                  placeholder="Any medical conditions, medications, or allergies..."
                  value={formData.medicalInfo}
                  onChange={handleChange}
                  rows={3}
                />
                <Textarea
                  name="behaviorNotes"
                  label="Behavior Notes"
                  placeholder="How does your dog behave on walks? Any triggers or preferences..."
                  value={formData.behaviorNotes}
                  onChange={handleChange}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contacts */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Emergency Contacts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  name="veterinarianContact"
                  label="Veterinarian Contact"
                  placeholder="Vet name and phone number"
                  value={formData.veterinarianContact}
                  onChange={handleChange}
                />
                <Input
                  name="emergencyContact"
                  label="Emergency Contact"
                  placeholder="Alternative contact person"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                />
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex gap-4">
            <Link href="/dogs">
              <Button variant="outline" type="button">
                Cancel
              </Button>
            </Link>
            <Button type="submit" isLoading={isLoading}>
              Add Dog
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
