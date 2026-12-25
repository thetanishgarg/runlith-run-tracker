import React from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
  Text,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import Svg, { Path, Circle } from 'react-native-svg';

const DarkThemeColors = {
  background: '#1A1C1A',
  surface: '#242624',
  text: '#F5F5F5',
  textSecondary: '#A0A4A0',
  accentGreen: '#E2F0D9',
  accentGreenDark: '#C5DAB8',
  iconColor: '#C5DAB8',
};

const FEATURES = [
  {
    title: 'Fat Loss Score™',
    description: 'AI rates your run on how efficiently you burned fat.',
    icon: (
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5C2 5.41 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.41 22 8.5C22 12.27 18.6 15.36 13.45 20.03L12 21.35Z" stroke={DarkThemeColors.iconColor} strokeWidth={1.5} />
      </Svg>
    ),
  },
  {
    title: 'Calorie Efficiency™',
    description: 'Compare your efficiency with runners like you.',
    icon: (
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="9" stroke={DarkThemeColors.iconColor} strokeWidth={1.5} />
        <Circle cx="12" cy="12" r="3" stroke={DarkThemeColors.iconColor} strokeWidth={1.5} />
        <Path d="M12 3V5M12 19V21M3 12H5M19 12H21" stroke={DarkThemeColors.iconColor} strokeWidth={1.5} />
      </Svg>
    ),
  },
  {
    title: 'AI Prediction',
    description: 'Predict your future progress with confidence.',
    icon: (
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Path d="M3 17L9 11L13 15L21 7M21 7H16M21 7V12" stroke={DarkThemeColors.iconColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    ),
  },
  {
    title: 'Adaptive Plans',
    description: 'Plans that adapt based on your body state and lifestyle.',
    icon: (
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="4" stroke={DarkThemeColors.iconColor} strokeWidth={1.5} />
        <Path d="M12 2V4M12 20V22M4 12H2M22 12H20M4.929 4.929L6.343 6.343M17.657 17.657L19.071 19.071M4.929 19.071L6.343 17.657M17.657 4.929L19.071 6.343" stroke={DarkThemeColors.iconColor} strokeWidth={1.5} strokeLinecap="round" />
      </Svg>
    ),
  },
  {
    title: 'Recovery Advisor',
    description: 'Tells you when to push and when to rest.',
    icon: (
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Path d="M12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21C16.9706 21 21 16.9706 21 12C21 10.9904 20.8335 10.0197 20.5284 9.11211C19.7828 10.2872 18.4716 11.082 17 11.082C14.7909 11.082 13 9.29111 13 7.08201C13 5.61036 13.7948 4.29915 14.9699 3.55353C14.0623 3.24838 13.0916 3 12 3Z" stroke={DarkThemeColors.iconColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    ),
  },
];

export default function PremiumFeaturesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ width: 36 }} />
        <Text style={styles.headerTitle}>PREMIUM AI FEATURES</Text>
        <Pressable
          style={styles.closeButton}
          onPress={() => router.back()}
        >
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z" fill={DarkThemeColors.textSecondary} />
          </Svg>
        </Pressable>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.featuresList}>
          {FEATURES.map((feature, index) => (
            <Animated.View
              key={index}
              entering={FadeInDown.delay(100 + index * 100).duration(500)}
              style={styles.featureItem}
            >
              <View style={styles.iconContainer}>
                {feature.icon}
              </View>
              <View style={styles.featureTextContainer}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
            </Animated.View>
          ))}
        </View>

        <Animated.View entering={FadeInUp.delay(600).duration(500)} style={styles.footer}>
          <Pressable style={({ pressed }) => [styles.unlockBtn, pressed && styles.pressed]}>
            <Text style={styles.unlockBtnText}>Unlock All Features</Text>
          </Pressable>
          
          <Pressable style={({ pressed }) => [styles.trialBtn, pressed && styles.pressed]}>
            <Text style={styles.trialBtnText}>Start 7-Day Free Trial</Text>
          </Pressable>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DarkThemeColors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: DarkThemeColors.textSecondary,
    letterSpacing: 1.5,
  },
  closeButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
  },
  featuresList: {
    gap: 32,
    marginBottom: 60,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: DarkThemeColors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: DarkThemeColors.text,
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    fontWeight: '400',
    color: DarkThemeColors.textSecondary,
    lineHeight: 20,
  },
  footer: {
    gap: 16,
    marginTop: 20,
  },
  unlockBtn: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  unlockBtnText: {
    fontSize: 15,
    fontWeight: '500',
    color: DarkThemeColors.textSecondary,
  },
  trialBtn: {
    backgroundColor: DarkThemeColors.accentGreen,
    borderRadius: 30,
    paddingVertical: 18,
    alignItems: 'center',
  },
  trialBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
});
