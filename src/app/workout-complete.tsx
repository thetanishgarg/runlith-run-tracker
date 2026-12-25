import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable, Image, Share } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Svg, Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Mascot } from '@/components/mascot';
import { SquishButton } from '@/components/SquishButton';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { RunlithColors, BorderRadius } from '@/constants/theme';

export default function WorkoutCompleteScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id, d, s, mode, t } = useLocalSearchParams<{ id: string, d?: string, s?: string, mode?: string, t?: string }>();
  const isFreeRun = mode === 'free';
  const { user } = useAuth();
  const [selectedFeeling, setSelectedFeeling] = useState<number | null>(null);
  
  const [profileName, setProfileName] = useState('Friend');
  const [workout, setWorkout] = useState<any>(null);

  const durationMin = Math.ceil(parseInt(t || '0') / 60);
  const distanceMeters = parseInt(d || '0');
  const calories = Math.floor((distanceMeters / 1000) * 60) + Math.floor(durationMin * 2);

  useEffect(() => {
    if (isFreeRun && user) {
      const insertFreeRun = async () => {
        const { data } = await supabase.from('workouts').insert({
          user_id: user.id,
          title: 'Free Run',
          duration: durationMin,
          distance_meters: distanceMeters,
          calories: calories,
          status: 'completed',
          description: 'Open-ended free run',
        }).select().single();
        if (data) setWorkout(data);
      };
      insertFreeRun();
    } else if (id && id !== '') {
      const updateWorkoutStatus = async () => {
        await supabase
          .from('workouts')
          .update({ 
            status: 'completed',
            duration: durationMin, // Overwrite with actual elapsed duration
            distance_meters: distanceMeters,
            calories: calories
          })
          .eq('id', id);
          
        const { data } = await supabase.from('workouts').select('*').eq('id', id).single();
        if (data) setWorkout(data);
      };
      updateWorkoutStatus();
    }
  }, [id, isFreeRun, user, t, durationMin, distanceMeters, calories]);

  useEffect(() => {
    if (!user) return;
    const fetchProfile = async () => {
      const { data } = await supabase.from('profiles').select('name').eq('id', user.id).single();
      if (data?.name) setProfileName(data.name);
    };
    fetchProfile();
  }, [user]);

  const durationMinCalc = isFreeRun && t ? (parseInt(t) / 60) : (workout?.duration || 20);
  const distanceKm = (distanceMeters / 1000).toFixed(2);
  const titleText = calories === 0 
    ? "Great effort showing up!"
    : (isFreeRun ? "Free Run Completed!" : "Great job, friend!");
  
  const subtitleText = calories === 0
    ? "Every minute counts. You'll crush it next time."
    : "You're one step closer to your goal weight.";

  const realSteps = s ? parseInt(s, 10) : 0;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.replace('/(tabs)')} style={styles.iconButton}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M15 18L9 12L15 6" stroke={RunlithColors.oliveText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </Svg>
        </Pressable>
        <Text style={styles.headerTitle}>WORKOUT COMPLETE</Text>
        <Pressable 
          style={styles.iconButton}
          onPress={async () => {
            try {
              await Share.share({
                message: `I just burned ${calories} kcal and ran ${distanceKm} km on Slimo! Let's get fit together!`,
              });
            } catch (error) {
              console.log(error);
            }
          }}
        >
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M4 12V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V12" stroke={RunlithColors.captionText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <Path d="M16 6L12 2L8 6" stroke={RunlithColors.captionText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <Path d="M12 2V15" stroke={RunlithColors.captionText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </Svg>
        </Pressable>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.content}>
          <Text style={styles.title}>{titleText}</Text>
          <Text style={styles.subtitle}>{subtitleText}</Text>

          <View style={styles.mascotContainer}>
            <Mascot source={require('@/assets/highres_assets/mascot_celebrating.png')} size={180} />
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.summaryCard}>
          <Text style={styles.sectionTitle}>Workout Summary</Text>
          
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{distanceKm}</Text>
              <Text style={styles.statLabel}>Dist (km)</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{calories}</Text>
              <Text style={styles.statLabel}>kcal</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{(calories / 7.7).toFixed(1)}</Text>
              <Text style={styles.statLabel}>Fat Burn (g)</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{realSteps.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Steps</Text>
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.feedbackSection}>
          <Text style={styles.feedbackLabel}>How did you feel?</Text>
          <View style={styles.emojiRow}>
            {[
              { id: 1, emoji: '😩' },
              { id: 2, emoji: '😐' },
              { id: 3, emoji: '🤩' },
            ].map((item) => (
              <Pressable 
                key={item.id} 
                style={[
                  styles.emojiButton, 
                  selectedFeeling === item.id && styles.emojiButtonActive
                ]}
                onPress={() => setSelectedFeeling(item.id)}
              >
                <Text style={styles.emojiText}>{item.emoji}</Text>
              </Pressable>
            ))}
          </View>
        </Animated.View>
        
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Footer / Button */}
      <Animated.View entering={FadeIn.delay(400).duration(500)} style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 24) }]}>
        <SquishButton 
          style={styles.saveButton}
          onPress={() => router.push(isFreeRun ? '/(tabs)' : '/journey')}
        >
          <Text style={styles.saveButtonText}>Save & Continue</Text>
        </SquishButton>
      </Animated.View>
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
    fontSize: 34,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: RunlithColors.subtitleText,
    marginTop: 12,
  },
  mascotContainer: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  mascotImage: {
    width: 200,
    height: 200,
  },
  summaryCard: {
    marginHorizontal: 24,
    backgroundColor: RunlithColors.warmWhite,
    borderRadius: BorderRadius.xl,
    padding: 24,
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: RunlithColors.captionText,
    letterSpacing: 1,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statBox: {
    alignItems: 'flex-start',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '600',
    color: RunlithColors.oliveText,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: RunlithColors.captionText,
  },
  feedbackSection: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  feedbackLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: RunlithColors.oliveText,
    marginBottom: 16,
  },
  emojiRow: {
    flexDirection: 'row',
    gap: 24,
  },
  emojiButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: RunlithColors.warmWhite,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
  },
  emojiButtonActive: {
    backgroundColor: RunlithColors.lightGreen + '30',
    borderColor: RunlithColors.sageGreen,
  },
  emojiText: {
    fontSize: 28,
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
  saveButton: {
    backgroundColor: RunlithColors.darkGreen,
    borderRadius: BorderRadius.round,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonText: {
    color: RunlithColors.warmWhite,
    fontSize: 17,
    fontWeight: '600',
  },
});
