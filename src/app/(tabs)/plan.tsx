import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Rect } from 'react-native-svg';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { RunlithColors, BorderRadius } from '@/constants/theme';
import { Mascot } from '@/components/mascot';
import { SquishButton } from '@/components/SquishButton';

export default function PlanScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const phases = [
    {
      id: 1,
      title: 'Phase 1: Build',
      days: 'Days 1–7',
      locked: false,
    },
    {
      id: 2,
      title: 'Phase 2: Progress',
      days: 'Days 8–14',
      locked: true,
    },
    {
      id: 3,
      title: 'Phase 3: Strength',
      days: 'Days 15–21',
      locked: true,
    },
    {
      id: 4,
      title: 'Phase 4: Thrive',
      days: 'Days 22–28',
      locked: true,
    },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.iconButton}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M15 18L9 12L15 6" stroke={RunlithColors.captionText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </Svg>
        </View>
        <Text style={styles.headerTitle}>28-DAY PLAN</Text>
        <View style={styles.iconButton} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Vertical Timeline Track */}
          <View style={styles.timelineTrack} />

          {phases.map((phase, index) => (
            <Animated.View 
              key={phase.id} 
              entering={FadeInDown.delay(100 * index).duration(500)}
              style={styles.phaseRow}
            >
              {/* Timeline Node */}
              <View style={styles.timelineNodeContainer}>
                <View style={[styles.timelineNode, !phase.locked && styles.timelineNodeActive]} />
              </View>

              {/* Card */}
              <SquishButton 
                style={[styles.phaseCard, phase.locked && styles.phaseCardLocked]}
                onPress={() => {
                  if (!phase.locked) router.push('/journey'); // Link to overview or progress
                }}
              >
                <View style={styles.phaseLeft}>
                  {phase.locked ? (
                    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                      <Rect x="5" y="11" width="14" height="10" rx="2" stroke={RunlithColors.captionText} strokeWidth="2"/>
                      <Path d="M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11" stroke={RunlithColors.captionText} strokeWidth="2" strokeLinecap="round"/>
                    </Svg>
                  ) : (
                    <Mascot source={require('@/assets/highres_assets/mascot_idle.png')} size={56} />
                  )}
                </View>

                <View style={styles.phaseRight}>
                  <Text style={[styles.phaseTitle, phase.locked && styles.textLocked]}>{phase.title}</Text>
                  <Text style={styles.phaseDays}>{phase.days}</Text>
                </View>
              </SquishButton>
            </Animated.View>
          ))}
        </View>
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
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 40,
    position: 'relative',
  },
  timelineTrack: {
    position: 'absolute',
    left: 48,
    top: 48,
    bottom: 60,
    width: 2,
    backgroundColor: '#E6EBE0',
    zIndex: 0,
  },
  phaseRow: {
    flexDirection: 'row',
    marginBottom: 24,
    alignItems: 'center',
    zIndex: 1,
  },
  timelineNodeContainer: {
    width: 48,
    alignItems: 'center',
  },
  timelineNode: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E6EBE0',
    borderWidth: 2,
    borderColor: RunlithColors.cream,
  },
  timelineNodeActive: {
    backgroundColor: RunlithColors.sageGreen,
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  phaseCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFDF3',
    borderRadius: BorderRadius.large,
    padding: 20,
    borderWidth: 1,
    borderColor: RunlithColors.sageGreen,
    marginLeft: 8,
  },
  phaseCardLocked: {
    borderColor: 'transparent',
    backgroundColor: 'transparent',
    borderWidth: 0,
  },
  phaseLeft: {
    width: 64,
    justifyContent: 'center',
    alignItems: 'center',
  },
  phaseRight: {
    flex: 1,
    paddingLeft: 16,
  },
  phaseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: RunlithColors.oliveText,
    marginBottom: 4,
  },
  textLocked: {
    color: RunlithColors.captionText,
  },
  phaseDays: {
    fontSize: 14,
    fontWeight: '400',
    color: RunlithColors.subtitleText,
  },
});

