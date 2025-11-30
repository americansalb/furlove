'use client';

import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

interface RatingProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
  reviewCount?: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
  className?: string;
}

export default function Rating({
  value,
  max = 5,
  size = 'md',
  showValue = false,
  reviewCount,
  onChange,
  readOnly = true,
  className = '',
}: RatingProps) {
  const sizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  const handleClick = (index: number) => {
    if (!readOnly && onChange) {
      onChange(index + 1);
    }
  };

  const renderStar = (index: number) => {
    const filled = value >= index + 1;
    const halfFilled = !filled && value >= index + 0.5;

    const starClass = `
      ${sizes[size]}
      ${filled || halfFilled ? 'text-yellow-400' : 'text-gray-300'}
      ${!readOnly ? 'cursor-pointer hover:text-yellow-500 transition-colors' : ''}
    `;

    if (filled) {
      return (
        <FaStar
          key={index}
          className={starClass}
          onClick={() => handleClick(index)}
        />
      );
    }
    if (halfFilled) {
      return (
        <FaStarHalfAlt
          key={index}
          className={starClass}
          onClick={() => handleClick(index)}
        />
      );
    }
    return (
      <FaRegStar
        key={index}
        className={starClass}
        onClick={() => handleClick(index)}
      />
    );
  };

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="flex">
        {Array.from({ length: max }, (_, i) => renderStar(i))}
      </div>
      {showValue && (
        <span className="ml-1 text-sm font-medium text-gray-700">{value.toFixed(1)}</span>
      )}
      {reviewCount !== undefined && (
        <span className="ml-1 text-sm text-gray-500">({reviewCount} reviews)</span>
      )}
    </div>
  );
}
