import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import Purchases from 'react-native-purchases';
import { useAuth } from '@/providers/AuthProvider';
import { useRevenueCat } from '@/providers/RevenueCatProvider';
import { supabase } from '@/lib/supabase';
import { RunlithColors } from '@/constants/theme';
import { SquishButton } from '@/components/SquishButton';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useAuth();
  const { isPro, customerInfo } = useRevenueCat();

  const handleManageSubscription = async () => {
    try {
      if (isPro) {
        if (customerInfo?.managementURL) {
          // You can also use Linking.openURL(customerInfo.managementURL) if presentCustomerCenter fails
        }
        await (Purchases as any).presentCustomerCenter();
      } else {
        router.push('/onboarding/premium');
      }
    } catch (e: any) {
      console.error(e);
      if (e.message && e.message.includes('not available')) {
        Alert.alert(
          'Manage Subscription',
          'Please manage your subscription from your device settings or the app store.'
        );
      }
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace('/onboarding/welcome');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
            <Path d="M15 18L9 12L15 6" stroke={RunlithColors.oliveText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </Svg>
        </Pressable>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.profileSection}>
          <View style={styles.avatarWrap}>
            {user?.user_metadata?.avatar_url ? (
              <Image source={{ uri: user.user_metadata.avatar_url }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarInitial}>
                  {(user?.user_metadata?.full_name && typeof user.user_metadata.full_name === 'string') 
                    ? user.user_metadata.full_name.charAt(0).toUpperCase() 
                    : (user?.email && typeof user.email === 'string') 
                      ? user.email.charAt(0).toUpperCase() 
                      : 'S'}
                </Text>
              </View>
            )}
          </View>
          <Text style={styles.userName}>{user?.user_metadata?.full_name || 'Slimo Athlete'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'user@example.com'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Info</Text>
          <View style={styles.card}>
            <View style={styles.cardRow}>
              <Text style={styles.cardLabel}>Version</Text>
              <Text style={styles.cardValue}>1.0.0</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.cardRow}>
              <Text style={styles.cardLabel}>Build</Text>
              <Text style={styles.cardValue}>Expo 57</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Subscription</Text>
          <Pressable style={styles.menuItem} onPress={handleManageSubscription}>
            <View>
              <Text style={styles.menuTitle}>Manage Subscription</Text>
              <Text style={styles.menuSubtitle}>
                {isPro ? 'Slimo Unlimited is Active' : 'Upgrade to Premium'}
              </Text>
            </View>
            <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
              <Path d="M9 18L15 12L9 6" stroke={RunlithColors.captionText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </Svg>
          </Pressable>
        </View>

        <View style={styles.section}>
          <SquishButton style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>Log Out</Text>
          </SquishButton>
        </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 56,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F291E',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  profileSection: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 40,
  },
  avatarWrap: {
    marginBottom: 16,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  avatarPlaceholder: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#E8F0DD',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitial: {
    fontSize: 36,
    fontWeight: '800',
    color: '#7B9B64',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F291E',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 15,
    color: RunlithColors.subtitleText,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: RunlithColors.captionText,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 8,
  },
  card: {
    backgroundColor: '#FAFDF3',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E6EBE0',
    padding: 16,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  cardLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: '#506842',
  },
  cardValue: {
    fontSize: 15,
    color: RunlithColors.subtitleText,
  },
  divider: {
    height: 1,
    backgroundColor: '#E6EBE0',
    marginVertical: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FAFDF3',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E6EBE0',
    padding: 16,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F291E',
    marginBottom: 4,
  },
  menuSubtitle: {
    fontSize: 13,
    color: RunlithColors.subtitleText,
  },
  logoutButton: {
    backgroundColor: '#FCECEC',
    borderWidth: 1,
    borderColor: '#F5CACA',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  logoutText: {
    color: '#E04A4A',
    fontSize: 16,
    fontWeight: '700',
  },
});
