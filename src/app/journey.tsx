import React from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable, Image, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';

import { RunlithColors, BorderRadius } from '@/constants/theme';
import { CircularProgress } from '@/components/circular-progress';
import { Mascot } from '@/components/mascot';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function JourneyScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useAuth();
  const [completedCount, setCompletedCount] = useState(0);
  const [pendingWorkout, setPendingWorkout] = useState<any>(null);
  const [completedToday, setCompletedToday] = useState(false);

  useEffect(() => {
    if (!user) return;
    const fetchProgress = async () => {
      const { count } = await supabase
        .from('workouts')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .neq('title', 'Free Run');
      
      setCompletedCount(count || 0);

      const { data: pending } = await supabase
        .from('workouts')
        .select('*')
        .eq('user_id', user.id)
        .eq('status', 'pending')
        .order('created_at', { ascending: true })
        .limit(1)
        .single();
        
      if (pending) setPendingWorkout(pending);

      // Check if a workout was completed today
      const { data: lastCompleted } = await supabase
        .from('workouts')
        .select('updated_at, created_at, status')
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .order('updated_at', { ascending: false })
        .limit(1)
        .single();
        
      if (lastCompleted) {
        // Use updated_at since status changes from pending to completed
        const lastDate = new Date(lastCompleted.updated_at || lastCompleted.created_at).toDateString();
        const today = new Date().toDateString();
        setCompletedToday(lastDate === today);
      }
    };
    fetchProgress();
  }, [user]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconButton}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M15 18L9 12L15 6" stroke={RunlithColors.oliveText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </Svg>
        </Pressable>
        <Text style={styles.headerTitle}>28-DAY JOURNEY</Text>
        <Pressable onPress={() => router.push('/(tabs)')} style={styles.iconButton}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke={RunlithColors.oliveText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <Path d="M9 22V12H15V22" stroke={RunlithColors.oliveText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </Svg>
        </Pressable>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.content}>
          <View style={styles.progressHeader}>
            <Text style={styles.title}>Your progress</Text>
            <Text style={styles.subtitle}>{completedCount + 1} / 28 Days</Text>
          </View>

          {/* Large Circular Ring with Mascot */}
          <View style={styles.mascotRingContainer}>
            <CircularProgress 
              size={SCREEN_WIDTH - 64} 
              strokeWidth={12} 
              progress={Math.max(1, (completedCount / 28) * 100)} // Progress percentage
              color={RunlithColors.sageGreen}
            />
            <View style={styles.mascotInner}>
              <Mascot source={require('@/assets/highres_assets/mascot_idle.png')} size={140} />
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.phaseCard}>
          <Text style={styles.phaseTitle}>Phase 1: Build</Text>
          <Text style={styles.phaseDays}>Days 1–7</Text>
          <Text style={styles.phaseFocus}>Focus: Consistency</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.nextUpSection}>
          <Text style={styles.sectionTitle}>Next up</Text>
          {completedToday ? (
            <View style={[styles.nextUpCard, { opacity: 0.7 }]}>
              <Text style={styles.nextUpText}>Done for today. See you tomorrow! ✨</Text>
            </View>
          ) : (
            <Pressable style={styles.nextUpCard} onPress={() => router.push('/day-plan')}>
              <Text style={styles.nextUpText}>{pendingWorkout ? pendingWorkout.title : "Ready for next plan"}</Text>
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <Path d="M9 18L15 12L9 6" stroke={RunlithColors.oliveText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </Svg>
            </Pressable>
          )}
        </Animated.View>
        
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Note: Bottom tab bar would typically overlay here if inside tabs */}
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
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: RunlithColors.oliveText,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: RunlithColors.captionText,
  },
  mascotRingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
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
    marginBottom: 20, // visual center balance
  },
  phaseCard: {
    marginHorizontal: 32,
    backgroundColor: RunlithColors.warmWhite,
    borderRadius: BorderRadius.xl,
    padding: 24,
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
    marginBottom: 24,
  },
  phaseTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    marginBottom: 8,
  },
  phaseDays: {
    fontSize: 14,
    color: RunlithColors.subtitleText,
    marginBottom: 16,
  },
  phaseFocus: {
    fontSize: 14,
    fontWeight: '500',
    color: RunlithColors.oliveText,
  },
  nextUpSection: {
    marginHorizontal: 32,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '500',
    color: RunlithColors.captionText,
    marginBottom: 12,
  },
  nextUpCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: RunlithColors.cream,
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
    borderRadius: BorderRadius.large,
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  nextUpText: {
    fontSize: 15,
    fontWeight: '600',
    color: RunlithColors.oliveText,
  },
});
