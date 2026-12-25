import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Mascot } from '@/components/mascot';
import { OnboardingLayout } from '@/components/onboarding/OnboardingLayout';
import { useOnboarding } from '@/app/onboarding/_layout';
import { RunlithColors } from '@/constants/theme';
import Svg, { Path } from 'react-native-svg';

export default function TimeScreen() {
  const router = useRouter();
  const { data, updateData } = useOnboarding();

  const handleMinus = () => {
    if (data.time > 15) updateData({ time: data.time - 15 });
  };

  const handlePlus = () => {
    if (data.time < 120) updateData({ time: data.time + 15 });
  };

  // Convert pure number to a range string for display
  const getDisplayRange = (val: number) => {
    return `${val}-${val + 15}`;
  };

  return (
    <OnboardingLayout 
      onNext={() => router.push('/onboarding/limitations')}
      nextLabel="Next"
    >
      <View style={{ flex: 1 }}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
          <Text style={styles.title}>How much time can you spend, on most days?</Text>
          <Text style={styles.subtitle}>Be real, so I can plan smart.</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.stepperContainer}>
          <Pressable onPress={handleMinus} style={styles.circleBtn}>
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
              <Path d="M5 12H19" stroke="#3F5036" strokeWidth={2} strokeLinecap="round" />
            </Svg>
          </Pressable>
          
          <View style={styles.timeDisplay}>
            <Text style={styles.timeValue}>{getDisplayRange(data.time)} <Text style={styles.timeUnit}>min</Text></Text>
            <Text style={styles.perDay}>per day</Text>
          </View>

          <Pressable onPress={handlePlus} style={styles.circleBtn}>
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
              <Path d="M12 5V19M5 12H19" stroke="#3F5036" strokeWidth={2} strokeLinecap="round" />
            </Svg>
          </Pressable>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.sliderMock}>
          <View style={styles.sliderTrack}>
            <View style={[styles.sliderFill, { width: `${(data.time / 120) * 100}%` }]} />
            <View style={[styles.sliderThumb, { left: `${(data.time / 120) * 100}%` }]} />
          </View>
          <View style={styles.sliderLabels}>
            <Text style={styles.sliderLabel}>15 min</Text>
            <Text style={styles.sliderLabel}>60 min</Text>
            <Text style={styles.sliderLabel}>120+ min</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.mascotWrap}>
          <Mascot source={require('@/assets/highres_assets/mascot_idle.png')} size={160} />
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
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 40,
  },
  circleBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FAFDF3',
    borderWidth: 1,
    borderColor: '#E6EBE0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeDisplay: {
    alignItems: 'center',
  },
  timeValue: {
    fontSize: 36,
    fontWeight: '800',
    color: '#1F291E',
  },
  timeUnit: {
    fontSize: 20,
    fontWeight: '600',
  },
  perDay: {
    fontSize: 14,
    color: RunlithColors.subtitleText,
    fontWeight: '500',
  },
  sliderMock: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  sliderTrack: {
    height: 6,
    backgroundColor: '#E8F0DD',
    borderRadius: 3,
    position: 'relative',
    justifyContent: 'center',
  },
  sliderFill: {
    position: 'absolute',
    height: 6,
    backgroundColor: '#7B9B64',
    borderRadius: 3,
    left: 0,
  },
  sliderThumb: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#7B9B64',
    marginLeft: -10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  sliderLabel: {
    fontSize: 12,
    color: RunlithColors.captionText,
  },
  mascotWrap: {
    alignItems: 'center',
    flex: 1,
  },
});
