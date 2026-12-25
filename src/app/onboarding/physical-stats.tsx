import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { OnboardingLayout } from '@/components/onboarding/OnboardingLayout';
import { useOnboarding } from '@/app/onboarding/_layout';
import { RunlithColors } from '@/constants/theme';
import Svg, { Path, Circle } from 'react-native-svg';

const SlimIcon = ({ color }: { color: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="7" r="3" stroke={color} strokeWidth="2" />
    <Path d="M12 10V17" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Path d="M12 17L10 22" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Path d="M12 17L14 22" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Path d="M12 12L9 16" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Path d="M12 12L15 16" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

const AverageIcon = ({ color }: { color: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="7" r="3" stroke={color} strokeWidth="2" />
    <Path d="M12 10V17" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <Path d="M12 17L9 22" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Path d="M12 17L15 22" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Path d="M12 11L8 15" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Path d="M12 11L16 15" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

const OverweightIcon = ({ color }: { color: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="7" r="3" stroke={color} strokeWidth="2" />
    <Path d="M12 10V17" stroke={color} strokeWidth="5" strokeLinecap="round" />
    <Path d="M11 17L8 22" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    <Path d="M13 17L16 22" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    <Path d="M11 11L7 15" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    <Path d="M13 11L17 15" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
  </Svg>
);

export default function PhysicalStatsScreen() {
  const router = useRouter();
  const { data, updateData } = useOnboarding();

  const isComplete = data.height.trim() !== '' && data.weight.trim() !== '' && data.bodyType !== '';

  return (
    <OnboardingLayout 
      onNext={() => router.push('/onboarding/activity')}
      canGoNext={isComplete}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
          <Text style={styles.title}>Just a few quick things about you</Text>
          <Text style={styles.subtitle}>This helps personalize your plan.</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.formGroup}>
          <Text style={styles.label}>Height</Text>
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              value={data.height}
              onChangeText={(text) => updateData({ height: text })}
              placeholder="178"
              placeholderTextColor="#A8C38B"
              keyboardType="numeric"
            />
            <Text style={styles.unitText}>cm</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(250).duration(500)} style={styles.formGroup}>
          <Text style={styles.label}>Weight</Text>
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              value={data.weight}
              onChangeText={(text) => updateData({ weight: text })}
              placeholder="80"
              placeholderTextColor="#A8C38B"
              keyboardType="numeric"
            />
            <Text style={styles.unitText}>kg</Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.formGroup}>
          <Text style={styles.label}>Current Body Type</Text>
          <View style={styles.gridRow}>
            {[
              { id: 'slim', label: 'Slim', icon: SlimIcon },
              { id: 'average', label: 'Average', icon: AverageIcon },
              { id: 'overweight', label: 'Overweight', icon: OverweightIcon },
            ].map((option) => {
              const Icon = option.icon;
              const isSelected = data.bodyType === option.id;
              return (
                <Pressable
                  key={option.id}
                  style={[styles.gridCard, isSelected && styles.gridCardSelected]}
                  onPress={() => updateData({ bodyType: option.id })}
                >
                  <Icon color={isSelected ? '#3F5036' : '#8AA273'} />
                  <Text style={[styles.gridLabel, isSelected && styles.gridLabelSelected]}>
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Animated.View>
      </ScrollView>
    </OnboardingLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: 20,
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1F291E',
    marginBottom: 12,
    letterSpacing: -1,
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 16,
    color: RunlithColors.subtitleText,
    lineHeight: 24,
  },
  formGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#506842',
    marginBottom: 12,
  },
  inputWrap: {
    position: 'relative',
    justifyContent: 'center',
  },
  input: {
    backgroundColor: '#FAFDF3',
    borderWidth: 1,
    borderColor: '#E6EBE0',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 18,
    fontSize: 16,
    fontWeight: '500',
    color: '#1F291E',
  },
  unitText: {
    position: 'absolute',
    right: 20,
    fontSize: 16,
    fontWeight: '500',
    color: '#A8C38B',
  },
  gridRow: {
    flexDirection: 'row',
    gap: 12,
  },
  gridCard: {
    flex: 1,
    backgroundColor: '#FAFDF3',
    borderWidth: 1,
    borderColor: '#E6EBE0',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  gridCardSelected: {
    borderColor: '#7B9B64',
    backgroundColor: '#F5FAED',
  },
  gridLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#718B5B',
    textAlign: 'center',
  },
  gridLabelSelected: {
    color: '#3F5036',
    fontWeight: '600',
  },
});
