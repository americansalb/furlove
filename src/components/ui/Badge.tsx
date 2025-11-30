'use client';

import React from 'react';
import { getStatusColor } from '@/utils/helpers';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'status';
  status?: string;
  color?: 'gray' | 'orange' | 'green' | 'red' | 'blue' | 'yellow' | 'purple';
  size?: 'sm' | 'md';
  className?: string;
}

export default function Badge({
  children,
  variant = 'default',
  status,
  color = 'gray',
  size = 'md',
  className = '',
}: BadgeProps) {
  const colors = {
    gray: 'bg-gray-100 text-gray-800',
    orange: 'bg-orange-100 text-orange-800',
    green: 'bg-green-100 text-green-800',
    red: 'bg-red-100 text-red-800',
    blue: 'bg-blue-100 text-blue-800',
    yellow: 'bg-yellow-100 text-yellow-800',
    purple: 'bg-purple-100 text-purple-800',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
  };

  const colorClass = variant === 'status' && status ? getStatusColor(status) : colors[color];

  return (
    <span
      className={`
        inline-flex items-center font-medium rounded-full
        ${colorClass}
        ${sizes[size]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
