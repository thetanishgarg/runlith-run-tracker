import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Mascot } from '@/components/mascot';
import { OnboardingLayout } from '@/components/onboarding/OnboardingLayout';
import { SelectionCard } from '@/components/onboarding/SelectionCard';
import { useOnboarding } from '@/app/onboarding/_layout';
import { RunlithColors } from '@/constants/theme';

const LEVELS = [
  { id: 'just_starting', title: 'Just Starting Out', subtitle: "I'm new to fitness" },
  { id: 'lightly_active', title: 'Lightly Active', subtitle: 'I exercise sometimes' },
  { id: 'moderately_active', title: 'Moderately Active', subtitle: 'I exercise regularly' },
  { id: 'very_active', title: 'Very Active', subtitle: 'I train hard' },
];

export default function LevelScreen() {
  const router = useRouter();
  const { data, updateData } = useOnboarding();

  return (
    <OnboardingLayout 
      onNext={() => router.push('/onboarding/experience')}
      canGoNext={!!data.level}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
          <Text style={styles.title}>Where are you starting from?</Text>
          <Text style={styles.subtitle}>No wrong answers. This helps me adjust to you.</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.mascotWrap}>
          <Mascot source={require('@/assets/highres_assets/mascot_running.png')} size={140} />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(300).duration(500)}>
          {LEVELS.map((lvl) => (
            <SelectionCard
              key={lvl.id}
              title={lvl.title}
              subtitle={lvl.subtitle}
              selected={data.level === lvl.id}
              onPress={() => updateData({ level: lvl.id })}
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
    marginBottom: 20,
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
  mascotWrap: {
    alignItems: 'center',
    marginBottom: 24,
  },
});
