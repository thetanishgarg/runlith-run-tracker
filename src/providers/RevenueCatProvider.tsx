import React, { createContext, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import Purchases, { CustomerInfo, LOG_LEVEL } from 'react-native-purchases';
import { useAuth } from './AuthProvider';

const REVENUECAT_API_KEY_APPLE = 'test_SxBwLxTJFKznvsmNlloKRjZhlxc';
// If you have an Android key, set it here. For now we use the same or leave empty if only iOS.
const REVENUECAT_API_KEY_GOOGLE = 'test_SxBwLxTJFKznvsmNlloKRjZhlxc'; 

interface RevenueCatContextType {
  isPro: boolean;
  customerInfo: CustomerInfo | null;
  isLoading: boolean;
}

const RevenueCatContext = createContext<RevenueCatContextType>({
  isPro: false,
  customerInfo: null,
  isLoading: true,
});

export const useRevenueCat = () => useContext(RevenueCatContext);

export function RevenueCatProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [isPro, setIsPro] = useState(false);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize RevenueCat
    Purchases.setLogLevel(LOG_LEVEL.DEBUG);

    if (Platform.OS === 'ios') {
      Purchases.configure({ apiKey: REVENUECAT_API_KEY_APPLE });
    } else if (Platform.OS === 'android') {
      Purchases.configure({ apiKey: REVENUECAT_API_KEY_GOOGLE });
    }

    // Set up customer info listener
    const customerInfoUpdateListener = (info: CustomerInfo) => {
      setCustomerInfo(info);
      // Check if user has active "Slimo Unlimited" entitlement
      const hasPro = typeof info?.entitlements?.active['Slimo Unlimited'] !== 'undefined';
      setIsPro(hasPro);
      setIsLoading(false);
    };

    Purchases.addCustomerInfoUpdateListener(customerInfoUpdateListener);

    return () => {
      Purchases.removeCustomerInfoUpdateListener(customerInfoUpdateListener);
    };
  }, []);

  useEffect(() => {
    // Sync RevenueCat app user ID with Supabase user ID
    const syncUser = async () => {
      try {
        if (user) {
          const { customerInfo: info } = await Purchases.logIn(user.id);
          setCustomerInfo(info);
          setIsPro(typeof info?.entitlements?.active['Slimo Unlimited'] !== 'undefined');
        } else {
          // If no user is logged in, log out of RevenueCat so it uses an anonymous ID
          const info = await Purchases.logOut();
          setCustomerInfo(info);
          setIsPro(typeof info?.entitlements?.active['Slimo Unlimited'] !== 'undefined');
        }
      } catch (e) {
        console.error('RevenueCat auth sync failed:', e);
      } finally {
        setIsLoading(false);
      }
    };

    syncUser();
  }, [user]);

  return (
    <RevenueCatContext.Provider value={{ isPro, customerInfo, isLoading }}>
      {children}
    </RevenueCatContext.Provider>
  );
}
