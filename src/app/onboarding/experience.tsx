import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Mascot } from '@/components/mascot';
import { OnboardingLayout } from '@/components/onboarding/OnboardingLayout';
import { SelectionCard } from '@/components/onboarding/SelectionCard';
import { useOnboarding } from '@/app/onboarding/_layout';
import { RunlithColors } from '@/constants/theme';

const EXP = [
  { id: 'never', title: 'Never tried' },
  { id: 'few_times', title: 'Tried a few times' },
  { id: 'occasionally', title: 'Run occasionally' },
  { id: 'regularly', title: 'Run regularly' },
  { id: 'lot', title: 'Run a lot' },
];

export default function ExperienceScreen() {
  const router = useRouter();
  const { data, updateData } = useOnboarding();

  return (
    <OnboardingLayout 
      onNext={() => router.push('/onboarding/basic-info')}
      canGoNext={!!data.experience}
    >
      <View style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 160 }}>
          <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
            <Text style={styles.title}>What's your experience with running?</Text>
            <Text style={styles.subtitle}>This helps me keep it safe and enjoyable.</Text>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(200).duration(500)}>
            {EXP.map((exp) => (
              <SelectionCard
                key={exp.id}
                title={exp.title}
                selected={data.experience === exp.id}
                onPress={() => updateData({ experience: exp.id })}
              />
            ))}
          </Animated.View>
        </ScrollView>
        
        {/* Absolute Mascot at bottom right */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.mascotWrap} pointerEvents="none">
          <Mascot source={require('@/assets/highres_assets/mascot_celebrating.png')} size={120} />
        </Animated.View>
      </View>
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
  mascotWrap: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    zIndex: 10,
  },
});
