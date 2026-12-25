import React from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { RunlithColors, BorderRadius } from '@/constants/theme';
import { Mascot } from '@/components/mascot';

export default function WeeklyProgressScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const days = [1, 2, 3, 4, 5, 6, 7];
  const completedDays = 4;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconButton}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M15 18L9 12L15 6" stroke={RunlithColors.oliveText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </Svg>
        </Pressable>
        <Text style={styles.headerTitle}>WEEK 1 PROGRESS</Text>
        <View style={styles.iconButton} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.content}>
          <Text style={styles.title}>Keep going! You're{'\n'}building a habit.</Text>

          <View style={styles.mascotContainer}>
            <Mascot source={require('@/assets/highres_assets/mascot_running.png')} size={200} />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.progressCard}>
          <Text style={styles.sectionLabel}>Days Completed</Text>
          <Text style={styles.progressValue}>4/7</Text>

          <View style={styles.daysRow}>
            {days.map((day) => {
              const isCompleted = day <= completedDays;
              return (
                <View 
                  key={day} 
                  style={[styles.dayCircle, isCompleted && styles.dayCircleCompleted]}
                >
                  <Text style={[styles.dayText, isCompleted && styles.dayTextCompleted]}>
                    {day}
                  </Text>
                </View>
              );
            })}
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.statsCard}>
          <Text style={styles.sectionLabel}>This Week</Text>
          
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Total Time</Text>
              <View style={styles.statValueRow}>
                <Text style={styles.statValue}>85</Text>
                <Text style={styles.statUnit}>min</Text>
              </View>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Distance</Text>
              <View style={styles.statValueRow}>
                <Text style={styles.statValue}>6.2</Text>
                <Text style={styles.statUnit}>km</Text>
              </View>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Calories</Text>
              <View style={styles.statValueRow}>
                <Text style={styles.statValue}>420</Text>
                <Text style={styles.statUnit}>kcal</Text>
              </View>
            </View>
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
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  mascotContainer: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 16,
  },
  mascotImage: {
    width: 200,
    height: 200,
  },
  progressCard: {
    marginHorizontal: 24,
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: RunlithColors.captionText,
    marginBottom: 4,
  },
  progressValue: {
    fontSize: 32,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    marginBottom: 16,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: RunlithColors.warmWhite,
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayCircleCompleted: {
    backgroundColor: RunlithColors.darkGreen,
    borderColor: RunlithColors.darkGreen,
  },
  dayText: {
    fontSize: 13,
    fontWeight: '600',
    color: RunlithColors.captionText,
  },
  dayTextCompleted: {
    color: RunlithColors.warmWhite,
  },
  statsCard: {
    marginHorizontal: 24,
    backgroundColor: RunlithColors.warmWhite,
    borderRadius: BorderRadius.xl,
    padding: 24,
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  statBox: {
    alignItems: 'flex-start',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: RunlithColors.captionText,
    marginBottom: 4,
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
    color: RunlithColors.oliveText,
  },
  statUnit: {
    fontSize: 13,
    fontWeight: '500',
    color: RunlithColors.captionText,
  },
});
