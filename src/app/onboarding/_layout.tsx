import React, { createContext, useContext, useState } from 'react';
import { Stack } from 'expo-router';
import { RunlithColors } from '@/constants/theme';

export interface OnboardingData {
  goal: string;
  level: string;
  experience: string;
  name: string;
  email: string;
  dob: string;
  gender: string;
  height: string;
  weight: string;
  bodyType: string;
  activities: string[];
  time: number;
  limitations: string[];
}

interface OnboardingContextType {
  data: OnboardingData;
  updateData: (newData: Partial<OnboardingData>) => void;
}

const defaultData: OnboardingData = {
  goal: '',
  level: '',
  experience: '',
  name: '',
  email: '',
  dob: '',
  gender: '',
  height: '',
  weight: '',
  bodyType: '',
  activities: [],
  time: 30,
  limitations: [],
};

const OnboardingContext = createContext<OnboardingContextType>({
  data: defaultData,
  updateData: () => {},
});

export const useOnboarding = () => useContext(OnboardingContext);

export default function OnboardingLayout() {
  const [data, setData] = useState<OnboardingData>(defaultData);

  const updateData = (newData: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...newData }));
  };

  return (
    <OnboardingContext.Provider value={{ data, updateData }}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: RunlithColors.cream },
          animation: 'slide_from_right',
        }}
      />
    </OnboardingContext.Provider>
  );
}
