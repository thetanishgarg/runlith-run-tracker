import React from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable, Image, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Rect } from 'react-native-svg';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { RunlithColors, BorderRadius } from '@/constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function AchievementsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const achievements = [
    {
      id: '5k',
      title: 'First 5K',
      date: 'Aug 14, 2026',
      locked: false,
      image: require('@/assets/highres_assets/hero_badge_5k.png'),
    },
    {
      id: 'streak',
      title: '7 Day Streak',
      date: 'Aug 18, 2026',
      locked: false,
      image: require('@/assets/highres_assets/star_badge.png'),
    },
    {
      id: 'bird',
      title: 'Early Bird',
      date: 'Aug 12, 2026',
      locked: false,
      image: require('@/assets/highres_assets/star_badge.png'),
    },
    {
      id: '10k',
      title: '10K Run',
      date: '',
      locked: true,
    },
    {
      id: 'half',
      title: 'Half Marathon',
      date: '',
      locked: true,
    },
    {
      id: 'marathon',
      title: 'Marathon',
      date: '',
      locked: true,
    },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.iconButton}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M15 18L9 12L15 6" stroke={RunlithColors.oliveText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </Svg>
        </Pressable>
        <Text style={styles.headerTitle}>ACHIEVEMENTS</Text>
        <View style={styles.iconButton} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.content}>
          <Text style={styles.title}>You're a star 🌟</Text>
          <Text style={styles.subtitle}>Keep unlocking more badges.</Text>

          <View style={styles.grid}>
            {achievements.map((item, index) => (
              <Animated.View 
                key={item.id} 
                entering={FadeInDown.delay(150 + index * 50).duration(500)}
                style={styles.gridItemWrapper}
              >
                <View style={[styles.achievementCard, item.locked && styles.achievementCardLocked]}>
                  {item.locked ? (
                    <View style={styles.lockIcon}>
                      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                        <Rect x="5" y="11" width="14" height="10" rx="2" stroke={RunlithColors.captionText} strokeWidth="2"/>
                        <Path d="M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11" stroke={RunlithColors.captionText} strokeWidth="2" strokeLinecap="round"/>
                      </Svg>
                    </View>
                  ) : (
                    <Image source={item.image} style={styles.badgeImage} resizeMode="contain" />
                  )}
                </View>
                <Text style={[styles.itemTitle, item.locked && styles.itemTitleLocked]}>
                  {item.title}
                </Text>
                {!item.locked && (
                  <Text style={styles.itemDate}>{item.date}</Text>
                )}
              </Animated.View>
            ))}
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
    fontSize: 34,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: RunlithColors.subtitleText,
    marginTop: 8,
    marginBottom: 32,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 32,
  },
  gridItemWrapper: {
    width: (SCREEN_WIDTH - 48 - 16) / 2, // 2 columns, 16px gap
    alignItems: 'center',
  },
  achievementCard: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: RunlithColors.warmWhite,
    borderRadius: BorderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
    marginBottom: 12,
  },
  achievementCardLocked: {
    backgroundColor: RunlithColors.cream,
  },
  badgeImage: {
    width: '60%',
    height: '60%',
  },
  lockIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: RunlithColors.warmWhite,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: RunlithColors.oliveText,
    textAlign: 'center',
  },
  itemTitleLocked: {
    color: RunlithColors.captionText,
  },
  itemDate: {
    fontSize: 12,
    color: RunlithColors.subtitleText,
    marginTop: 4,
  },
});
