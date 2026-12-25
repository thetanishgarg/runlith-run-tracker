import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import Svg, { Path, Rect, Circle, Polygon, Polyline } from 'react-native-svg';
import { Mascot } from '@/components/mascot';
import { OnboardingLayout } from '@/components/onboarding/OnboardingLayout';
import { RunlithColors } from '@/constants/theme';

export default function YoureInScreen() {
  const router = useRouter();

  return (
    <OnboardingLayout 
      showBack={true}
      onNext={() => router.push('/onboarding/premium')}
      nextLabel="Let's Go!"
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.container}>
          <Animated.View entering={FadeInDown.delay(100).duration(600)} style={styles.header}>
            <Text style={styles.title}>You're in! 🎉</Text>
            <Text style={styles.subtitle}>Let's make these 28 days the best for you.</Text>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(200).duration(600)} style={styles.mascotWrap}>
            <View style={styles.mascotBg} />
            <Mascot source={require('@/assets/highres_assets/mascot_idle.png')} size={180} />
          </Animated.View>

          {/* First Card: Achievements */}
          <Animated.View entering={FadeInDown.delay(300).duration(600)} style={styles.card}>
            <Text style={styles.cardHeader}>In 28 days, you can achieve:</Text>
            <View style={styles.grid4}>
              <View style={styles.gridItem}>
                <Svg width={24} height={24} viewBox="0 0 24 24" fill={RunlithColors.sageGreen} style={styles.icon}>
                  <Rect x="4" y="6" width="16" height="14" rx="2" />
                  <Circle cx="12" cy="11" r="2" fill="#FAFDF3" />
                </Svg>
                <Text style={styles.statVal}>4–6 kg</Text>
                <Text style={styles.statLabel}>Healthy Weight Loss</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.gridItem}>
                <Svg width={24} height={24} viewBox="0 0 24 24" fill={RunlithColors.sageGreen} style={styles.icon}>
                  <Polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </Svg>
                <Text style={styles.statVal}>More Energy</Text>
                <Text style={styles.statLabel}>Feel active & refreshed daily</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.gridItem}>
                <Svg width={24} height={24} viewBox="0 0 24 24" fill={RunlithColors.sageGreen} style={styles.icon}>
                  <Path d="M12 2C12 2 5 8.5 5 14C5 17.866 8.13401 21 12 21C15.866 21 19 17.866 19 14C19 8.5 12 2 12 2Z" />
                </Svg>
                <Text style={styles.statVal}>Better Habits</Text>
                <Text style={styles.statLabel}>Built routines that last</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.gridItem}>
                <Svg width={24} height={24} viewBox="0 0 24 24" fill={RunlithColors.sageGreen} style={styles.icon}>
                  <Path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" />
                </Svg>
                <Text style={styles.statVal}>More You</Text>
                <Text style={styles.statLabel}>Improved mood & confidence</Text>
              </View>
            </View>
          </Animated.View>

          {/* Second Card: Social Proof */}
          <Animated.View entering={FadeInDown.delay(400).duration(600)} style={styles.card}>
            <Text style={styles.cardHeader}>You're not alone in this</Text>
            <View style={styles.grid3}>
              <View style={styles.gridItem}>
                <View style={styles.iconCircle}>
                  <Svg width={20} height={20} viewBox="0 0 24 24" fill={RunlithColors.sageGreen}>
                    <Path d="M16 11C17.66 11 18.99 9.66 18.99 8C18.99 6.34 17.66 5 16 5C14.34 5 13 6.34 13 8C13 9.66 14.34 11 16 11ZM8 11C9.66 11 10.99 9.66 10.99 8C10.99 6.34 9.66 5 8 5C6.34 5 5 6.34 5 8C5 9.66 6.34 11 8 11ZM8 13C5.67 13 1 14.17 1 16.5V19H15V16.5C15 14.17 10.33 13 8 13ZM16 13C15.71 13 15.38 13.02 15.03 13.05C16.19 13.89 17 15.02 17 16.5V19H23V16.5C23 14.17 18.33 13 16 13Z" />
                  </Svg>
                </View>
                <Text style={styles.statVal}>50,000+</Text>
                <Text style={styles.statLabel}>People on this journey</Text>
              </View>
              <View style={styles.gridItem}>
                <View style={styles.iconCircle}>
                  <Svg width={20} height={20} viewBox="0 0 24 24" fill={RunlithColors.sageGreen}>
                    <Path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" />
                  </Svg>
                </View>
                <Text style={styles.statVal}>4.8/5</Text>
                <Text style={styles.statLabel}>Average user rating</Text>
              </View>
              <View style={styles.gridItem}>
                <View style={styles.iconCircle}>
                  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={RunlithColors.sageGreen} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <Polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <Polyline points="17 6 23 6 23 12" />
                  </Svg>
                </View>
                <Text style={styles.statVal}>89%</Text>
                <Text style={styles.statLabel}>Users see results in 28 days</Text>
              </View>
            </View>
          </Animated.View>

          {/* Third Card: Day 1 */}
          <Animated.View entering={FadeIn.delay(500).duration(600)} style={styles.card}>
            <Text style={styles.cardTitle}>Your journey starts on</Text>
            <Text style={styles.cardHighlight}>Day 1</Text>
            <Text style={styles.cardDesc}>Get ready to become a better version of you.</Text>
          </Animated.View>
        </View>
      </ScrollView>
    </OnboardingLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1F291E',
    marginBottom: 8,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 15,
    color: RunlithColors.subtitleText,
    textAlign: 'center',
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  mascotWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    width: '100%',
    height: 180,
    marginBottom: 20,
  },
  mascotBg: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#E8F0DD',
    bottom: 10,
  },
  card: {
    backgroundColor: '#FAFDF3',
    borderWidth: 1,
    borderColor: '#E6EBE0',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    width: '100%',
    marginBottom: 16,
  },
  cardHeader: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F291E',
    marginBottom: 20,
  },
  grid4: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    width: '100%',
  },
  grid3: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    width: '100%',
  },
  gridItem: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  divider: {
    width: 1,
    height: 60,
    backgroundColor: '#E6EBE0',
    marginHorizontal: 4,
  },
  icon: {
    marginBottom: 10,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F0DD',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  statVal: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1F291E',
    marginBottom: 4,
    textAlign: 'center',
  },
  statLabel: {
    fontSize: 11,
    color: RunlithColors.subtitleText,
    textAlign: 'center',
    lineHeight: 14,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: RunlithColors.subtitleText,
    marginBottom: 4,
  },
  cardHighlight: {
    fontSize: 32,
    fontWeight: '800',
    color: '#3F5036',
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    color: RunlithColors.subtitleText,
    textAlign: 'center',
    lineHeight: 20,
  },
});
