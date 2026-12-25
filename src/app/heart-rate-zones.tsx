import React from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
  Text,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { RunlithColors } from '@/constants/theme';

export default function HeartRateZonesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const zones = [
    { name: 'Zone 5', label: 'Maximum', range: '171+ bpm', color: RunlithColors.zone5 },
    { name: 'Zone 4', label: 'Hard', range: '152 – 170 bpm', color: RunlithColors.zone4 },
    { name: 'Zone 3', label: 'Moderate', range: '133 – 151 bpm', color: RunlithColors.zone3 },
    { name: 'Zone 2', label: 'Fat Burn', range: '114 – 132 bpm', color: RunlithColors.zone2 },
    { name: 'Zone 1', label: 'Warm Up', range: '95 – 113 bpm', color: RunlithColors.zone1 },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          style={styles.iconButton}
          onPress={() => router.back()}
        >
          <Svg width={20} height={20} viewBox="0 0 24 24" fill={RunlithColors.oliveText}>
            <Path d="M15.41 16.59L10.83 12L15.41 7.41L14 6L8 12L14 18L15.41 16.59Z" />
          </Svg>
        </Pressable>
        <View style={styles.headerTitleRow}>
          <Text style={styles.headerTitle}>ZONES</Text>
          <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
            <Path d="M11 7H13V9H11V7ZM11 11H13V17H11V11ZM12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z" fill={RunlithColors.captionText} />
          </Svg>
        </View>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.zonesList}>
          {zones.map((zone, index) => (
            <View key={index} style={styles.zoneRow}>
              <View style={[styles.zoneDot, { backgroundColor: zone.color }]} />
              <Text style={[styles.zoneName, zone.name === 'Zone 2' && styles.zoneNameActive]}>{zone.name}</Text>
              <Text style={[styles.zoneLabel, zone.name === 'Zone 2' && styles.zoneLabelActive]}>{zone.label}</Text>
              <Text style={[styles.zoneRange, zone.name === 'Zone 2' && styles.zoneRangeActive]}>{zone.range}</Text>
            </View>
          ))}
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          <View style={styles.divider} />
          
          <View style={styles.summaryRow}>
            <View style={styles.heartIconContainer}>
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <Path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5C2 5.41 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.41 22 8.5C22 12.27 18.6 15.36 13.45 20.03L12 21.35Z" stroke={RunlithColors.sageGreen} strokeWidth={1.5} fill="none" />
              </Svg>
            </View>
            <Text style={styles.summaryText}>
              You spent 79% of your{'\n'}time in Fat Burn Zone.
            </Text>
          </View>
        </Animated.View>
        
        <View style={{ height: 40 }} />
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
    padding: 8,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: RunlithColors.captionText,
    letterSpacing: 1.5,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  zonesList: {
    marginBottom: 40,
  },
  zoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
  },
  zoneDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 16,
  },
  zoneName: {
    width: 65,
    fontSize: 13,
    fontWeight: '600',
    color: RunlithColors.captionText,
  },
  zoneNameActive: {
    color: RunlithColors.oliveText,
    fontWeight: '700',
  },
  zoneLabel: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    color: RunlithColors.captionText,
  },
  zoneLabelActive: {
    color: RunlithColors.oliveText,
    fontWeight: '600',
  },
  zoneRange: {
    fontSize: 13,
    fontWeight: '500',
    color: RunlithColors.captionText,
  },
  zoneRangeActive: {
    color: RunlithColors.oliveText,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: RunlithColors.divider,
    marginBottom: 32,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  heartIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: RunlithColors.lightGreen,
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryText: {
    fontSize: 14,
    fontWeight: '500',
    color: RunlithColors.oliveText,
    lineHeight: 20,
  },
});
