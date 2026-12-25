import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { RunlithColors, BorderRadius, MetricFontSizes } from '@/constants/theme';

type StatCardProps = {
  value: string;
  label: string;
  unit?: string;
  delta?: string;
  deltaPositive?: boolean;
  icon?: React.ReactNode;
  delay?: number;
  compact?: boolean;
  style?: object;
};

export function StatCard({
  value,
  label,
  unit,
  delta,
  deltaPositive,
  icon,
  delay = 0,
  compact = false,
  style,
}: StatCardProps) {
  return (
    <Animated.View
      entering={FadeInDown.delay(delay).duration(500).springify()}
      style={[compact ? styles.compactCard : styles.card, style]}
    >
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <View style={styles.valueRow}>
        <Text style={[styles.value, compact && styles.compactValue]}>{value}</Text>
        {unit && <Text style={styles.unit}>{unit}</Text>}
      </View>
      <Text style={styles.label}>{label}</Text>
      {delta && (
        <View style={styles.deltaContainer}>
          <Text
            style={[
              styles.delta,
              { color: deltaPositive ? RunlithColors.positiveGreen : RunlithColors.negativeRed },
            ]}
          >
            {deltaPositive ? '↑' : '↓'} {delta}
          </Text>
        </View>
      )}
    </Animated.View>
  );
}

/** A horizontal row of mini stats */
export function StatRow({
  stats,
  style,
}: {
  stats: Array<{ value: string; label: string; unit?: string }>;
  style?: object;
}) {
  return (
    <View style={[styles.row, style]}>
      {stats.map((stat, index) => (
        <View key={index} style={styles.rowItem}>
          <View style={styles.rowValueContainer}>
            <Text style={styles.rowValue}>{stat.value}</Text>
            {stat.unit && <Text style={styles.rowUnit}>{stat.unit}</Text>}
          </View>
          <Text style={styles.rowLabel}>{stat.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: RunlithColors.cardBackground,
    borderRadius: BorderRadius.large,
    padding: 16,
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
  },
  compactCard: {
    backgroundColor: RunlithColors.cardBackground,
    borderRadius: BorderRadius.medium,
    padding: 12,
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
    flex: 1,
  },
  iconContainer: {
    marginBottom: 8,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  value: {
    fontSize: MetricFontSizes.statValue,
    fontWeight: '700',
    color: RunlithColors.oliveText,
  },
  compactValue: {
    fontSize: 18,
  },
  unit: {
    fontSize: MetricFontSizes.statLabel,
    color: RunlithColors.subtitleText,
    fontWeight: '500',
  },
  label: {
    fontSize: MetricFontSizes.statLabel,
    color: RunlithColors.subtitleText,
    marginTop: 4,
    fontWeight: '500',
  },
  deltaContainer: {
    marginTop: 6,
  },
  delta: {
    fontSize: 12,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
  },
  rowItem: {
    alignItems: 'center',
  },
  rowValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
  },
  rowValue: {
    fontSize: MetricFontSizes.smallMetric,
    fontWeight: '700',
    color: RunlithColors.oliveText,
  },
  rowUnit: {
    fontSize: MetricFontSizes.caption,
    color: RunlithColors.subtitleText,
    fontWeight: '500',
  },
  rowLabel: {
    fontSize: MetricFontSizes.caption,
    color: RunlithColors.captionText,
    marginTop: 4,
    textTransform: 'uppercase',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
