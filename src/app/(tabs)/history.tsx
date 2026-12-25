import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/providers/AuthProvider';
import { RunlithColors } from '@/constants/theme';
import { Mascot } from '@/components/mascot';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

const GROQ_API_KEY = process.env.EXPO_PUBLIC_GROQ_API_KEY || 'REDACTED';

// Helper to group by date string
const groupWorkoutsByDate = (workouts: any[]) => {
  const groups: Record<string, any[]> = {};
  workouts.forEach(w => {
    const d = new Date(w.created_at);
    const dateKey = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    if (!groups[dateKey]) groups[dateKey] = [];
    groups[dateKey].push(w);
  });
  return Object.entries(groups).map(([date, items]) => ({ date, items }));
};

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  
  const [workouts, setWorkouts] = useState<any[]>([]);
  const [analyzingWorkoutId, setAnalyzingWorkoutId] = useState<string | null>(null);
  const [aiAnalysisCache, setAiAnalysisCache] = useState<Record<string, string>>({});
  
  useEffect(() => {
    if (!user) return;
    const fetchHistory = async () => {
      const { data } = await supabase
        .from('workouts')
        .select('*')
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .order('created_at', { ascending: false });
        
      if (data) {
        setWorkouts(data);
      }
    };
    fetchHistory();
  }, [user]);

  const handleAnalyze = async (workout: any) => {
    if (aiAnalysisCache[workout.id]) return;
    setAnalyzingWorkoutId(workout.id);
    
    try {
      const { data: profile } = await supabase.from('profiles').select('*').eq('id', user?.id).single();
      
      const systemPrompt = `You are a professional running coach. The user just completed a run. 
Profile: Weight ${profile?.weight || 'unknown'}kg, Goal ${profile?.goals || 'fitness'}.
Run Details: Title: ${workout.title}, Duration: ${workout.duration} mins, Calories: ${workout.calories || 0} kcal.

Write a 2-3 sentence analysis of this run, followed by 1 highly specific, actionable tip for their next run. Do NOT use markdown. Do NOT use any <think> tags.`;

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
            { role: 'user', content: "Analyze my run." }
          ],
          temperature: 0.6,
        })
      });

      const data = await response.json();
      if (data.choices && data.choices.length > 0) {
        let rawContent = data.choices[0].message.content;
        rawContent = rawContent.replace(/<think>[\s\S]*?(?:<\/think>|$)/gi, '').trim();
        if (!rawContent) {
          rawContent = "Great run! Make sure to recover well and stay hydrated.";
        }
        setAiAnalysisCache(prev => ({ ...prev, [workout.id]: rawContent }));
      } else {
        setAiAnalysisCache(prev => ({ ...prev, [workout.id]: "Keep up the good work! Try adjusting your pacing next time." }));
      }
    } catch (e) {
      console.error(e);
      setAiAnalysisCache(prev => ({ ...prev, [workout.id]: "Great run! Make sure to recover well." }));
    } finally {
      setAnalyzingWorkoutId(null);
    }
  };

  const groupedWorkouts = groupWorkoutsByDate(workouts);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>RUN HISTORY</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {groupedWorkouts.length === 0 ? (
          <View style={styles.emptyStateContainer}>
            <Mascot source={require('@/assets/highres_assets/mascot_idle.png')} size={160} />
            <Text style={styles.emptyStateTitle}>No History Yet</Text>
            <Text style={styles.emptyStateSub}>Complete a run to start analyzing your progress!</Text>
          </View>
        ) : (
          groupedWorkouts.map((group, groupIndex) => (
            <Animated.View entering={FadeInDown.delay(groupIndex * 100).duration(500)} key={group.date} style={styles.dateGroup}>
              <Text style={styles.dateHeader}>{group.date}</Text>
              
              {group.items.map((workout, index) => {
                const durationMins = workout.duration || 0;
                const calories = workout.calories || 0;
                const isFreeRun = workout.title.toLowerCase().includes('free run');
                
                return (
                  <View key={workout.id || index} style={styles.runCard}>
                    <View style={styles.runHeader}>
                      <Text style={styles.runTitle}>{workout.title || 'Custom Run'}</Text>
                      <View style={[styles.statusPill, isFreeRun && { backgroundColor: '#F0F3EB' }]}>
                        <Text style={[styles.statusText, isFreeRun && { color: RunlithColors.captionText }]}>
                          {isFreeRun ? 'Free Run' : 'Completed'}
                        </Text>
                      </View>
                    </View>
                    
                    <View style={styles.metricsRow}>
                      <View style={styles.metric}>
                        <Text style={styles.metricLabel}>Duration</Text>
                        <Text style={styles.metricValue}>{durationMins} <Text style={styles.metricUnit}>min</Text></Text>
                      </View>
                      <View style={styles.metric}>
                        <Text style={styles.metricLabel}>Calories</Text>
                        <Text style={styles.metricValue}>{calories} <Text style={styles.metricUnit}>kcal</Text></Text>
                      </View>
                      <View style={styles.metric}>
                        <Text style={styles.metricLabel}>Fat Lost</Text>
                        <Text style={styles.metricValue}>{(calories / 7.7).toFixed(1)} <Text style={styles.metricUnit}>g</Text></Text>
                      </View>
                    </View>

                    <View style={styles.divider} />
                    
                    <View style={styles.aiSection}>
                      <View style={styles.aiHeader}>
                        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                          <Path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill={RunlithColors.sageGreen} stroke={RunlithColors.sageGreen} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </Svg>
                        <Text style={styles.aiTitle}>AI Analysis</Text>
                      </View>
                      
                      {aiAnalysisCache[workout.id] ? (
                        <Animated.Text entering={FadeInUp} style={styles.aiResponseText}>
                          {aiAnalysisCache[workout.id]}
                        </Animated.Text>
                      ) : analyzingWorkoutId === workout.id ? (
                        <View style={styles.loadingContainer}>
                          <ActivityIndicator color={RunlithColors.darkGreen} />
                          <Text style={styles.loadingText}>Analyzing your run...</Text>
                        </View>
                      ) : (
                        <Pressable style={styles.analyzeButton} onPress={() => handleAnalyze(workout)}>
                          <Text style={styles.analyzeButtonText}>Analyze This Run</Text>
                        </Pressable>
                      )}
                    </View>
                  </View>
                );
              })}
            </Animated.View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: RunlithColors.cream,
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: RunlithColors.captionText,
    letterSpacing: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  emptyStateTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    marginTop: 24,
  },
  emptyStateSub: {
    fontSize: 15,
    color: RunlithColors.captionText,
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  dateGroup: {
    marginBottom: 32,
  },
  dateHeader: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1F291E',
    marginBottom: 16,
    marginLeft: 4,
  },
  runCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#2C3A24',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 4,
    marginBottom: 16,
  },
  runHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  runTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: RunlithColors.oliveText,
    flex: 1,
    marginRight: 16,
  },
  statusPill: {
    backgroundColor: '#E8F0DD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: RunlithColors.darkGreen,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 24,
    marginBottom: 24,
  },
  metric: {
    flex: 1,
  },
  metricLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: RunlithColors.captionText,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  metricValue: {
    fontSize: 28,
    fontWeight: '700',
    color: RunlithColors.oliveText,
  },
  metricUnit: {
    fontSize: 16,
    fontWeight: '500',
    color: RunlithColors.captionText,
  },
  divider: {
    height: 1,
    backgroundColor: '#E6EBE0',
    marginBottom: 24,
  },
  aiSection: {
    backgroundColor: '#FAFDF3',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6EBE0',
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  aiTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: RunlithColors.darkGreen,
  },
  analyzeButton: {
    backgroundColor: RunlithColors.lightGreen,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  analyzeButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: RunlithColors.darkGreen,
  },
  aiResponseText: {
    fontSize: 15,
    fontWeight: '400',
    color: RunlithColors.oliveText,
    lineHeight: 24,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  loadingText: {
    fontSize: 14,
    fontWeight: '500',
    color: RunlithColors.captionText,
  }
});
