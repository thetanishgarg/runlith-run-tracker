import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { OnboardingLayout } from '@/components/onboarding/OnboardingLayout';
import { RunlithColors } from '@/constants/theme';
import Svg, { Path, Circle } from 'react-native-svg';
import Purchases from 'react-native-purchases';

import { performGoogleLogin } from '@/lib/auth';
import { useOnboarding } from './_layout';
import { supabase } from '@/lib/supabase';
import { useRevenueCat } from '@/providers/RevenueCatProvider';

const FEATURES = [
  { 
    id: '1', 
    title: 'AI Coach', 
    desc: 'Personalized guidance just for you.',
    icon: (
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="8" r="4" stroke="#D19C4C" strokeWidth="2" />
        <Path d="M4 20C4 16.6863 7.58172 14 12 14C16.4183 14 20 16.6863 20 20" stroke="#D19C4C" strokeWidth="2" strokeLinecap="round" />
      </Svg>
    )
  },
  { 
    id: '2', 
    title: 'Adaptive Plans', 
    desc: 'Plans adjust as you improve.',
    icon: (
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#D19C4C" strokeWidth="2" />
        <Path d="M12 8V12L15 15" stroke="#D19C4C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    )
  },
  { 
    id: '3', 
    title: 'Advanced Insights', 
    desc: 'Track deeper, improve faster.',
    icon: (
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Path d="M18 20V10M12 20V4M6 20V14" stroke="#D19C4C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    )
  },
  { 
    id: '4', 
    title: 'Reminders & Nudges', 
    desc: 'Smart nudges to keep you on track.',
    icon: (
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Path d="M15 17H20L18.5951 15.5951C18.2141 15.2141 18 14.6973 18 14.1585V11C18 8.38757 16.3304 6.16509 14 5.34142V5C14 3.89543 13.1046 3 12 3C10.8954 3 10 3.89543 10 5V5.34142C7.66962 6.16509 6 8.38757 6 11V14.1585C6 14.6973 5.78595 15.2141 5.40493 15.5951L4 17H9M15 17V18C15 19.6569 13.6569 21 12 21C10.3431 21 9 19.6569 9 18V17M15 17H9" stroke="#D19C4C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    )
  },
];

export default function PremiumScreen() {
  const router = useRouter();
  const { data: onboardingData } = useOnboarding();
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [packages, setPackages] = useState<any[]>([]);

  // Fetch real RevenueCat prices if native module is available
  useEffect(() => {
    const fetchOfferings = async () => {
      try {
        const offerings = await Purchases.getOfferings();
        if (offerings.current !== null && offerings.current.availablePackages.length !== 0) {
          setPackages(offerings.current.availablePackages);
        }
      } catch (e) {
        // Will fail gracefully in Expo Go
        console.log('RevenueCat native module not available in Expo Go');
      }
    };
    fetchOfferings();
  }, []);

  const handleBypassToApp = async () => {
    try {
      const sessionData = await performGoogleLogin();
      
      if (sessionData?.session?.user) {
        const { error } = await supabase.from('profiles').upsert({
          id: sessionData.session.user.id,
          name: onboardingData.name,
          email: sessionData.session.user.email,
          gender: onboardingData.gender,
          height: onboardingData.height,
          weight: onboardingData.weight,
          goal: onboardingData.goal,
          level: onboardingData.level,
          experience: onboardingData.experience,
          body_type: onboardingData.bodyType,
          time_per_day: onboardingData.time,
          activities: onboardingData.activities,
          limitations: onboardingData.limitations,
          updated_at: new Date().toISOString(),
        });

        if (error) console.error('Error saving profile:', error);
        
        // Push to generating screen
        router.push('/onboarding/generating');
      }
    } catch (e) {
      console.log('Login failed', e);
    }
  };

  const handlePurchase = async () => {
    setIsPurchasing(true);
    try {
      // Find the annual package first, fallback to monthly, fallback to first package
      const packageToBuy = packages.find(p => p.packageType === 'ANNUAL') 
                        || packages.find(p => p.packageType === 'MONTHLY') 
                        || packages[0];
                        
      if (packageToBuy) {
        const { customerInfo } = await Purchases.purchasePackage(packageToBuy);
        if (typeof customerInfo.entitlements.active['Slimo Unlimited'] !== 'undefined') {
          await handleBypassToApp();
        }
      } else {
        // Fallback for Expo Go (No native module) -> Let them into the app directly
        await handleBypassToApp();
      }
    } catch (e: any) {
      if (!e.userCancelled) {
        // Let them through if it's an Expo Go native module error
        await handleBypassToApp();
      }
    } finally {
      setIsPurchasing(false);
    }
  };

  return (
    <OnboardingLayout 
      showBack={true}
      onNext={handlePurchase}
      nextLabel={isPurchasing ? "Processing..." : "Start 7-Day Free Trial"}
      canGoNext={!isPurchasing}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
        
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.header}>
          <View style={styles.premiumBadge}>
            <Text style={styles.premiumBadgeText}>PREMIUM</Text>
          </View>
          <Text style={styles.title}>Unlock your best results with Premium</Text>
          <Text style={styles.subtitle}>Everything you need to stay consistent and reach your goal.</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.featuresList}>
          {FEATURES.map((feature, index) => (
            <View key={feature.id} style={styles.featureRow}>
              <View style={styles.iconWrap}>
                {feature.icon}
              </View>
              <View style={styles.featureTextWrap}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDesc}>{feature.desc}</Text>
              </View>
            </View>
          ))}
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.priceWrap}>
          <Text style={styles.priceMonth}>
            {packages.find(p => p.packageType === 'MONTHLY')?.product.priceString || '₹499'}
            <Text style={styles.priceUnit}> / month</Text>
          </Text>
          <View style={styles.priceYearRow}>
            <Text style={styles.priceYear}>
              {packages.find(p => p.packageType === 'ANNUAL')?.product.priceString || '₹2,999'} / year
            </Text>
            <View style={styles.saveBadge}>
              <Text style={styles.saveBadgeText}>Save 50%</Text>
            </View>
          </View>
        </Animated.View>
        
        <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.disclaimerWrap}>
          <Text style={styles.disclaimerText}>Cancel anytime. No commitment.</Text>
        </Animated.View>
      </ScrollView>
    </OnboardingLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: 10,
    marginBottom: 32,
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  premiumBadge: {
    backgroundColor: '#FDECC8',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 16,
  },
  premiumBadgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#D19C4C',
    letterSpacing: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1F291E',
    marginBottom: 12,
    letterSpacing: -1,
    textAlign: 'center',
    lineHeight: 40,
  },
  subtitle: {
    fontSize: 16,
    color: RunlithColors.subtitleText,
    textAlign: 'center',
    lineHeight: 24,
  },
  featuresList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E6EBE0',
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FAF5EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  featureTextWrap: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F291E',
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 14,
    color: RunlithColors.subtitleText,
  },
  priceWrap: {
    backgroundColor: '#1F291E',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  priceMonth: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  priceUnit: {
    fontSize: 16,
    fontWeight: '600',
    color: '#A0A0A0',
  },
  priceYearRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceYear: {
    fontSize: 16,
    color: '#D0D0D0',
    marginRight: 12,
  },
  saveBadge: {
    backgroundColor: '#D19C4C',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  saveBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  disclaimerWrap: {
    alignItems: 'center',
  },
  disclaimerText: {
    fontSize: 13,
    color: RunlithColors.captionText,
  },
});
