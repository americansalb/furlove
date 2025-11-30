// Type definitions for FurLove Dog Walking App

export type Role = 'OWNER' | 'WALKER' | 'ADMIN';
export type DogSize = 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE';
export type Gender = 'MALE' | 'FEMALE';
export type WalkType = 'STANDARD' | 'EXTENDED' | 'ADVENTURE';
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
export type PaymentStatus = 'PENDING' | 'PAID' | 'REFUNDED' | 'FAILED';
export type WalkStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'PAUSED' | 'COMPLETED' | 'CANCELLED';
export type NotificationType =
  | 'BOOKING_REQUEST'
  | 'BOOKING_CONFIRMED'
  | 'BOOKING_CANCELLED'
  | 'WALK_STARTED'
  | 'WALK_COMPLETED'
  | 'NEW_MESSAGE'
  | 'NEW_REVIEW'
  | 'PAYMENT_RECEIVED'
  | 'SYSTEM';

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  role: Role;
  isVerified: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  walkerProfile?: WalkerProfile;
  dogs?: Dog[];
}

export interface WalkerProfile {
  id: string;
  userId: string;
  user?: User;
  bio?: string;
  experience?: string;
  hourlyRate: number;
  serviceRadius: number;
  latitude?: number;
  longitude?: number;
  address?: string;
  availableDays: string;
  availableFrom: string;
  availableTo: string;
  acceptedDogSizes: string;
  maxDogsPerWalk: number;
  isBackgroundChecked: boolean;
  isPetFirstAidCertified: boolean;
  rating: number;
  totalReviews: number;
  totalWalks: number;
  stripeAccountId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Dog {
  id: string;
  ownerId: string;
  owner?: User;
  name: string;
  breed: string;
  age: number;
  weight: number;
  size: DogSize;
  gender: Gender;
  isNeutered: boolean;
  photo?: string;
  specialNeeds?: string;
  medicalInfo?: string;
  behaviorNotes?: string;
  isVaccinated: boolean;
  veterinarianContact?: string;
  emergencyContact?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Booking {
  id: string;
  ownerId: string;
  owner?: User;
  walkerId?: string;
  walker?: User;
  dogId: string;
  dog?: Dog;
  scheduledDate: Date;
  duration: number;
  walkType: WalkType;
  status: BookingStatus;
  pickupAddress: string;
  pickupLat?: number;
  pickupLng?: number;
  specialInstructions?: string;
  price: number;
  paymentStatus: PaymentStatus;
  paymentIntentId?: string;
  createdAt: Date;
  updatedAt: Date;
  walk?: Walk;
  review?: Review;
}

export interface Walk {
  id: string;
  bookingId: string;
  booking?: Booking;
  startTime?: Date;
  endTime?: Date;
  actualDuration?: number;
  distance?: number;
  status: WalkStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  locationUpdates?: LocationUpdate[];
  photos?: WalkPhoto[];
}

export interface LocationUpdate {
  id: string;
  walkId: string;
  latitude: number;
  longitude: number;
  timestamp: Date;
}

export interface WalkPhoto {
  id: string;
  walkId: string;
  dogId: string;
  dog?: Dog;
  url: string;
  caption?: string;
  createdAt: Date;
}

export interface Message {
  id: string;
  senderId: string;
  sender?: User;
  receiverId: string;
  receiver?: User;
  content: string;
  isRead: boolean;
  createdAt: Date;
}

export interface Review {
  id: string;
  bookingId: string;
  booking?: Booking;
  reviewerId: string;
  reviewer?: User;
  revieweeId: string;
  reviewee?: User;
  rating: number;
  comment?: string;
  createdAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: string;
  isRead: boolean;
  createdAt: Date;
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  phone?: string;
  role: Role;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

// Search/Filter types
export interface WalkerSearchFilters {
  location?: { lat: number; lng: number };
  radius?: number;
  minRating?: number;
  maxPrice?: number;
  dogSize?: DogSize;
  date?: Date;
  availableDays?: string[];
}

export interface BookingFilters {
  status?: BookingStatus;
  startDate?: Date;
  endDate?: Date;
}
