import React from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable, Image } from 'react-native';
import { useRouter as useExpoRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';

import { RunlithColors, BorderRadius } from '@/constants/theme';
import { Mascot } from '@/components/mascot';
import { SquishButton } from '@/components/SquishButton';

export default function DayPlanScreen() {
  const insets = useSafeAreaInsets();
  const router = useExpoRouter();
  const { user } = useAuth();
  const [workout, setWorkout] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchWorkout = async () => {
      let { data, error } = await supabase
        .from('workouts')
        .select('*')
        .eq('user_id', user.id)
        .eq('status', 'pending')
        .order('scheduled_date', { ascending: true }) // Order by scheduled_date if exists
        .order('created_at', { ascending: true })
        .limit(1)
        .single();
      
      if (data) {
        setWorkout(data);
      }
      setLoading(false);
    };
    fetchWorkout();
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
        
        {/* Fake slider / progress bar in header */}
        <View style={styles.headerProgress}>
          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>
        </View>

        <Pressable style={styles.iconButton}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="12" r="3" stroke={RunlithColors.captionText} strokeWidth="2"/>
            <Path d="M12 5V3M12 21V19M5 12H3M21 12H19M7.05025 7.05025L5.63604 5.63604M18.364 18.364L16.9497 16.9497M7.05025 16.9497L5.63604 18.364M18.364 5.63604L16.9497 7.05025" stroke={RunlithColors.captionText} strokeWidth="2" strokeLinecap="round"/>
          </Svg>
        </Pressable>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.content}>
          <Text style={styles.dayLabel}>Day 1 of 28</Text>
          <Text style={styles.title}>Let's begin with{'\n'}a win! 🏁</Text>
          <Text style={styles.subtitle}>We start easy and build{'\n'}from here.</Text>

          <View style={styles.mascotContainer}>
            <Mascot source={require('@/assets/highres_assets/mascot_running.png')} size={180} />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.planCard}>
          <Text style={styles.sectionTitle}>Today's Plan</Text>
          <Text style={styles.planTitle}>{loading ? 'Loading Plan...' : (workout?.title || 'All Caught Up!')}</Text>
          <Text style={styles.planSubtitle}>{workout?.duration || 0} min • Prepared just for you</Text>
          <View style={styles.workoutSteps}>
            {(() => {
              let segments = [];
              try {
                if (workout?.description) {
                  if (typeof workout.description === 'string') {
                    segments = JSON.parse(workout.description);
                  } else if (Array.isArray(workout.description)) {
                    segments = workout.description;
                  }
                }
              } catch (e) {
                // Not JSON, fallback
              }

              if (segments.length === 0) {
                return <Text style={{ color: RunlithColors.captionText }}>No intervals defined.</Text>;
              }

              return segments.map((seg: any, index: number) => {
                const isHigh = seg.intensity === 'high';
                const isMedium = seg.intensity === 'medium';
                
                const iconColor = isHigh ? RunlithColors.darkGreen : RunlithColors.oliveText;
                const bgColor = isHigh ? RunlithColors.lightGreen + '40' : (isMedium ? '#F0F5EB' : 'transparent');

                return (
                  <View key={index} style={styles.step}>
                    <View style={[styles.stepIconWrapper, { backgroundColor: bgColor }]}>
                      {isHigh ? (
                        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                          <Path d="M14 5C14 6.10457 13.1046 7 12 7C10.8954 7 10 6.10457 10 5C10 3.89543 10.8954 3 12 3C13.1046 3 14 3.89543 14 5Z" fill={iconColor}/>
                          <Path d="M12 8V14M12 14L9 21M12 14L15 21M8 10L12 8L16 10" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </Svg>
                      ) : (
                        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                          <Path d="M13 4C13 5.10457 12.1046 6 11 6C9.89543 6 9 5.10457 9 4C9 2.89543 9.89543 2 11 2C12.1046 2 13 2.89543 13 4Z" fill={iconColor}/>
                          <Path d="M11 7L8 14L10 15L12 11L14 16L19 14" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <Path d="M14 16V22" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </Svg>
                      )}
                    </View>
                    <Text style={styles.stepName}>{seg.title}</Text>
                    <Text style={styles.stepTime}>{Math.floor(seg.duration / 60)} min</Text>
                  </View>
                );
              });
            })()}
          </View>
        </Animated.View>
        
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 24) }]}>
        <SquishButton 
          onPress={() => {
            if (workout?.id) {
              router.push(`/workout?id=${workout.id}`);
            }
          }} 
          style={styles.startButton}
        >
          <Text style={styles.startButtonText}>{loading ? "Loading..." : (workout ? "Start Workout" : "No Pending Workouts")}</Text>
        </SquishButton>
      </View>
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
  headerProgress: {
    flex: 1,
    marginHorizontal: 16,
    alignItems: 'center',
  },
  progressTrack: {
    width: 100,
    height: 4,
    backgroundColor: RunlithColors.divider,
    borderRadius: 2,
  },
  progressFill: {
    width: '10%',
    height: '100%',
    backgroundColor: RunlithColors.sageGreen,
    borderRadius: 2,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  dayLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: RunlithColors.subtitleText,
    marginBottom: 8,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: RunlithColors.captionText,
    marginTop: 8,
    lineHeight: 22,
  },
  mascotContainer: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 16,
  },
  mascotImage: {
    width: 180,
    height: 180,
  },
  planCard: {
    marginHorizontal: 24,
    backgroundColor: RunlithColors.warmWhite,
    borderRadius: BorderRadius.xl,
    padding: 24,
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: RunlithColors.captionText,
    letterSpacing: 1,
    marginBottom: 12,
  },
  planTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    marginBottom: 4,
  },
  planSubtitle: {
    fontSize: 15,
    color: RunlithColors.subtitleText,
    marginBottom: 24,
  },
  workoutSteps: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  step: {
    alignItems: 'center',
    width: 60,
  },
  stepIconWrapper: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderRadius: 16,
  },
  stepName: {
    fontSize: 12,
    fontWeight: '500',
    color: RunlithColors.oliveText,
    textAlign: 'center',
    marginBottom: 2,
  },
  stepTime: {
    fontSize: 11,
    color: RunlithColors.captionText,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: RunlithColors.cream,
    paddingHorizontal: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderColor: RunlithColors.divider,
  },
  startButton: {
    backgroundColor: RunlithColors.darkGreen,
    borderRadius: BorderRadius.round,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  startButtonText: {
    color: RunlithColors.warmWhite,
    fontSize: 17,
    fontWeight: '600',
  },
});
