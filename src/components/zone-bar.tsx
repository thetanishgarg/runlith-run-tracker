import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { RunlithColors, BorderRadius, MetricFontSizes } from '@/constants/theme';

const ZONES = [
  { zone: 1, name: 'Warm Up', color: RunlithColors.zone1, bpmRange: '95 – 113 bpm' },
  { zone: 2, name: 'Fat Burn', color: RunlithColors.zone2, bpmRange: '114 – 132 bpm' },
  { zone: 3, name: 'Moderate', color: RunlithColors.zone3, bpmRange: '133 – 151 bpm' },
  { zone: 4, name: 'Hard', color: RunlithColors.zone4, bpmRange: '152 – 170 bpm' },
  { zone: 5, name: 'Maximum', color: RunlithColors.zone5, bpmRange: '171+ bpm' },
] as const;

type ZoneBarProps = {
  activeZone?: number;
  compact?: boolean;
  style?: object;
};

export function ZoneBar({ activeZone = 2, compact = false, style }: ZoneBarProps) {
  if (compact) {
    return (
      <View style={[styles.compactContainer, style]}>
        {ZONES.map(({ zone, color }) => (
          <View
            key={zone}
            style={[
              styles.compactSegment,
              {
                backgroundColor: color,
                opacity: zone === activeZone ? 1 : 0.3,
                flex: 1,
              },
            ]}
          />
        ))}
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      {[...ZONES].reverse().map(({ zone, name, color, bpmRange }) => (
        <View
          key={zone}
          style={[
            styles.zoneRow,
            zone === activeZone && styles.activeZoneRow,
          ]}
        >
          <View style={[styles.zoneDot, { backgroundColor: color }]} />
          <Text style={[styles.zoneName, zone === activeZone && styles.activeText]}>
            Zone {zone}
          </Text>
          <Text style={[styles.zoneLabel, zone === activeZone && styles.activeText]}>
            {name}
          </Text>
          <Text style={styles.bpmRange}>{bpmRange}</Text>
        </View>
      ))}
    </View>
  );
}

/** Zone indicator badge (e.g., "ZONE 2 / Fat Burn") */
export function ZoneBadge({
  zone = 2,
  style,
}: {
  zone?: number;
  style?: object;
}) {
  const zoneData = ZONES.find((z) => z.zone === zone) ?? ZONES[1];

  return (
    <View style={[styles.badge, { borderColor: zoneData.color }, style]}>
      <View style={[styles.badgeDot, { backgroundColor: zoneData.color }]} />
      <Text style={styles.badgeText}>
        ZONE {zone}
      </Text>
      <Text style={styles.badgeSeparator}>·</Text>
      <Text style={styles.badgeLabel}>{zoneData.name}</Text>
    </View>
  );
}

export { ZONES };

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  zoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: BorderRadius.medium,
    gap: 10,
  },
  activeZoneRow: {
    backgroundColor: RunlithColors.lightGreen,
  },
  zoneDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  zoneName: {
    fontSize: 14,
    fontWeight: '600',
    color: RunlithColors.oliveText,
    width: 55,
  },
  zoneLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: RunlithColors.subtitleText,
    flex: 1,
  },
  activeText: {
    color: RunlithColors.darkGreen,
    fontWeight: '700',
  },
  bpmRange: {
    fontSize: 13,
    color: RunlithColors.captionText,
    fontWeight: '500',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.round,
    borderWidth: 1.5,
    gap: 6,
    alignSelf: 'center',
  },
  badgeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    letterSpacing: 1,
  },
  badgeSeparator: {
    fontSize: 12,
    color: RunlithColors.captionText,
  },
  badgeLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: RunlithColors.subtitleText,
  },
  // Compact bar
  compactContainer: {
    flexDirection: 'row',
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    gap: 2,
  },
  compactSegment: {
    borderRadius: 3,
  },
});
