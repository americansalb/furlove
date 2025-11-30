import { format, formatDistance, parseISO } from 'date-fns';

// Date formatting utilities
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM d, yyyy');
}

export function formatDateTime(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'MMM d, yyyy h:mm a');
}

export function formatTime(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'h:mm a');
}

export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return formatDistance(d, new Date(), { addSuffix: true });
}

// Price formatting
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

// Calculate walk price based on duration and walker rate
export function calculateWalkPrice(
  hourlyRate: number,
  durationMinutes: number,
  walkType: string
): number {
  const basePrice = (hourlyRate / 60) * durationMinutes;

  // Add premium for different walk types
  switch (walkType) {
    case 'EXTENDED':
      return basePrice * 1.1; // 10% premium
    case 'ADVENTURE':
      return basePrice * 1.25; // 25% premium
    default:
      return basePrice;
  }
}

// Dog size display
export function formatDogSize(size: string): string {
  const sizes: Record<string, string> = {
    SMALL: 'Small (0-25 lbs)',
    MEDIUM: 'Medium (26-50 lbs)',
    LARGE: 'Large (51-100 lbs)',
    EXTRA_LARGE: 'Extra Large (100+ lbs)',
  };
  return sizes[size] || size;
}

// Walk type display
export function formatWalkType(type: string): string {
  const types: Record<string, string> = {
    STANDARD: '30 min Standard Walk',
    EXTENDED: '60 min Extended Walk',
    ADVENTURE: '90 min Adventure Walk',
  };
  return types[type] || type;
}

// Walk duration by type
export function getWalkDuration(type: string): number {
  const durations: Record<string, number> = {
    STANDARD: 30,
    EXTENDED: 60,
    ADVENTURE: 90,
  };
  return durations[type] || 30;
}

// Status badge colors
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    CONFIRMED: 'bg-blue-100 text-blue-800',
    IN_PROGRESS: 'bg-purple-100 text-purple-800',
    COMPLETED: 'bg-green-100 text-green-800',
    CANCELLED: 'bg-red-100 text-red-800',
    NOT_STARTED: 'bg-gray-100 text-gray-800',
    PAUSED: 'bg-orange-100 text-orange-800',
    PAID: 'bg-green-100 text-green-800',
    REFUNDED: 'bg-gray-100 text-gray-800',
    FAILED: 'bg-red-100 text-red-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

// Calculate distance between two coordinates (Haversine formula)
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 3959; // Earth's radius in miles
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}

// Generate initials from name
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

// Truncate text
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}

// Validate email
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate phone
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^\+?[\d\s-()]{10,}$/;
  return phoneRegex.test(phone);
}

// Format phone number
export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
}

// Generate star rating display
export function generateStars(rating: number): string[] {
  const stars: string[] = [];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  for (let i = 0; i < fullStars; i++) {
    stars.push('full');
  }
  if (hasHalfStar) {
    stars.push('half');
  }
  while (stars.length < 5) {
    stars.push('empty');
  }

  return stars;
}

// Parse availability days
export function parseAvailableDays(days: string): string[] {
  return days.split(',').map((d) => d.trim());
}

// Check if walker is available on a specific day
export function isAvailableOnDay(availableDays: string, day: string): boolean {
  const days = parseAvailableDays(availableDays);
  return days.includes(day);
}

// Get day name from date
export function getDayName(date: Date): string {
  return format(date, 'EEE');
}
