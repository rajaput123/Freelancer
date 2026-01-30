import React, { createContext, useContext, useState, ReactNode } from 'react';
import { FreelancerProfile, Task, FreelancerStatus } from '@/types/freelancer';

interface AppContextType {
  isAuthenticated: boolean;
  profile: FreelancerProfile | null;
  tasks: Task[];
  setAuthenticated: (value: boolean) => void;
  setProfile: (profile: FreelancerProfile | null) => void;
  updateProfileStatus: (status: FreelancerStatus) => void;
}

const mockProfile: FreelancerProfile = {
  id: '1',
  fullName: 'Ramesh Kumar',
  phone: '+91 98765 43210',
  photoUrl: undefined,
  city: 'Chennai',
  languages: ['Tamil', 'Hindi', 'English'],
  services: ['flower_shop', 'restaurant', 'house_cleaning'],
  experienceYears: { flower_shop: 3, restaurant: 5, house_cleaning: 2 },
  status: 'PUBLISHED',
  createdAt: '2024-01-15',
  updatedAt: '2024-01-20',
  bio: 'Experienced service provider with expertise in flowers, food, and cleaning services.',
  availability: [
    { startDate: '2024-02-01', endDate: '2024-02-29', available: true },
  ],
};

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Website Development Project',
    clientName: 'Tech Solutions Inc.',
    clientLocation: 'T. Nagar, Chennai',
    serviceType: 'Professional Services',
    date: '2024-02-15',
    time: '09:00 AM',
    duration: '3 hours',
    amount: 2500,
    status: 'pending',
    description: 'Develop a responsive website for company anniversary campaign. Full stack development required with modern UI/UX design.',
    contactPerson: 'Mr. Suresh',
    contactPhone: '+91 98765 12345',
    specialInstructions: 'Please arrive 30 mins early. Bring your laptop and development tools. Remote work option available.',
    createdAt: '2024-02-10',
  },
  {
    id: '2',
    title: 'Content Writing Assignment',
    clientName: 'Digital Marketing Agency',
    clientLocation: 'Mylapore, Chennai',
    serviceType: 'Professional Services',
    date: '2024-02-16',
    time: '10:00 AM',
    duration: '2 hours',
    amount: 1500,
    status: 'accepted',
    description: 'Create engaging blog content for client website. Topics include technology trends and business insights. SEO optimization required.',
    contactPerson: 'Ms. Priya',
    contactPhone: '+91 44 2345 6789',
    createdAt: '2024-02-08',
  },
  {
    id: '3',
    title: 'Marketing Campaign Strategy',
    clientName: 'Startup Ventures',
    clientLocation: 'Triplicane, Chennai',
    serviceType: 'Consulting Services',
    date: '2024-02-12',
    time: '11:00 AM',
    duration: '4 hours',
    amount: 5000,
    status: 'completed',
    description: 'Complete digital marketing strategy for new product launch. Includes social media planning, content strategy, and budget allocation.',
    contactPerson: 'Mr. Venkat',
    contactPhone: '+91 98123 45678',
    createdAt: '2024-02-05',
  },
  {
    id: '4',
    title: 'Event Planning Service',
    clientName: 'Corporate Events Ltd.',
    clientLocation: 'Triplicane, Chennai',
    serviceType: 'Administrative Support',
    date: '2024-02-18',
    time: '08:00 AM',
    duration: '5 hours',
    amount: 15000,
    status: 'in_progress',
    description: 'Plan and coordinate corporate annual event with all logistics. Expected attendance: 200+ people. Includes venue setup, catering, and entertainment.',
    contactPerson: 'Mr. Rajan',
    contactPhone: '+91 99887 76655',
    specialInstructions: 'Full event coordination required. Coordinate with catering and decoration teams. Backup plan needed for outdoor venue.',
    createdAt: '2024-02-01',
  },
  {
    id: '5',
    title: 'Logo Design & Branding',
    clientName: 'Fresh Start Bakery',
    clientLocation: 'Adyar, Chennai',
    serviceType: 'Design & Creative',
    date: '2024-02-20',
    time: '02:00 PM',
    duration: '3 hours',
    amount: 3000,
    status: 'pending',
    description: 'Design a modern logo and brand identity for a new bakery. Need creative concepts with color palette and typography suggestions.',
    contactPerson: 'Ms. Anjali',
    contactPhone: '+91 98765 98765',
    specialInstructions: 'Please bring portfolio samples. Client prefers warm, inviting colors.',
    createdAt: '2024-02-11',
  },
  {
    id: '6',
    title: 'Financial Audit & Consultation',
    clientName: 'Small Business Hub',
    clientLocation: 'Nungambakkam, Chennai',
    serviceType: 'Professional Services',
    date: '2024-02-14',
    time: '03:00 PM',
    duration: '4 hours',
    amount: 6000,
    status: 'accepted',
    description: 'Conduct financial audit for small business and provide consultation on tax planning and financial management strategies.',
    contactPerson: 'Mr. Karthik',
    contactPhone: '+91 98765 54321',
    createdAt: '2024-02-09',
  },
  {
    id: '7',
    title: 'Photography for Product Launch',
    clientName: 'Fashion Brand Co.',
    clientLocation: 'Bandra, Mumbai',
    serviceType: 'Design & Creative',
    date: '2024-02-22',
    time: '10:00 AM',
    duration: '6 hours',
    amount: 8000,
    status: 'pending',
    description: 'Professional product photography for new fashion line launch. Studio setup required. Need both lifestyle and product shots.',
    contactPerson: 'Ms. Radhika',
    contactPhone: '+91 98765 11111',
    specialInstructions: 'Bring professional camera equipment. Studio lighting will be provided. Need edited high-resolution images.',
    createdAt: '2024-02-12',
  },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setAuthenticated] = useState(false); // Start unauthenticated
  const [profile, setProfile] = useState<FreelancerProfile | null>(null);
  const [tasks] = useState<Task[]>(mockTasks);

  const updateProfileStatus = (status: FreelancerStatus) => {
    if (profile) {
      setProfile({ ...profile, status });
    }
  };

  return (
    <AppContext.Provider value={{
      isAuthenticated,
      profile,
      tasks,
      setAuthenticated,
      setProfile,
      updateProfileStatus,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
