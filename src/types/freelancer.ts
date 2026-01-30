// Keehoo Freelancer Types

export type FreelancerStatus = 
  | 'INVITED'
  | 'PROFILE_INCOMPLETE'
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'NEEDS_REVISION'
  | 'REJECTED'
  | 'APPROVED'
  | 'PUBLISHED'
  | 'SUSPENDED';

export type TaskStatus = 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';

export type ServiceCategory = 
  | 'flowers'
  | 'food'
  | 'cleaning'
  | 'repair'
  | 'delivery'
  | 'beauty'
  | 'photography';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  name: string;
  icon: string;
}

export interface AvailabilityRange {
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  available: boolean; // true for available, false for unavailable
}

export interface FreelancerProfile {
  id: string;
  fullName: string;
  phone: string;
  photoUrl?: string;
  city: string;
  languages: string[];
  services: string[];
  experienceYears: Record<string, number>;
  aadhaarNumber?: string;
  aadhaarDocUrl?: string;
  voterIdNumber?: string;
  voterIdDocUrl?: string;
  bankAccount?: string;
  bankIfsc?: string;
  upiId?: string;
  bio?: string;
  certifications?: string[];
  pastWorkPhotos?: string[];
  availability?: AvailabilityRange[];
  status: FreelancerStatus;
  referredBy?: string;
  createdAt: string;
  updatedAt: string;
  revisionNotes?: string;
}

export interface Task {
  id: string;
  title: string;
  clientName: string;
  clientLocation: string;
  serviceType: string;
  date: string;
  time: string;
  duration: string;
  amount: number;
  status: TaskStatus;
  description: string;
  contactPerson?: string;
  contactPhone?: string;
  specialInstructions?: string;
  createdAt: string;
}

export interface OnboardingData {
  step: number;
  inviteCode?: string;
  phone?: string;
  isPhoneVerified: boolean;
  fullName?: string;
  email?: string;
  password?: string;
  photoUrl?: string;
  city?: string;
  languages: string[];
  services: string[];
  experienceYears: Record<string, number>;
  aadhaarNumber?: string;
  aadhaarDocUrl?: string;
  voterIdNumber?: string;
  voterIdDocUrl?: string;
  certificates: string[];
  pastWorkPhotos: string[];
  bankAccount?: string;
  bankIfsc?: string;
  upiId?: string;
  bio?: string;
  consents?: string[];
}

export const LANGUAGES = [
  'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam',
  'Marathi', 'Bengali', 'Gujarati', 'Odia', 'Sanskrit', 'English'
];

export const CITIES = [
  'Chennai', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad',
  'Kolkata', 'Pune', 'Ahmedabad', 'Varanasi', 'Tirupati',
  'Madurai', 'Kanchipuram', 'Ujjain', 'Haridwar', 'Rishikesh'
];

export const SERVICE_CATEGORIES: Record<ServiceCategory, { label: string; services: ServiceItem[] }> = {
  flowers: {
    label: 'Flowers',
    services: [
      { id: 'flower_shop', category: 'flowers', name: 'Flower Shop', icon: '🌸' },
      { id: 'florist', category: 'flowers', name: 'Florist', icon: '🌺' },
      { id: 'flower_delivery', category: 'flowers', name: 'Flower Delivery', icon: '🌷' },
    ]
  },
  food: {
    label: 'Food',
    services: [
      { id: 'restaurant', category: 'food', name: 'Restaurant', icon: '🍽️' },
      { id: 'catering', category: 'food', name: 'Catering', icon: '🍲' },
      { id: 'bakery', category: 'food', name: 'Bakery', icon: '🥖' },
      { id: 'food_delivery', category: 'food', name: 'Food Delivery', icon: '🍕' },
    ]
  },
  cleaning: {
    label: 'Cleaning',
    services: [
      { id: 'house_cleaning', category: 'cleaning', name: 'House Cleaning', icon: '🧹' },
      { id: 'office_cleaning', category: 'cleaning', name: 'Office Cleaning', icon: '🧽' },
      { id: 'deep_cleaning', category: 'cleaning', name: 'Deep Cleaning', icon: '✨' },
    ]
  },
  repair: {
    label: 'Repair',
    services: [
      { id: 'plumber', category: 'repair', name: 'Plumber', icon: '🔧' },
      { id: 'electrician', category: 'repair', name: 'Electrician', icon: '⚡' },
      { id: 'appliance_repair', category: 'repair', name: 'Appliance Repair', icon: '🔨' },
    ]
  },
  delivery: {
    label: 'Delivery',
    services: [
      { id: 'package_delivery', category: 'delivery', name: 'Package Delivery', icon: '📦' },
      { id: 'grocery_delivery', category: 'delivery', name: 'Grocery Delivery', icon: '🛒' },
      { id: 'courier', category: 'delivery', name: 'Courier', icon: '🚚' },
    ]
  },
  beauty: {
    label: 'Beauty',
    services: [
      { id: 'salon', category: 'beauty', name: 'Salon', icon: '💇' },
      { id: 'spa', category: 'beauty', name: 'Spa', icon: '💆' },
      { id: 'makeup', category: 'beauty', name: 'Makeup', icon: '💄' },
    ]
  },
  photography: {
    label: 'Photography',
    services: [
      { id: 'photographer', category: 'photography', name: 'Photographer', icon: '📸' },
      { id: 'videographer', category: 'photography', name: 'Videographer', icon: '🎥' },
      { id: 'event_photography', category: 'photography', name: 'Event Photography', icon: '📷' },
    ]
  },
};

export const STATUS_CONFIG: Record<FreelancerStatus, { label: string; color: string; bgColor: string; description: string }> = {
  INVITED: {
    label: 'Invited',
    color: 'text-info',
    bgColor: 'bg-info/10',
    description: 'You have been invited to join Keehoo'
  },
  PROFILE_INCOMPLETE: {
    label: 'Incomplete',
    color: 'text-warning',
    bgColor: 'bg-warning/10',
    description: 'Please complete your profile to proceed'
  },
  SUBMITTED: {
    label: 'Submitted',
    color: 'text-info',
    bgColor: 'bg-info/10',
    description: 'Your application has been submitted'
  },
  UNDER_REVIEW: {
    label: 'Under Review',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    description: 'Our team is reviewing your application'
  },
  NEEDS_REVISION: {
    label: 'Needs Revision',
    color: 'text-warning',
    bgColor: 'bg-warning/10',
    description: 'Please update your profile as requested'
  },
  REJECTED: {
    label: 'Rejected',
    color: 'text-destructive',
    bgColor: 'bg-destructive/10',
    description: 'Your application was not approved'
  },
  APPROVED: {
    label: 'Approved',
    color: 'text-success',
    bgColor: 'bg-success/10',
    description: 'Congratulations! You are approved'
  },
  PUBLISHED: {
    label: 'Published',
    color: 'text-success',
    bgColor: 'bg-success/10',
    description: 'Your profile is visible to clients'
  },
  SUSPENDED: {
    label: 'Suspended',
    color: 'text-destructive',
    bgColor: 'bg-destructive/10',
    description: 'Your account has been temporarily suspended'
  },
};
