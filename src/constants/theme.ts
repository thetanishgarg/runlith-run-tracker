/**
 * Runlith Design System
 * Brand colors, typography scale, and spacing tokens.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

/** Runlith brand-specific colors (not theme-dependent) */
export const RunlithColors = {
  // Core brand
  cream: '#FCFFF4',
  creamDark: '#F5F2EA',
  warmWhite: '#FAF9F5',
  cardBackground: '#FFFFFF',

  // Greens
  sageGreen: '#8B9A6B',
  accentGreen: '#B7DD59',
  lightGreen: '#E8F0D4',
  darkGreen: '#4A5A2E',
  mutedGreen: '#C4D4A0',
  oliveGreen: '#6B7A4A',

  // Text
  oliveText: '#2D2D2D',
  subtitleText: '#6B6B6B',
  captionText: '#999999',

  // Heart Rate Zones
  zone1: '#A8C5A0', // Warm Up - light sage
  zone2: '#8BB07A', // Fat Burn - medium green  
  zone3: '#D4A843', // Moderate - amber/gold
  zone4: '#D48243', // Hard - orange
  zone5: '#C45A5A', // Maximum - warm red

  // UI elements
  cardBorder: '#E8E8E0',
  divider: '#EDEDE5',
  shadow: 'rgba(0, 0, 0, 0.06)',
  overlay: 'rgba(0, 0, 0, 0.5)',

  // Stats
  positiveGreen: '#4CAF50',
  negativeRed: '#E57373',
  neutralGray: '#9E9E9E',

  // Premium
  premiumGold: '#C9A84C',
  premiumBackground: '#2D2D2D',
  premiumText: '#F5F2EA',
} as const;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

/** Typography scale for metric displays */
export const MetricFontSizes = {
  heroMetric: 56,     // 14.8 kcal/min on Live Run
  largeMetric: 48,    // 420 kcal, fat burn estimate
  mediumMetric: 36,   // 388, distance, etc.
  smallMetric: 28,    // secondary stats
  statValue: 22,      // card stat values
  statLabel: 13,      // stat labels
  caption: 11,        // tiny captions
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BorderRadius = {
  small: 8,
  medium: 12,
  large: 16,
  xl: 20,
  xxl: 28,
  round: 9999,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
