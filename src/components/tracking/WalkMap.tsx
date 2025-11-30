'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { FaMapMarkerAlt, FaDog, FaWalking } from 'react-icons/fa';

// Dynamically import Leaflet components to avoid SSR issues
const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);
const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
);
const Polyline = dynamic(
  () => import('react-leaflet').then((mod) => mod.Polyline),
  { ssr: false }
);

interface LocationUpdate {
  id: string;
  latitude: number;
  longitude: number;
  timestamp: string;
}

interface WalkMapProps {
  walkId: string;
  locationUpdates: LocationUpdate[];
  isLive?: boolean;
  pickupLocation?: { lat: number; lng: number };
  dogName?: string;
  walkerName?: string;
}

export default function WalkMap({
  walkId,
  locationUpdates,
  isLive = false,
  pickupLocation,
  dogName,
  walkerName,
}: WalkMapProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="h-96 bg-gray-100 rounded-xl flex items-center justify-center">
        <div className="text-center">
          <FaMapMarkerAlt className="text-4xl text-gray-300 mx-auto mb-2" />
          <p className="text-gray-500">Loading map...</p>
        </div>
      </div>
    );
  }

  // Get path coordinates
  const pathCoordinates = locationUpdates.map((loc) => [loc.latitude, loc.longitude] as [number, number]);

  // Get current position (last update)
  const currentPosition = locationUpdates.length > 0
    ? locationUpdates[locationUpdates.length - 1]
    : null;

  // Calculate center
  const center = currentPosition
    ? [currentPosition.latitude, currentPosition.longitude] as [number, number]
    : pickupLocation
    ? [pickupLocation.lat, pickupLocation.lng] as [number, number]
    : [40.7128, -74.006] as [number, number]; // Default to NYC

  return (
    <div className="relative">
      <MapContainer
        center={center}
        zoom={15}
        style={{ height: '400px', width: '100%', borderRadius: '12px' }}
        className="z-0"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* Pickup Location Marker */}
        {pickupLocation && (
          <Marker position={[pickupLocation.lat, pickupLocation.lng]}>
            <Popup>
              <div className="text-center">
                <FaDog className="text-orange-500 text-xl mx-auto" />
                <p className="font-medium">Pickup Location</p>
                {dogName && <p className="text-sm text-gray-500">{dogName}&apos;s home</p>}
              </div>
            </Popup>
          </Marker>
        )}

        {/* Walk Path */}
        {pathCoordinates.length > 1 && (
          <Polyline
            positions={pathCoordinates}
            pathOptions={{ color: '#f97316', weight: 4, opacity: 0.8 }}
          />
        )}

        {/* Current Position Marker */}
        {currentPosition && (
          <Marker position={[currentPosition.latitude, currentPosition.longitude]}>
            <Popup>
              <div className="text-center">
                <FaWalking className="text-green-500 text-xl mx-auto" />
                <p className="font-medium">{walkerName || 'Walker'}</p>
                {dogName && <p className="text-sm text-gray-500">Walking {dogName}</p>}
                {isLive && (
                  <span className="inline-flex items-center text-xs text-green-600 mt-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse" />
                    Live
                  </span>
                )}
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>

      {/* Live indicator */}
      {isLive && (
        <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 z-10">
          <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
          Live Tracking
        </div>
      )}

      {/* Stats overlay */}
      {locationUpdates.length > 0 && (
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 z-10">
          <p className="text-xs text-gray-500">Updates</p>
          <p className="font-semibold">{locationUpdates.length} points</p>
        </div>
      )}
    </div>
  );
}
