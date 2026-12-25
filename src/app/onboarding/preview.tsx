import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Mascot } from '@/components/mascot';
import { OnboardingLayout } from '@/components/onboarding/OnboardingLayout';
import { useOnboarding } from '@/app/onboarding/_layout';
import { RunlithColors } from '@/constants/theme';

const GROQ_API_KEY = process.env.EXPO_PUBLIC_GROQ_API_KEY || 'REDACTED';

interface Phase {
  id: string;
  title: string;
  days: string;
  desc: string;
}

const DEFAULT_PHASES = [
  { id: '1', title: 'Phase 1 - Build', days: 'Days 1-7', desc: 'Build the habit' },
  { id: '2', title: 'Phase 2 - Progress', days: 'Days 8-14', desc: 'Build stamina' },
  { id: '3', title: 'Phase 3 - Strength', days: 'Days 15-21', desc: 'Improve endurance' },
  { id: '4', title: 'Phase 4 - Thrive', days: 'Days 22-28', desc: 'Unleash your best' },
];

export default function PlanPreviewScreen() {
  const router = useRouter();
  const { data } = useOnboarding();
  
  const [isGenerating, setIsGenerating] = useState(true);
  const [phases, setPhases] = useState<Phase[]>([]);

  useEffect(() => {
    const generatePlan = async () => {
      try {
        const systemPrompt = `You are an expert fitness coach creating a 28-day roadmap.
User Profile: 
Weight: ${data.weight || 'unknown'}kg, Height: ${data.height || 'unknown'}cm, Body Type: ${data.bodyType || 'unknown'}
Activities: ${data.activities?.join(', ') || 'none'}
Goal: ${data.goal || 'fitness'}

Create a 4-phase, 28-day plan tailored specifically to this body type and goal. 
Output ONLY valid JSON in this structure:
{
  "phases": [
    { "id": "1", "title": "Phase 1 - [Name]", "days": "Days 1-7", "desc": "[Short action-oriented description tailored to their body type]" },
    // 4 phases total
  ]
}`;

        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${GROQ_API_KEY}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model: 'qwen/qwen3.6-27b',
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: "Generate my personalized 28-day plan." }
            ],
            response_format: { type: "json_object" },
            temperature: 0.7,
          })
        });

        const json = await response.json();
        if (json.choices && json.choices.length > 0) {
          let rawString = json.choices[0].message.content;
          rawString = rawString.replace(/<think>[\s\S]*?(?:<\/think>|$)/gi, '').trim();
          const parsed = JSON.parse(rawString);
          if (parsed.phases && parsed.phases.length > 0) {
            setPhases(parsed.phases);
          } else {
            setPhases(DEFAULT_PHASES);
          }
        } else {
          setPhases(DEFAULT_PHASES);
        }
      } catch (e) {
        console.error('Failed to generate plan:', e);
        setPhases(DEFAULT_PHASES);
      } finally {
        setIsGenerating(false);
      }
    };

    generatePlan();
  }, []);

  return (
    <OnboardingLayout 
      onNext={() => router.push('/onboarding/why-28-days')}
      nextLabel="Looks Good!"
      canGoNext={!isGenerating}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
        
        {isGenerating ? (
          <Animated.View entering={FadeInDown.duration(500)} style={styles.loadingContainer}>
            <View style={styles.loadingMascotBg}>
              <Mascot source={require('@/assets/highres_assets/mascot_idle.png')} size={180} />
            </View>
            <Text style={styles.loadingTitle}>Generating a personalized plan for you...</Text>
            <ActivityIndicator size="large" color={RunlithColors.darkGreen} style={{ marginTop: 24 }} />
            <Text style={styles.loadingSub}>Analyzing BMI, goals, and activity profile.</Text>
          </Animated.View>
        ) : (
          <Animated.View entering={FadeInUp.duration(600)}>
            <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
              <Text style={styles.title}>Here's your personalized 28-Day Plan ✨</Text>
              <Text style={styles.subtitle}>We start easy and level up every week.</Text>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.phasesContainer}>
              <View style={styles.timelineLine} />
              
              {phases.map((phase) => (
                <View key={phase.id} style={styles.phaseRow}>
                  <View style={styles.mascotCircle}>
                    <Mascot source={require('@/assets/highres_assets/mascot_idle.png')} size={40} />
                  </View>
                  <View style={styles.phaseText}>
                    <Text style={styles.phaseTitle}>{phase.title}</Text>
                    <Text style={styles.phaseDesc}>{phase.days} • {phase.desc}</Text>
                  </View>
                </View>
              ))}
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.adjustLinkWrap}>
              <Pressable onPress={() => router.push('/onboarding/why-28-days')}>
                <Text style={styles.adjustLink}>I'll adjust later if needed</Text>
              </Pressable>
            </Animated.View>
          </Animated.View>
        )}

      </ScrollView>
    </OnboardingLayout>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80,
    paddingHorizontal: 24,
  },
  loadingMascotBg: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#E8F0DD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  loadingTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1F291E',
    textAlign: 'center',
    lineHeight: 32,
  },
  loadingSub: {
    fontSize: 16,
    color: RunlithColors.subtitleText,
    marginTop: 16,
    textAlign: 'center',
  },
  header: {
    marginTop: 20,
    marginBottom: 40,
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
  phasesContainer: {
    position: 'relative',
    marginLeft: 10,
  },
  timelineLine: {
    position: 'absolute',
    left: 24,
    top: 20,
    bottom: 40,
    width: 2,
    backgroundColor: '#E8F0DD',
    zIndex: 0,
  },
  phaseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    position: 'relative',
    zIndex: 1,
  },
  mascotCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E8F0DD',
    borderWidth: 4,
    borderColor: '#FCFCFA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  phaseText: {
    flex: 1,
  },
  phaseTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F291E',
    marginBottom: 4,
  },
  phaseDesc: {
    fontSize: 14,
    color: RunlithColors.subtitleText,
  },
  adjustLinkWrap: {
    alignItems: 'center',
    marginTop: 20,
  },
  adjustLink: {
    fontSize: 14,
    fontWeight: '600',
    color: '#506842',
    textDecorationLine: 'underline',
  },
});
