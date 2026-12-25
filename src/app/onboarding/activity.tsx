import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { OnboardingLayout } from '@/components/onboarding/OnboardingLayout';
import { useOnboarding } from '@/app/onboarding/_layout';
import { RunlithColors } from '@/constants/theme';
import Svg, { Path } from 'react-native-svg';

const CheckIcon = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path d="M5 12L10 17L19 8" stroke="#7B9B64" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ACTIVITIES = [
  { id: 'running', label: 'Running' },
  { id: 'walking', label: 'Walking' },
  { id: 'gym', label: 'Gym' },
  { id: 'yoga', label: 'Yoga' },
  { id: 'hiit', label: 'HIIT' },
  { id: 'cycling', label: 'Cycling' },
  { id: 'home', label: 'Home Workouts' },
  { id: 'other', label: 'Other' },
];

export default function ActivityScreen() {
  const router = useRouter();
  const { data, updateData } = useOnboarding();

  const toggleActivity = (id: string) => {
    if (data.activities.includes(id)) {
      updateData({ activities: data.activities.filter(a => a !== id) });
    } else {
      updateData({ activities: [...data.activities, id] });
    }
  };

  return (
    <OnboardingLayout 
      onNext={() => router.push('/onboarding/time')}
      canGoNext={data.activities.length > 0}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
          <Text style={styles.title}>What kind of activities do you enjoy?</Text>
          <Text style={styles.subtitle}>We'll mix them in.</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.grid}>
          {ACTIVITIES.map((activity) => {
            const isSelected = data.activities.includes(activity.id);
            return (
              <Pressable
                key={activity.id}
                style={[styles.card, isSelected && styles.cardSelected]}
                onPress={() => toggleActivity(activity.id)}
              >
                <Text style={[styles.label, isSelected && styles.labelSelected]}>
                  {activity.label}
                </Text>
                {isSelected && (
                  <View style={styles.checkWrap}>
                    <CheckIcon />
                  </View>
                )}
              </Pressable>
            );
          })}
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    width: '48%',
    backgroundColor: '#FAFDF3',
    borderWidth: 1,
    borderColor: '#E6EBE0',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardSelected: {
    borderColor: '#7B9B64',
    backgroundColor: '#F5FAED',
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
    color: '#506842',
  },
  labelSelected: {
    color: '#1F291E',
    fontWeight: '600',
  },
  checkWrap: {
    marginLeft: 8,
  },
});
