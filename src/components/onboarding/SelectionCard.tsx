import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { SquishButton } from '@/components/SquishButton';
import { RunlithColors } from '@/constants/theme';

interface SelectionCardProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  selected: boolean;
  onPress: () => void;
}

export function SelectionCard({ title, subtitle, icon, selected, onPress }: SelectionCardProps) {
  return (
    <SquishButton 
      onPress={onPress}
      style={[
        styles.card,
        selected && styles.cardSelected
      ]}
    >
      {icon && (
        <View style={styles.iconWrap}>
          {icon}
        </View>
      )}
      <View style={styles.textWrap}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      
      {/* Checkmark circle */}
      <View style={[styles.checkCircle, selected && styles.checkCircleSelected]}>
        {selected && (
          <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
            <Path d="M5 12L10 17L19 8" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        )}
      </View>
    </SquishButton>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFDF3',
    borderWidth: 1,
    borderColor: '#E6EBE0',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
  },
  cardSelected: {
    borderColor: '#7B9B64',
    backgroundColor: '#F5FAED',
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#E8F0DD',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F291E',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '400',
    color: RunlithColors.subtitleText,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D3E5C2',
    backgroundColor: '#FAFDF3',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
  },
  checkCircleSelected: {
    backgroundColor: '#7B9B64',
    borderColor: '#7B9B64',
  },
});
