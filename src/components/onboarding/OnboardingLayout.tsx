import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { SquishButton } from '@/components/SquishButton';
import { RunlithColors, BorderRadius } from '@/constants/theme';

interface OnboardingLayoutProps {
  children: React.ReactNode;
  onNext: () => void;
  nextLabel?: string;
  canGoNext?: boolean;
  
  showBack?: boolean;
  onBack?: () => void;
  
  showSkip?: boolean;
  onSkip?: () => void;

  showDots?: boolean;
  currentDot?: number; // 0 or 1 for welcome/meet
  totalDots?: number;
}

export function OnboardingLayout({
  children,
  onNext,
  nextLabel = "Next",
  canGoNext = true,
  showBack = true,
  onBack,
  showSkip = false,
  onSkip,
  showDots = false,
  currentDot = 0,
  totalDots = 2,
}: OnboardingLayoutProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleBack = () => {
    if (onBack) onBack();
    else router.back();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header Area */}
      <View style={styles.header}>
        {showBack ? (
          <Pressable onPress={handleBack} style={styles.backButton}>
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
              <Path d="M15 18L9 12L15 6" stroke={RunlithColors.oliveText} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </Pressable>
        ) : <View style={{ width: 44 }} />}

        {showDots ? (
          <View style={styles.dotsContainer}>
            {Array.from({ length: totalDots }).map((_, i) => (
              <View 
                key={i} 
                style={[
                  styles.dot, 
                  { backgroundColor: i === currentDot ? RunlithColors.darkGreen : '#D3E5C2' },
                  i === currentDot && { width: 16 }
                ]} 
              />
            ))}
          </View>
        ) : <View style={{ flex: 1 }} />}

        {showSkip ? (
          <Pressable onPress={onSkip} style={styles.skipButton}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        ) : <View style={{ width: 44 }} />}
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {children}
      </View>

      {/* Bottom Button */}
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 24) }]}>
        <Animated.View entering={FadeInDown.delay(300).duration(400)}>
          <SquishButton 
            style={[styles.nextButton, !canGoNext && styles.nextButtonDisabled]}
            onPress={() => {
              if (canGoNext) onNext();
            }}
          >
            <Text style={styles.nextButtonText}>{nextLabel}</Text>
          </SquishButton>
        </Animated.View>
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
    height: 56,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    height: 4,
    width: 4,
    borderRadius: 2,
  },
  skipButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
    color: RunlithColors.oliveText,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 16,
    backgroundColor: RunlithColors.cream,
  },
  nextButton: {
    backgroundColor: '#3F5036',
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#3F5036',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 4,
  },
  nextButtonDisabled: {
    backgroundColor: '#A8C38B',
    shadowOpacity: 0,
    elevation: 0,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
