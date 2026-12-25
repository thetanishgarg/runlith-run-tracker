import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { Mascot } from '@/components/mascot';
import { RunlithColors } from '@/constants/theme';

const GROQ_API_KEY = process.env.EXPO_PUBLIC_GROQ_API_KEY || 'REDACTED';

export default function GeneratingPlanScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [status, setStatus] = useState('Analyzing your profile...');

  useEffect(() => {
    if (!user) return;

    const generatePlan = async () => {
      try {
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single();
        
        setStatus('Consulting AI Coach...');
        
        let profileContext = 'I am a beginner runner wanting to lose weight.';
        if (profile) {
          const heightM = (profile.height || 170) / 100;
          const weightKg = profile.weight || 80;
          const bmi = (weightKg / (heightM * heightM)).toFixed(1);
          
          profileContext = `I am a ${profile.experience || 'beginner'} (Level: ${profile.level || 'beginner'}). My main goal is ${profile.goal || 'weight loss'}. My gender is ${profile.gender || 'unspecified'}. My weight is ${weightKg}kg and height is ${profile.height || 170}cm (BMI: ${bmi}). My body type is ${profile.body_type || 'average'}. I have ${profile.time_per_day || 20} mins to exercise per day. My favorite activities are: ${profile.activities?.join(', ') || 'walking/running'}. Limitations/Injuries: ${profile.limitations?.join(', ') || 'None'}.`;
        }

        let full28Days = [];
        
        try {
          const systemPrompt = `You are an expert running and fitness coach. Create a customized, progressive 28-day plan for the user.
Return ONLY valid JSON in this exact structure:
{
  "days": [
    {
      "title": "Day 1: Walk & Jog Intervals",
      "duration": 20,
      "segments": [ 
        { "title": "Warm up Walk", "duration": 300, "intensity": "low" },
        { "title": "Jog", "duration": 60, "intensity": "high" },
        { "title": "Brisk Walk", "duration": 120, "intensity": "medium" }
      ]
    }
  ]
}

Rules:
- MUST have EXACTLY 28 elements in the "days" array, representing Day 1 to Day 28.
- Segment durations (in seconds) MUST add up exactly to (duration * 60).
- Intensity MUST be ONLY "low", "medium", or "high".
- The plan MUST be deeply personalized. If BMI > 25 or they have joint limitations (like bad knees/back), STRICTLY limit "high" intensity (running) to very short durations (30-60s) or exclude it completely to prevent injury.
- Scale the daily 'duration' (in minutes) to be at or slightly below the user's available time.
- Include 1-2 active recovery days per week (e.g., "Active Recovery Walk" with low intensity).
- Create a realistic 4-week progression: Week 1 Foundation, Week 2 Build, Week 3 Peak, Week 4 Consolidate.`;

          const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${GROQ_API_KEY}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              model: 'llama-3.3-70b-versatile',
              messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: profileContext }
              ],
              response_format: { type: 'json_object' },
              temperature: 0.7,
            })
          });

          const data = await response.json();
          if (data.choices && data.choices.length > 0) {
            let rawString = data.choices[0].message.content;
            rawString = rawString.replace(/<think>[\s\S]*?(?:<\/think>|$)/gi, '').trim();
            const jsonMatch = rawString.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
              rawString = jsonMatch[0];
            }
            const aiJson = JSON.parse(rawString);
            full28Days = aiJson.days;
          }
        } catch (e) {
          console.error('AI Generation failed, falling back to default', e);
        }

        // Fallback or padding if AI didn't generate 28 days
        if (!full28Days || full28Days.length < 28) {
          const currentLength = full28Days ? full28Days.length : 0;
          for (let i = currentLength; i < 28; i++) {
            full28Days.push({
              title: `Day ${i + 1}: Base Building`,
              duration: 20,
              segments: [
                { title: 'Warm up', duration: 300, intensity: 'low' },
                { title: 'Walk', duration: 600, intensity: 'medium' },
                { title: 'Cool down', duration: 300, intensity: 'low' }
              ]
            });
          }
        }

        setStatus('Building your 28-day journey...');

        const finalWorkouts = [];
        const today = new Date();
        
        for (let i = 0; i < 28; i++) {
          const originalDay = full28Days[i];
          const scheduledDate = new Date(today);
          scheduledDate.setDate(today.getDate() + i);

          finalWorkouts.push({
            user_id: user.id,
            title: originalDay.title,
            description: JSON.stringify(originalDay.segments),
            duration: originalDay.duration,
            status: 'pending',
            scheduled_date: scheduledDate.toISOString(),
          });
        }

        setStatus('Saving to your profile...');
        
        const { error } = await supabase.from('workouts').insert(finalWorkouts);
        if (error) throw error;

        setStatus('Done!');
        setTimeout(() => {
          router.replace('/(tabs)');
        }, 1000);

      } catch (err) {
        console.error('Error generating plan', err);
        router.replace('/(tabs)');
      }
    };

    generatePlan();
  }, [user]);

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeIn.duration(800)} style={styles.content}>
        <Mascot source={require('@/assets/highres_assets/mascot_running.png')} size={200} />
        <Text style={styles.title}>Designing Your Plan</Text>
        <Text style={styles.subtitle}>{status}</Text>
        <ActivityIndicator color={RunlithColors.darkGreen} style={{ marginTop: 24 }} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: RunlithColors.cream,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: RunlithColors.oliveText,
    marginTop: 32,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: RunlithColors.subtitleText,
    fontWeight: '500',
  },
});