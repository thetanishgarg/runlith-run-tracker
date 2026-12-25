import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { RunlithColors, MetricFontSizes } from '@/constants/theme';

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  rightElement?: React.ReactNode;
  style?: object;
};

export function SectionHeader({ title, subtitle, rightElement, style }: SectionHeaderProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {rightElement && <View style={styles.rightContainer}>{rightElement}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: RunlithColors.oliveText,
  },
  subtitle: {
    fontSize: MetricFontSizes.statLabel,
    color: RunlithColors.subtitleText,
    marginTop: 2,
    fontWeight: '500',
  },
  rightContainer: {
    marginLeft: 12,
  },
});
