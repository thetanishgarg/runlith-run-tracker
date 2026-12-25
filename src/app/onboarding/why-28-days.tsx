import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Mascot } from '@/components/mascot';
import { OnboardingLayout } from '@/components/onboarding/OnboardingLayout';
import { RunlithColors } from '@/constants/theme';
import Svg, { Path, Rect, Circle } from 'react-native-svg';

const CalendarIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M16 2V6" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M8 2V6" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M3 10H21" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const TrendIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M23 6L13.5 15.5L8.5 10.5L1 18" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M17 6H23V12" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const SparkleIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" fill="#7B9B64" />
  </Svg>
);

const REASONS = [
  { id: '1', title: 'Build a Habit', desc: 'It takes ~3 weeks to build a lasting habit.', icon: <CalendarIcon /> },
  { id: '2', title: 'See Progress', desc: "You'll feel and see real changes.", icon: <TrendIcon /> },
  { id: '3', title: 'Stay Motivated', desc: 'Short-term goal keeps you consistent.', icon: <SparkleIcon /> },
];

export default function Why28DaysScreen() {
  const router = useRouter();

  return (
    <OnboardingLayout 
      onNext={() => router.push('/onboarding/youre-in')}
      nextLabel="Next"
    >
      <View style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
          <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
            <Text style={styles.title}>Why 28 days?</Text>
            <Text style={styles.subtitle}>Because real transformation happens step by step.</Text>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(200).duration(500)}>
            {REASONS.map((reason, index) => (
              <View key={reason.id} style={styles.card}>
                <View style={styles.iconWrap}>
                  {reason.icon}
                </View>
                <View style={styles.textWrap}>
                  <Text style={styles.cardTitle}>{reason.title}</Text>
                  <Text style={styles.cardDesc}>{reason.desc}</Text>
                </View>
              </View>
            ))}
          </Animated.View>
        </ScrollView>
        
        {/* Mascot */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.mascotWrap} pointerEvents="none">
          <Mascot source={require('@/assets/highres_assets/mascot_idle.png')} size={140} />
        </Animated.View>
      </View>
    </OnboardingLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: 20,
    marginBottom: 40,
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
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#FAFDF3',
    borderWidth: 1,
    borderColor: '#E6EBE0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textWrap: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F291E',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 14,
    color: RunlithColors.subtitleText,
  },
  mascotWrap: {
    position: 'absolute',
    bottom: -20,
    left: -20,
    zIndex: 10,
  },
});
