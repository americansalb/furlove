'use client';

import React from 'react';
import Image from 'next/image';
import { getInitials } from '@/utils/helpers';

interface AvatarProps {
  src?: string | null;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export default function Avatar({ src, name, size = 'md', className = '' }: AvatarProps) {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-20 h-20 text-2xl',
  };

  const imageSizes = {
    xs: 24,
    sm: 32,
    md: 40,
    lg: 56,
    xl: 80,
  };

  if (src) {
    return (
      <div className={`relative ${sizes[size]} rounded-full overflow-hidden ${className}`}>
        <Image
          src={src}
          alt={name}
          width={imageSizes[size]}
          height={imageSizes[size]}
          className="object-cover w-full h-full"
        />
      </div>
    );
  }

  return (
    <div
      className={`
        ${sizes[size]} rounded-full
        bg-gradient-to-br from-orange-400 to-orange-600
        flex items-center justify-center
        text-white font-medium
        ${className}
      `}
    >
      {getInitials(name)}
    </div>
  );
}
