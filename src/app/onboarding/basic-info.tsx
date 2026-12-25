import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { OnboardingLayout } from '@/components/onboarding/OnboardingLayout';
import { useOnboarding } from '@/app/onboarding/_layout';
import { RunlithColors } from '@/constants/theme';
import Svg, { Path, Circle } from 'react-native-svg';

const MaleIcon = ({ color }: { color: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Circle cx="10" cy="14" r="5" stroke={color} strokeWidth="2" />
    <Path d="M19 5L13.5 10.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Path d="M14 5H19V10" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const FemaleIcon = ({ color }: { color: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="9" r="5" stroke={color} strokeWidth="2" />
    <Path d="M12 14V21" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <Path d="M9 18H15" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

const NeutralIcon = ({ color }: { color: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth="2" />
    <Path d="M4 20C4 16.6863 7.58172 14 12 14C16.4183 14 20 16.6863 20 20" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

export default function BasicInfoScreen() {
  const router = useRouter();
  const { data, updateData } = useOnboarding();

  const isComplete = data.name.trim() !== '' && data.gender !== '';

  return (
    <OnboardingLayout 
      onNext={() => router.push('/onboarding/physical-stats')}
      canGoNext={isComplete}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
          <Text style={styles.title}>Let's get to know you!</Text>
          <Text style={styles.subtitle}>This helps personalize your plan.</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.formGroup}>
          <Text style={styles.label}>What should we call you?</Text>
          <TextInput
            style={styles.input}
            value={data.name}
            onChangeText={(text) => updateData({ name: text })}
            placeholder="Arjun"
            placeholderTextColor="#A8C38B"
          />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(250).duration(500)} style={styles.formGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={data.email}
            onChangeText={(text) => updateData({ email: text })}
            placeholder="arjun@email.com"
            placeholderTextColor="#A8C38B"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.formGroup}>
          <Text style={styles.label}>Date of Birth</Text>
          <TextInput
            style={styles.input}
            value={data.dob}
            onChangeText={(text) => updateData({ dob: text })}
            placeholder="DD / MM / YYYY"
            placeholderTextColor="#A8C38B"
            keyboardType="numbers-and-punctuation"
          />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(350).duration(500)} style={styles.formGroup}>
          <Text style={styles.label}>Gender</Text>
          <View style={styles.genderRow}>
            {[
              { id: 'male', label: 'Male', icon: MaleIcon },
              { id: 'female', label: 'Female', icon: FemaleIcon },
              { id: 'prefer_not', label: 'Prefer not to say', icon: NeutralIcon },
            ].map((option) => {
              const Icon = option.icon;
              const isSelected = data.gender === option.id;
              return (
                <Pressable
                  key={option.id}
                  style={[styles.genderCard, isSelected && styles.genderCardSelected]}
                  onPress={() => updateData({ gender: option.id })}
                >
                  <Icon color={isSelected ? '#3F5036' : '#8AA273'} />
                  <Text style={[styles.genderLabel, isSelected && styles.genderLabelSelected]}>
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
  genderRow: {
    flexDirection: 'row',
    gap: 12,
  },
  genderCard: {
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
  genderCardSelected: {
    borderColor: '#7B9B64',
    backgroundColor: '#F5FAED',
  },
  genderLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#718B5B',
    textAlign: 'center',
  },
  genderLabelSelected: {
    color: '#3F5036',
    fontWeight: '600',
  },
});
