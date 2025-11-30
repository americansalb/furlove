'use client';

import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaDog, FaPlus, FaEdit, FaTrash, FaWeight, FaBirthdayCake } from 'react-icons/fa';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import Sidebar from '@/components/layout/Sidebar';
import { Dog } from '@/types';
import { formatDogSize } from '@/utils/helpers';

export default function DogsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [dogs, setDogs] = useState<Dog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; dog: Dog | null }>({
    open: false,
    dog: null,
  });

  useEffect(() => {
    if (status === 'loading') return;
    if (!session) {
      router.push('/auth/login');
      return;
    }
    fetchDogs();
  }, [session, status, router]);

  const fetchDogs = async () => {
    try {
      const response = await fetch('/api/dogs');
      const data = await response.json();
      if (data.success) {
        setDogs(data.data);
      }
    } catch (error) {
      console.error('Error fetching dogs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteDog = async () => {
    if (!deleteModal.dog) return;

    try {
      const response = await fetch(`/api/dogs/${deleteModal.dog.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setDogs(dogs.filter((d) => d.id !== deleteModal.dog?.id));
        setDeleteModal({ open: false, dog: null });
      }
    } catch (error) {
      console.error('Error deleting dog:', error);
    }
  };

  if (status === 'loading' || isLoading) {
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Dogs</h1>
            <p className="text-gray-600 mt-1">Manage your furry friends</p>
          </div>
          <Link href="/dogs/new">
            <Button leftIcon={<FaPlus />}>Add Dog</Button>
          </Link>
        </div>

        {/* Dogs Grid */}
        {dogs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dogs.map((dog) => (
              <Card key={dog.id} className="overflow-hidden">
                {/* Dog Image */}
                <div className="h-48 bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center -m-5 mb-4">
                  {dog.photo ? (
                    <img
                      src={dog.photo}
                      alt={dog.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <FaDog className="text-6xl text-orange-300" />
                  )}
                </div>

                {/* Dog Info */}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{dog.name}</h3>
                    <Badge color={dog.gender === 'MALE' ? 'blue' : 'pink'}>
                      {dog.gender}
                    </Badge>
                  </div>
                  <p className="text-gray-600 mb-3">{dog.breed}</p>

                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <FaBirthdayCake /> {dog.age} years
                    </span>
                    <span className="flex items-center gap-1">
                      <FaWeight /> {dog.weight} lbs
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge color="gray" size="sm">
                      {formatDogSize(dog.size)}
                    </Badge>
                    {dog.isNeutered && (
                      <Badge color="green" size="sm">
                        Neutered
                      </Badge>
                    )}
                    {dog.isVaccinated && (
                      <Badge color="blue" size="sm">
                        Vaccinated
                      </Badge>
                    )}
                  </div>

                  {dog.specialNeeds && (
                    <p className="text-sm text-gray-500 mb-4 truncate">
                      Special needs: {dog.specialNeeds}
                    </p>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-4 border-t border-gray-100">
                    <Link href={`/dogs/${dog.id}`} className="flex-1">
                      <Button variant="outline" fullWidth size="sm" leftIcon={<FaEdit />}>
                        Edit
                      </Button>
                    </Link>
                    <Button
                      variant="danger"
                      size="sm"
                      leftIcon={<FaTrash />}
                      onClick={() => setDeleteModal({ open: true, dog })}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <FaDog className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No dogs yet</h3>
            <p className="text-gray-500 mb-6">Add your first furry friend to get started</p>
            <Link href="/dogs/new">
              <Button leftIcon={<FaPlus />}>Add Your First Dog</Button>
            </Link>
          </Card>
        )}

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModal.open}
          onClose={() => setDeleteModal({ open: false, dog: null })}
          title="Delete Dog"
          size="sm"
        >
          <div className="text-center">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaTrash className="text-red-500 text-2xl" />
            </div>
            <p className="text-gray-600 mb-6">
              Are you sure you want to remove <strong>{deleteModal.dog?.name}</strong> from your
              profile? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                fullWidth
                onClick={() => setDeleteModal({ open: false, dog: null })}
              >
                Cancel
              </Button>
              <Button variant="danger" fullWidth onClick={handleDeleteDog}>
                Delete
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}
