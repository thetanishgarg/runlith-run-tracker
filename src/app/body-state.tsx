import React from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable, Image, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { RunlithColors, BorderRadius } from '@/constants/theme';
import { CircularProgress } from '@/components/circular-progress';
import { Mascot } from '@/components/mascot';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function BodyStateScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const metrics = [
    { id: 'energy', label: 'Energy', value: '91%' },
    { id: 'hrv', label: 'HRV', value: '72 ms' },
    { id: 'sleep', label: 'Sleep', value: '8h 21m' },
    { id: 'recovery', label: 'Recovery', value: 'Good' },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconButton}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M15 18L9 12L15 6" stroke={RunlithColors.oliveText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </Svg>
        </Pressable>
        <Text style={styles.headerTitle}>BODY STATE</Text>
        <View style={styles.iconButton} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.content}>
          <Text style={styles.title}>Optimal</Text>
          <Text style={styles.subtitle}>You're ready to push hard today.</Text>

          {/* Large Circular Ring with Mascot */}
          <View style={styles.mascotRingContainer}>
            <CircularProgress 
              size={SCREEN_WIDTH - 64} 
              strokeWidth={12} 
              progress={91} 
              color={RunlithColors.sageGreen}
            />
            <View style={styles.mascotInner}>
              <Mascot source={require('@/assets/highres_assets/mascot_idle.png')} size={160} />
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.metricsCard}>
          <Text style={styles.sectionLabel}>Metrics</Text>
          <View style={styles.metricsList}>
            {metrics.map((metric, index) => (
              <React.Fragment key={metric.id}>
                {index > 0 && <View style={styles.metricDivider} />}
                <View style={styles.metricRow}>
                  <Text style={styles.metricLabel}>{metric.label}</Text>
                  <Text style={styles.metricValue}>{metric.value}</Text>
                </View>
              </React.Fragment>
            ))}
          </View>
        </Animated.View>
        
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: RunlithColors.cream,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: RunlithColors.captionText,
    letterSpacing: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 32,
    paddingTop: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: RunlithColors.subtitleText,
    marginTop: 8,
    textAlign: 'center',
  },
  mascotRingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 48,
    marginBottom: 48,
  },
  mascotInner: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  mascotImage: {
    width: 160,
    height: 160,
  },
  metricsCard: {
    marginHorizontal: 24,
    backgroundColor: RunlithColors.warmWhite,
    borderRadius: BorderRadius.xl,
    padding: 24,
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: RunlithColors.captionText,
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  metricsList: {
    gap: 16,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: RunlithColors.captionText,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '600',
    color: RunlithColors.oliveText,
  },
  metricDivider: {
    height: 1,
    backgroundColor: RunlithColors.divider,
  },
});
