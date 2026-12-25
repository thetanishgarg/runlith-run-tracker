import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Svg, { Path, Rect, Circle } from 'react-native-svg';
import { OnboardingLayout } from '@/components/onboarding/OnboardingLayout';
import { SelectionCard } from '@/components/onboarding/SelectionCard';
import { useOnboarding } from '@/app/onboarding/_layout';
import { RunlithColors } from '@/constants/theme';

const ScaleIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Rect x="4" y="5" width="16" height="14" rx="3" stroke="#7B9B64" strokeWidth="2" />
    <Path d="M8 5V9H16V5" stroke="#7B9B64" strokeWidth="2" strokeLinejoin="round" />
    <Circle cx="12" cy="7" r="1" fill="#7B9B64" />
  </Svg>
);

const HeartPulseIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ShoeIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M12 12C12 12 10.5 10 8.5 10C6.5 10 5 11.5 5 13.5C5 15.5 6.5 17 8.5 17C10.5 17 12 15 12 15M12 12C12 12 13.5 14 15.5 14C17.5 14 19 12.5 19 10.5C19 8.5 17.5 7 15.5 7C13.5 7 12 9 12 9" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

const SparkleIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M12 3L13.5 8.5L19 10L13.5 11.5L12 17L10.5 11.5L5 10L10.5 8.5L12 3Z" fill="#7B9B64" />
    <Path d="M19 15L19.5 17.5L22 18L19.5 18.5L19 21L18.5 18.5L16 18L18.5 17.5L19 15Z" fill="#7B9B64" />
  </Svg>
);

const LeafIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M12 21C12 21 4 15 4 9C4 5.5 6.5 3 10 3C11.5 3 12 4 12 4C12 4 12.5 3 14 3C17.5 3 20 5.5 20 9C20 15 12 21 12 21Z" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);


const GOALS = [
  { id: 'lose_weight', title: 'Lose Weight', subtitle: 'Burn fat and feel lighter', icon: <ScaleIcon /> },
  { id: 'get_fit', title: 'Get Fit', subtitle: 'Improve stamina and fitness', icon: <HeartPulseIcon /> },
  { id: 'build_endurance', title: 'Build Endurance', subtitle: 'Run longer and stronger', icon: <ShoeIcon /> },
  { id: 'stay_healthy', title: 'Stay Healthy', subtitle: 'Build a habit and feel good', icon: <LeafIcon /> },
  { id: 'other', title: 'Something Else', subtitle: 'I have a different goal', icon: <SparkleIcon /> },
];

export default function GoalScreen() {
  const router = useRouter();
  const { data, updateData } = useOnboarding();

  return (
    <OnboardingLayout 
      onNext={() => router.push('/onboarding/level')}
      canGoNext={!!data.goal}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
          <Text style={styles.title}>What's your main goal?</Text>
          <Text style={styles.subtitle}>I'll build the perfect plan for you.</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          {GOALS.map((goal, index) => (
            <SelectionCard
              key={goal.id}
              title={goal.title}
              subtitle={goal.subtitle}
              icon={goal.icon}
              selected={data.goal === goal.id}
              onPress={() => updateData({ goal: goal.id })}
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
