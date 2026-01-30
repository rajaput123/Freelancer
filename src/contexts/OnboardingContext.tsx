import React, { createContext, useContext, useState, ReactNode } from 'react';
import { OnboardingData } from '@/types/freelancer';

interface OnboardingContextType {
  data: OnboardingData;
  updateData: (updates: Partial<OnboardingData>) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  resetOnboarding: () => void;
}

const initialData: OnboardingData = {
  step: 1,
  isPhoneVerified: false,
  languages: [],
  services: [],
  experienceYears: {},
  certificates: [],
  pastWorkPhotos: [],
};

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<OnboardingData>(initialData);

  const updateData = (updates: Partial<OnboardingData>) => {
    setData(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    setData(prev => ({ ...prev, step: prev.step + 1 }));
  };

  const prevStep = () => {
    setData(prev => ({ ...prev, step: Math.max(1, prev.step - 1) }));
  };

  const goToStep = (step: number) => {
    setData(prev => ({ ...prev, step }));
  };

  const resetOnboarding = () => {
    setData(initialData);
  };

  return (
    <OnboardingContext.Provider value={{ data, updateData, nextStep, prevStep, goToStep, resetOnboarding }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
}
