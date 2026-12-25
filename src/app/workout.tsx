import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Pressable, Dimensions } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Rect, Circle } from 'react-native-svg';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { RunlithColors } from '@/constants/theme';
import { Mascot } from '@/components/mascot';
import { SquishButton } from '@/components/SquishButton';
import { supabase } from '@/lib/supabase';
import * as Location from 'expo-location';
import { Pedometer } from 'expo-sensors';

// Haversine formula to calculate distance in meters
const getDistanceFromLatLonInM = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371e3; // Radius of the earth in m
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  return R * c;
};

export default function WorkoutScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id, mode } = useLocalSearchParams();
  const isFreeRun = mode === 'free';
  const [isPaused, setIsPaused] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [lockHint, setLockHint] = useState('');

  const [workout, setWorkout] = useState<any>(null);
  const [segments, setSegments] = useState<any[]>([]);
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState(0);

  const [timeLeft, setTimeLeft] = useState(0);
  const [segmentTime, setSegmentTime] = useState(0);

  const [distanceMeters, setDistanceMeters] = useState(0);
  const [steps, setSteps] = useState(0);
  const [lastLocation, setLastLocation] = useState<Location.LocationObjectCoords | null>(null);
  
  // To track when workout started for pace
  const [workoutDurationSec, setWorkoutDurationSec] = useState(0);

  useEffect(() => {
    if (isFreeRun) {
      setWorkout({ title: 'Free Run' });
      setSegments([{ title: 'Running', duration: 999999, intensity: 'medium' }]);
      return;
    }
    if (!id) return;
    const fetchWorkout = async () => {
      const { data } = await supabase.from('workouts').select('*').eq('id', id).single();
      if (data) {
        setWorkout(data);
        let parsedSegments = [];
        try {
          if (data.description) {
            if (typeof data.description === 'string') {
              parsedSegments = JSON.parse(data.description);
            } else if (Array.isArray(data.description)) {
              parsedSegments = data.description;
            }
          }
        } catch(e) {
          console.error("Error parsing segments:", e);
        }
        
        if (parsedSegments.length === 0) {
          // Fallback if parsing failed or no segments exist
          parsedSegments = [{ 
            title: data.title || 'Workout', 
            duration: (data.duration || 20) * 60, 
            intensity: 'medium' 
          }];
        }
        
        if (parsedSegments.length > 0) {
          setSegments(parsedSegments);
          setTimeLeft(data.duration ? data.duration * 60 : parsedSegments[0].duration);
          setSegmentTime(parsedSegments[0].duration);
        }
      }
    };
    fetchWorkout();
  }, [id, isFreeRun]);

  useEffect(() => {
    let locationSub: Location.LocationSubscription | null = null;
    let pedometerSub: any = null;

    const startTracking = async () => {
      let { status: locStatus } = await Location.requestForegroundPermissionsAsync();
      if (locStatus === 'granted') {
        locationSub = await Location.watchPositionAsync(
          { accuracy: Location.Accuracy.High, distanceInterval: 5, timeInterval: 2000 },
          (loc) => {
            if (isPaused) return;
            setLastLocation((prev) => {
              if (prev) {
                const dist = getDistanceFromLatLonInM(prev.latitude, prev.longitude, loc.coords.latitude, loc.coords.longitude);
                setDistanceMeters((d) => d + dist);
              }
              return loc.coords;
            });
          }
        );
      }

      let { status: pedStatus } = await Pedometer.requestPermissionsAsync();
      if (pedStatus === 'granted') {
        pedometerSub = Pedometer.watchStepCount((result) => {
          if (!isPaused) {
            setSteps(result.steps);
          }
        });
      }
    };

    startTracking();

    return () => {
      if (locationSub) locationSub.remove();
      if (pedometerSub) pedometerSub.remove();
    };
  }, [isPaused]);

  useEffect(() => {
    if (isPaused || segments.length === 0) return;

    const timer = setInterval(() => {
      setWorkoutDurationSec((prev) => prev + 1);

      if (isFreeRun) {
        return; // Skip segment and timeLeft logic for free runs
      }

      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push(`/workout-complete?id=${id}&d=${distanceMeters}&s=${steps}`);
          return 0;
        }
        return prev - 1;
      });

      setSegmentTime((prev) => {
        if (prev <= 1) {
          // Move to next segment
          setCurrentSegmentIndex(idx => {
            const nextIdx = idx + 1;
            if (nextIdx < segments.length) {
              setSegmentTime(segments[nextIdx].duration);
              return nextIdx;
            }
            return idx; // End of segments
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, segments, id, router, isFreeRun, distanceMeters, steps]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const activeSegment = segments[currentSegmentIndex];
  const isHighIntensity = activeSegment?.intensity === 'high';
  const isMediumIntensity = activeSegment?.intensity === 'medium';
  
  const bgColor = isHighIntensity ? '#D2F0B4' : (isMediumIntensity ? '#E8F0DD' : '#FAFDF3');
  const mascotSource = (isHighIntensity || isMediumIntensity) 
    ? require('@/assets/highres_assets/mascot_running.png') 
    : require('@/assets/highres_assets/mascot_idle.png');

  // Format tracking metrics
  const distanceKm = (distanceMeters / 1000).toFixed(2);
  const calories = Math.floor((distanceMeters / 1000) * 60) + Math.floor(workoutDurationSec / 60 * 2);
  
  let pace = '--:--';
  let markerX = 140; // Center position (0 to 280, padded to 10-270)
  
  if (distanceMeters > 0 && workoutDurationSec > 0) {
    const paceSecondsPerKm = workoutDurationSec / (distanceMeters / 1000);
    pace = formatTime(Math.floor(paceSecondsPerKm));
    
    // Optimal pace is 6:00/km (360 seconds)
    // Slower pace = higher seconds. Faster pace = lower seconds.
    const diff = 360 - paceSecondsPerKm; // Positive means faster, Negative means slower.
    const clampedDiff = Math.max(-120, Math.min(120, diff));
    
    // Map -120..120 to X=20..260 (center 140)
    markerX = 140 + ((clampedDiff / 120) * 120);
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top, backgroundColor: bgColor }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconButton}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M15 18L9 12L15 6" stroke={RunlithColors.oliveText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </Svg>
        </Pressable>
        <Text style={styles.headerTitle}>{workout?.title?.toUpperCase() || (isFreeRun ? 'FREE RUN' : 'WORKOUT')}</Text>
        <View style={styles.iconButton} />
      </View>

      {/* Timer */}
      <View style={styles.timerContainer}>
        <Text style={styles.timerText}>{formatTime(isFreeRun ? workoutDurationSec : segmentTime)}</Text>
        <Text style={styles.timerSubtitle}>{activeSegment?.title || (isFreeRun ? 'Running' : 'Loading...')}</Text>
        <Animated.View entering={FadeInDown.delay(200).duration(600)} style={styles.mascotContainer} key={currentSegmentIndex}>
          <Mascot source={mascotSource} size={150} />
          
          <View style={styles.waveContainer}>
            <Text style={styles.waveLabel}>PACE TRACKER</Text>
            <Svg width={280} height={20} viewBox="0 0 280 20" fill="none">
              <Path d="M 10 10 L 270 10" stroke="#E6EBE0" strokeWidth="6" strokeLinecap="round" />
              <Path d="M 100 10 L 180 10" stroke="#D19C4C" strokeWidth="6" strokeLinecap="round" />
              <Circle cx={markerX} cy="10" r="8" fill="#D2F0B4" stroke={RunlithColors.oliveText} strokeWidth="3" />
            </Svg>
            <View style={styles.waveFooter}>
              <Text style={styles.waveFooterText}>Slower</Text>
              <Text style={[styles.waveFooterText, { color: RunlithColors.oliveText, fontWeight: '700' }]}>Optimal</Text>
              <Text style={styles.waveFooterText}>Faster</Text>
            </View>
          </View>

        </Animated.View>
      </View>

      <View style={styles.bottomSection}>
        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{distanceKm}</Text>
            <Text style={styles.statLabel}>Kilometers</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{pace}</Text>
            <Text style={styles.statLabel}>Pace (km)</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{steps}</Text>
            <Text style={styles.statLabel}>Steps</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Controls Row */}
        <View style={[styles.controlsRow, { paddingBottom: Math.max(insets.bottom, 24) }]}>
          <View style={[styles.sideControl, { backgroundColor: '#FDECC8', borderColor: '#FDECC8' }]}>
            <Text style={[styles.sideControlValue, { color: '#D19C4C' }]}>{calories}</Text>
            <Text style={[styles.sideControlLabel, { color: '#D19C4C' }]}>KCAL</Text>
          </View>

          <SquishButton 
            style={styles.pauseButton}
            onPress={() => setIsPaused(!isPaused)}
          >
            <Svg width={32} height={32} viewBox="0 0 24 24" fill={RunlithColors.warmWhite}>
              {isPaused ? (
                <Path d="M8 5V19L19 12L8 5Z" />
              ) : (
                <Path d="M6 19H10V5H6V19ZM14 5V19H18V5H14Z" />
              )}
            </Svg>
          </SquishButton>

          <SquishButton 
            style={[styles.sideControl, { backgroundColor: RunlithColors.oliveText, borderColor: RunlithColors.oliveText }]} 
            onPress={() => router.push(`/workout-complete?mode=${isFreeRun ? 'free' : 'plan'}&id=${id || ''}&d=${distanceMeters}&s=${steps}&t=${workoutDurationSec}`)}
          >
            <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
              <Rect x="5" y="5" width="14" height="14" rx="3" fill={RunlithColors.warmWhite} />
            </Svg>
            <Text style={{ fontSize: 9, color: RunlithColors.warmWhite, fontWeight: '800', marginTop: 4, letterSpacing: 0.5 }}>FINISH</Text>
          </SquishButton>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor removed because it is dynamic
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
  headerStep: {
    fontSize: 14,
    fontWeight: '600',
    color: RunlithColors.oliveText,
    width: 40,
    textAlign: 'center',
  },
  timerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerText: {
    fontSize: 72,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    lineHeight: 80,
    fontVariant: ['tabular-nums'],
    letterSpacing: -2,
  },
  timerSubtitle: {
    fontSize: 18,
    fontWeight: '500',
    color: RunlithColors.subtitleText,
  },
  mascotContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  mascotImage: {
    width: 220,
    height: 220,
  },
  bottomSection: {
    backgroundColor: RunlithColors.cream,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    paddingVertical: 32,
  },
  statBox: {
    alignItems: 'center',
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
  divider: {
    height: 1,
    backgroundColor: RunlithColors.divider,
    marginHorizontal: 32,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    paddingTop: 32,
  },
  controlButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: '#E6EBE0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sideControl: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: '#E6EBE0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sideControlValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F291E',
  },
  sideControlLabel: {
    fontSize: 10,
    color: RunlithColors.captionText,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  waveContainer: {
    marginTop: 20,
    alignItems: 'center',
    width: 280,
  },
  waveLabel: {
    fontSize: 11,
    color: RunlithColors.captionText,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 8,
  },
  waveFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 4,
    paddingHorizontal: 10,
  },
  waveFooterText: {
    fontSize: 10,
    color: '#A0A0A0',
  },
  pauseButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: RunlithColors.darkGreen,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: RunlithColors.darkGreen,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
  },
});
