import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { OnboardingLayout } from '@/components/onboarding/OnboardingLayout';
import { SelectionCard } from '@/components/onboarding/SelectionCard';
import { useOnboarding } from '@/app/onboarding/_layout';
import { RunlithColors } from '@/constants/theme';
import Svg, { Path } from 'react-native-svg';

const PersonIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M6 21V19C6 16.7909 7.79086 15 10 15H14C16.2091 15 18 16.7909 18 19V21" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>
);

const CheckIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M20 6L9 17l-5-5" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>
);

const OPTIONS = [
  { id: 'none', label: 'No, I\'m good', icon: <CheckIcon /> },
  { id: 'knee', label: 'Knee Issues', icon: <PersonIcon /> },
  { id: 'back', label: 'Back Pain', icon: <PersonIcon /> },
  { id: 'other', label: 'Other Injury', icon: <PersonIcon /> },
  { id: 'prefer_not', label: 'Prefer not to say', icon: <PersonIcon /> },
];

export default function LimitationsScreen() {
  const router = useRouter();
  const { data, updateData } = useOnboarding();

  const toggleOption = (id: string) => {
    if (id === 'none' || id === 'prefer_not') {
      updateData({ limitations: [id] });
      return;
    }
    
    let current = data.limitations.filter(x => x !== 'none' && x !== 'prefer_not');
    if (current.includes(id)) {
      current = current.filter(x => x !== id);
    } else {
      current = [...current, id];
    }
    updateData({ limitations: current });
  };

  return (
    <OnboardingLayout 
      onNext={() => router.push('/onboarding/preview')}
      canGoNext={data.limitations.length > 0}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
          <Text style={styles.title}>Any injuries or health conditions?</Text>
          <Text style={styles.subtitle}>We'll keep you safe.</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          {OPTIONS.map((opt) => (
            <SelectionCard
              key={opt.id}
              title={opt.label}
              icon={opt.icon}
              selected={data.limitations.includes(opt.id)}
              onPress={() => toggleOption(opt.id)}
            />
          ))}
        </Animated.View>
      </ScrollView>
    </OnboardingLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: 20,
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1F291E',
    marginBottom: 12,
    letterSpacing: -1,
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 16,
    color: RunlithColors.subtitleText,
    lineHeight: 24,
  },
});
