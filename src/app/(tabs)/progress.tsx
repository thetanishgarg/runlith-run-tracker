import React from 'react';
import { StyleSheet, View, Text, ScrollView, Image, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { RunlithColors, BorderRadius } from '@/constants/theme';
import { LineChart } from '@/components/line-chart';
import { Mascot } from '@/components/mascot';
import { SquishButton } from '@/components/SquishButton';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ProgressScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useAuth();
  
  const [completedWorkouts, setCompletedWorkouts] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);

  useFocusEffect(
    useCallback(() => {
      if (!user) return;
      const fetchData = async () => {
        const { data: workoutsData } = await supabase.from('workouts').select('*').eq('user_id', user.id).eq('status', 'completed');
        if (workoutsData) setCompletedWorkouts(workoutsData);

        const { data: profileData } = await supabase.from('profiles').select('*').eq('id', user.id).single();
        if (profileData) setProfile(profileData);
      };
      fetchData();
    }, [user])
  );

  const totalDuration = completedWorkouts.reduce((acc, curr) => acc + (curr.duration || 20), 0);
  const totalCalories = totalDuration * 7;
  const consistency = completedWorkouts.length > 0 ? Math.round((completedWorkouts.length / 28) * 100) : 0;
  
  // Real chart data (mocking the last 5 milestones until we have more real historical data points)
  const chartData = [
    { value: completedWorkouts.length > 0 ? 500 : 0, label: '1' },
    { value: completedWorkouts.length > 2 ? 1500 : (totalCalories > 500 ? totalCalories / 2 : 0), label: '7' },
    { value: completedWorkouts.length > 5 ? 3000 : (totalCalories > 1500 ? totalCalories / 1.5 : 0), label: '14' },
    { value: completedWorkouts.length > 10 ? 5000 : (totalCalories > 3000 ? totalCalories / 1.2 : 0), label: '21' },
    { value: totalCalories, label: '28' },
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
        <Text style={styles.headerTitle}>PROGRESS</Text>
        <View style={styles.monthSelector}>
          <Text style={styles.monthText}>All Time</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          
          <Animated.View entering={FadeInDown.delay(100).duration(500)}>
            <Text style={styles.sectionLabel}>Calories Lost</Text>
            <View style={styles.bigStatRow}>
              <Text style={styles.bigStatValue}>{totalCalories.toLocaleString()}</Text>
              <Text style={styles.bigStatUnit}>kcal</Text>
            </View>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.chartContainer}>
            <LineChart 
              data={chartData} 
              width={SCREEN_WIDTH - 48} 
              height={140}
              lineColor={RunlithColors.sageGreen}
              fillColor={RunlithColors.lightGreen}
            />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.metricsRow}>
            <View style={styles.metricBlock}>
              <Text style={styles.metricLabel}>Current Wt</Text>
              <Text style={styles.metricValue}>
                {profile?.weight ? parseFloat(profile.weight).toFixed(1) : "0.0"} <Text style={styles.metricUnit}>kg</Text>
              </Text>
              <Text style={styles.metricSub}>recorded</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricBlock}>
              <Text style={styles.metricLabel}>Total Dist</Text>
              <Text style={styles.metricValue}>{(completedWorkouts.reduce((acc, curr) => acc + (curr.distance_meters || (curr.duration * 150)), 0) / 1000).toFixed(1)} <Text style={styles.metricUnit}>km</Text></Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricBlock}>
              <Text style={styles.metricLabel}>Consistency</Text>
              <Text style={styles.metricValue}>{consistency}%</Text>
            </View>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.achievementsSection}>
            <View style={styles.achievementsHeader}>
              <Text style={styles.sectionTitle}>Achievements</Text>
              <Text style={styles.viewAllText}>View All</Text>
            </View>
            <Text style={styles.achievementsSubtitle}>Celebrate small wins.</Text>

            <View style={styles.featuredAchievement}>
              <Mascot source={completedWorkouts.length > 0 ? require('@/assets/highres_assets/mascot_celebrating.png') : require('@/assets/highres_assets/mascot_idle.png')} size={100} />
              <View style={styles.featuredTextContent}>
                <Text style={styles.featuredTitle}>{completedWorkouts.length > 0 ? "First Workout" : "No Badges Yet"}</Text>
                <Text style={styles.featuredSubtitle}>{completedWorkouts.length > 0 ? "Completed your first run.\nKeep going!" : "Complete a workout to earn your first badge."}</Text>
              </View>
            </View>

            <View style={styles.badgeRow}>
              {completedWorkouts.length > 0 && <Image source={require('@/assets/highres_assets/hero_badge_5k.png')} style={styles.badgeImage} />}
              {completedWorkouts.length > 6 && <Image source={require('@/assets/highres_assets/hero_badge_5k.png')} style={styles.badgeImage} />}
              {completedWorkouts.length > 13 && <Image source={require('@/assets/highres_assets/hero_badge_5k.png')} style={styles.badgeImage} />}
            </View>
          </Animated.View>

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
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginRight: 8,
  },
  monthText: {
    fontSize: 13,
    fontWeight: '600',
    color: RunlithColors.captionText,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: RunlithColors.captionText,
    marginBottom: 4,
  },
  bigStatRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  bigStatValue: {
    fontSize: 48,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    letterSpacing: -1,
  },
  bigStatUnit: {
    fontSize: 18,
    fontWeight: '500',
    color: RunlithColors.subtitleText,
  },
  chartContainer: {
    marginTop: 32,
    marginBottom: 40,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 48,
  },
  metricBlock: {
    flex: 1,
  },
  metricDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E6EBE0',
    marginHorizontal: 16,
    marginTop: 8,
  },
  metricLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: RunlithColors.captionText,
    marginBottom: 8,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    marginBottom: 4,
  },
  metricUnit: {
    fontSize: 14,
    fontWeight: '500',
  },
  metricSub: {
    fontSize: 11,
    color: RunlithColors.captionText,
  },
  achievementsSection: {
    marginTop: 8,
  },
  achievementsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: RunlithColors.oliveText,
  },
  viewAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: RunlithColors.captionText,
  },
  achievementsSubtitle: {
    fontSize: 14,
    color: RunlithColors.subtitleText,
    marginTop: 4,
    marginBottom: 24,
  },
  featuredAchievement: {
    alignItems: 'center',
    marginBottom: 32,
  },
  featuredTextContent: {
    alignItems: 'center',
    marginTop: 16,
  },
  featuredTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    marginBottom: 8,
  },
  featuredSubtitle: {
    fontSize: 14,
    color: RunlithColors.subtitleText,
    textAlign: 'center',
    lineHeight: 20,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
  },
  badgeImage: {
    width: 64,
    height: 64,
  },
});

