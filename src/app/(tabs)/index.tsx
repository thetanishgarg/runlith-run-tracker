import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { useRouter, useFocusEffect } from 'expo-router';
import { useEffect, useState, useCallback } from 'react';
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';

import { Mascot } from '@/components/mascot';
import { SquishButton } from '@/components/SquishButton';
import { RunlithColors } from '@/constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Shared SVG Icons
const FireIcon = ({ color = "#A8C38B", size = 16 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2C12 2 8 6 8 12C8 16.4183 11.5817 20 16 20C20.4183 20 24 16.4183 24 12C24 6 20 2 20 2C20 2 21 6 18 8C15 10 12 2 12 2Z" fill={color}/>
    <Path d="M11 22C6.02944 22 2 17.9706 2 13C2 8.02944 6 4 6 4C6 4 5 8 8 10C5 12 8 20 11 22Z" fill={color} fillOpacity={0.7}/>
  </Svg>
);

const TrendIcon = ({ color = "#A8C38B", size = 14 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M23 6L13.5 15.5L8.5 10.5L1 18" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M17 6H23V12" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>
);

const RunIcon = ({ color = "#3F5036", size = 20 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M13.5 4.5C13.5 5.32843 12.8284 6 12 6C11.1716 6 10.5 5.32843 10.5 4.5C10.5 3.67157 11.1716 3 12 3C12.8284 3 13.5 3.67157 13.5 4.5Z" fill={color}/>
    <Path d="M14.5 9.5L13 11V16H11V11L9.5 9.5L8 11.5V15H6V10.5L9.5 6H13.5L17 10L15.5 11.5L14.5 9.5Z" fill={color}/>
    <Path d="M11 16H13V21H11V16Z" fill={color}/>
  </Svg>
);

const ShoeIcon = ({ color = "#8AA273", size = 20 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M12 12C12 12 10.5 10 8.5 10C6.5 10 5 11.5 5 13.5C5 15.5 6.5 17 8.5 17C10.5 17 12 15 12 15M12 12C12 12 13.5 14 15.5 14C17.5 14 19 12.5 19 10.5C19 8.5 17.5 7 15.5 7C13.5 7 12 9 12 9" stroke={color} strokeWidth="2" strokeLinecap="round"/>
  </Svg>
);

const HeartIcon = ({ color = "#8AA273", size = 20 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M4.31802 6.31802C2.56066 8.07538 2.56066 10.9246 4.31802 12.682L12.0001 20.364L19.682 12.682C21.4393 10.9246 21.4393 8.07538 19.682 6.31802C17.9246 4.56066 15.0754 4.56066 13.318 6.31802L12.0001 7.63604L10.682 6.31802C8.92462 4.56066 6.07538 4.56066 4.31802 6.31802Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M9 13H11L12.5 10L14.5 16L16 13H18" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>
);

const ArrowRightIcon = ({ color = "#2C3A24", size = 16 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M5 12H19" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <Path d="M12 5L19 12L12 19" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>
);

const ChevronRight = ({ color = "#2C3A24", size = 20 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18L15 12L9 6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>
);


export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useAuth();
  const [profileName, setProfileName] = useState('Friend');
  const [completedWorkouts, setCompletedWorkouts] = useState<any[]>([]);
  const [pendingWorkout, setPendingWorkout] = useState<any>(null);

  useFocusEffect(
    useCallback(() => {
      if (!user) return;
      const fetchData = async () => {
        // Fetch profile
        const { data: pData } = await supabase.from('profiles').select('name').eq('id', user.id).single();
        if (pData?.name) setProfileName(pData.name);
        
        // Fetch completed
        const { data: completed } = await supabase.from('workouts').select('*').eq('user_id', user.id).eq('status', 'completed');
        if (completed) setCompletedWorkouts(completed);

        // Fetch pending
        const { data: pending } = await supabase.from('workouts').select('*').eq('user_id', user.id).eq('status', 'pending').order('created_at', { ascending: true }).limit(1).single();
        if (pending) setPendingWorkout(pending);
      };
      fetchData();
    }, [user])
  );

  const totalDuration = completedWorkouts.reduce((acc, curr) => acc + (curr.duration || 0), 0);
  const totalCalories = completedWorkouts.reduce((acc, curr) => acc + (curr.calories || 0), 0);
  
  // Progress Ring Logic (314 is circumference)
  const goalWorkouts = 28;
  const planCompletedWorkouts = completedWorkouts.filter(w => w.title !== 'Free Run');
  const progressPercent = Math.min(planCompletedWorkouts.length / goalWorkouts, 1);
  const dashOffset = 314 - (314 * progressPercent);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>


      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 16 }}
        style={{ flex: 1, paddingHorizontal: 24 }}
      >
        {/* Header row */}
        <View style={styles.header}>
          <Text style={styles.logoText}>slimo.</Text>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Pressable onPress={() => router.push('/settings')} style={styles.iconButton}>
              <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                <Path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <Path d="M19.4 15A1.65 1.65 0 0 0 21 16.65V17.35A1.65 1.65 0 0 1 19.35 19H18.6A1.65 1.65 0 0 0 17 20.65V21.4A1.65 1.65 0 0 1 15.35 23H14.6A1.65 1.65 0 0 0 13 21.35V20.6A1.65 1.65 0 0 1 11.35 19H10.6A1.65 1.65 0 0 0 9 20.65V21.4A1.65 1.65 0 0 1 7.35 23H6.6A1.65 1.65 0 0 0 5 21.35V20.6A1.65 1.65 0 0 1 3.35 19H2.6A1.65 1.65 0 0 0 1 17.35V16.6A1.65 1.65 0 0 1 2.65 15H3.4A1.65 1.65 0 0 0 5 13.35V12.6A1.65 1.65 0 0 1 3.35 11H2.6A1.65 1.65 0 0 0 1 9.35V8.6A1.65 1.65 0 0 1 2.65 7H3.4A1.65 1.65 0 0 0 5 5.35V4.6A1.65 1.65 0 0 1 6.65 3H7.4A1.65 1.65 0 0 0 9 4.65V5.4A1.65 1.65 0 0 1 10.65 7H11.4A1.65 1.65 0 0 0 13 5.35V4.6A1.65 1.65 0 0 1 14.65 3H15.4A1.65 1.65 0 0 0 17 4.65V5.4A1.65 1.65 0 0 1 18.65 7H19.4A1.65 1.65 0 0 0 21 5.35V4.6A1.65 1.65 0 0 1 22.65 3H23.4" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </Svg>
            </Pressable>
            <View style={styles.iconButton}>
              <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                <Path d="M18 8A6 6 0 0 0 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <Path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" stroke="#7B9B64" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </Svg>
            </View>
          </View>
        </View>

        {/* Hero Area */}
        <Animated.View entering={FadeInDown.delay(150).duration(500)} style={styles.heroSection}>
          <View style={styles.greetingPillWrap}>
            <View style={styles.greetingIconPill}>
              <Text style={{ fontSize: 14 }}>👋</Text>
            </View>
            <Text style={styles.greetingText}>Good morning, {profileName}</Text>
          </View>

          <Text style={styles.heroTitle}>Your body</Text>
          <Text style={styles.heroTitleGradient}>is ready.</Text>
          <Text style={styles.heroSubtitle}>Let's burn some fat.</Text>
        </Animated.View>

        {/* Fat Burn Dark Card */}
        <Animated.View entering={FadeInDown.delay(250).duration(500)} style={styles.fatBurnCard}>
          <View style={styles.fatBurnLeft}>
            <View style={styles.fatBurnHeaderRow}>
              <View style={styles.fireIconWrap}>
                <FireIcon size={12} color="#D2F0B4"/>
              </View>
              <Text style={styles.fatBurnLabel}>FAT MELTED</Text>
            </View>
            
            <View style={styles.fatBurnValueRow}>
              <Text style={styles.fatBurnValue}>{(totalCalories / 7.7).toFixed(1)}</Text>
              <Text style={styles.fatBurnUnit}>g</Text>
            </View>

            <View style={styles.firePill}>
              <TrendIcon color="#D2F0B4" />
              <Text style={styles.firePillText}>{completedWorkouts.length > 0 ? "You're on fire!" : "Let's get started!"}</Text>
            </View>
          </View>

          {/* Right Circular Progress */}
          <View style={styles.fatBurnRight}>
            <View style={styles.circleBg}>
              <Svg width={110} height={110} viewBox="0 0 110 110" style={styles.progressRing}>
                <Circle cx="55" cy="55" r="50" stroke="#688053" strokeWidth="6" fill="none" />
                <Circle cx="55" cy="55" r="50" stroke="#D2F0B4" strokeWidth="6" fill="none" strokeDasharray="314" strokeDashoffset={dashOffset} strokeLinecap="round" />
              </Svg>
              <View style={styles.miniMascotWrap}>
                <Mascot source={require('@/assets/highres_assets/mascot_idle.png')} size={120} />
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Bottom Section */}
        <View style={styles.bottomStack}>
          {/* Recommendation Card */}
          <Animated.View entering={FadeInDown.delay(350).duration(500)}>
            <SquishButton 
              style={styles.recommendationCard}
              onPress={() => router.push('/day-plan')}
            >
              <Text style={styles.recCardLabel}>Today's Recommendation</Text>
              <View style={styles.recCardContent}>
                <View style={styles.recIconWrap}>
                  <RunIcon color="#506842" />
                </View>
                <View style={styles.recTextWrap}>
                  <Text style={styles.recTitle}>{pendingWorkout ? pendingWorkout.title : "Zone 2 Run"}</Text>
                  <Text style={styles.recSubtitle}>{pendingWorkout ? `${pendingWorkout.duration} min • Ready` : "37–42 min • Easy"}</Text>
                </View>
                <View style={styles.chevronWrap}>
                  <ChevronRight color="#1F291E" />
                </View>
              </View>
            </SquishButton>
          </Animated.View>

          {/* Stats Row */}
          <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.statsRow}>
            <View style={styles.statCard}>
              <View style={styles.statIconWrap}>
                <ShoeIcon color="#718B5B" />
              </View>
              <View>
                <View style={styles.statValueRow}>
                  <Text style={styles.statValue}>{completedWorkouts.length}</Text>
                  <Text style={styles.statUnit}></Text>
                </View>
                <Text style={styles.statLabel}>Total Workouts</Text>
              </View>
            </View>

            <View style={styles.statCard}>
              <View style={styles.statIconWrap}>
                <HeartIcon color="#718B5B" />
              </View>
              <View>
                <View style={styles.statValueRow}>
                  <Text style={styles.statValue}>{totalDuration}</Text>
                  <Text style={styles.statUnit}>min</Text>
                </View>
                <Text style={styles.statLabel}>Total Time</Text>
              </View>
            </View>
          </Animated.View>

          {/* Start Free Run Button */}
          <Animated.View entering={FadeInDown.delay(450).duration(500)}>
            <SquishButton 
              style={styles.startButton}
              onPress={() => router.push('/workout?mode=free')}
            >
              <Text style={styles.startButtonText}>Start Free Run</Text>
              <View style={styles.startArrowCircle}>
                <ArrowRightIcon color="#2C3A24" />
              </View>
            </SquishButton>
          </Animated.View>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCFCFA',
  },

  // ── Header ──
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 8,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 26,
    fontWeight: '800',
    color: '#3F5036',
    letterSpacing: -1,
  },
  settingsIcon: {
    padding: 4,
  },

  // ── Hero ──
  heroSection: {
    marginBottom: 40,
    marginTop: 8,
    position: 'relative',
    zIndex: 1,
  },
  greetingPillWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  greetingIconPill: {
    backgroundColor: '#E8F0DD',
    padding: 6,
    borderRadius: 12,
    marginRight: 10,
  },
  greetingText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#3F5036',
  },
  heroTitle: {
    fontSize: 48,
    fontWeight: '800',
    color: '#1F291E',
    lineHeight: 52,
    letterSpacing: -1.5,
  },
  heroTitleGradient: {
    fontSize: 48,
    fontWeight: '800',
    color: '#7B9B64', // Nice bright sage green for gradient effect
    lineHeight: 52,
    letterSpacing: -1.5,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: RunlithColors.subtitleText,
  },

  // ── Dark Fat Burn Card ──
  fatBurnCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#506842',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#2C3A24',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
    position: 'relative',
    zIndex: 1,
    overflow: 'hidden',
  },
  fatBurnLeft: {
    flex: 1,
  },
  fatBurnHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  fireIconWrap: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 4,
    borderRadius: 8,
    marginRight: 8,
  },
  fatBurnLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 1.5,
  },
  fatBurnValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    marginBottom: 16,
  },
  fatBurnValue: {
    fontSize: 52,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -2,
    lineHeight: 56,
  },
  fatBurnUnit: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
    opacity: 0.8,
  },
  firePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
    gap: 6,
  },
  firePillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D2F0B4',
  },
  fatBurnRight: {
    width: 110,
    height: 110,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleBg: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(0,0,0,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  progressRing: {
    position: 'absolute',
    transform: [{ rotate: '-90deg' }],
  },
  miniMascotWrap: {
    zIndex: 1,
  },

  // ── Bottom Section ──
  bottomStack: {
    marginTop: 16,
    gap: 12,
  },

  // Recommendation Card
  recommendationCard: {
    backgroundColor: '#FAFDF3',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E6EBE0',
  },
  recCardLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: RunlithColors.captionText,
    marginBottom: 16,
  },
  recCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E8F0DD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  recTextWrap: {
    flex: 1,
  },
  recTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F291E',
    marginBottom: 4,
  },
  recSubtitle: {
    fontSize: 13,
    fontWeight: '400',
    color: RunlithColors.subtitleText,
  },
  chevronWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6EBE0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Stats Row
  statsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FAFDF3',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E6EBE0',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E8F0DD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
    marginBottom: 2,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F291E',
  },
  statUnit: {
    fontSize: 11,
    fontWeight: '500',
    color: RunlithColors.captionText,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: RunlithColors.captionText,
  },

  // Start Button
  startButton: {
    backgroundColor: '#2C3A24',
    paddingVertical: 12,
    paddingLeft: 24,
    paddingRight: 12,
    borderRadius: 40,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#2C3A24',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 4,
    marginTop: 8,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
    flex: 1,
    textAlign: 'center',
  },
  startArrowCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#D2F0B4',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

