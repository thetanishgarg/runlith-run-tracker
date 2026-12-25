import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { AuthProvider } from '@/providers/AuthProvider';
import { PostHogProvider } from '@/providers/PostHogProvider';
import { RevenueCatProvider } from '@/providers/RevenueCatProvider';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <PostHogProvider>
          <AuthProvider>
            <RevenueCatProvider>
              <AnimatedSplashOverlay />
        <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="live-run"
          options={{
            animation: 'slide_from_bottom',
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name="post-run-summary"
          options={{
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="heart-rate-zones"
          options={{
            animation: 'slide_from_right',
            presentation: 'card',
          }}
        />
        <Stack.Screen
          name="premium-features"
          options={{
            animation: 'slide_from_bottom',
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="achievements"
          options={{
            animation: 'slide_from_right',
          }}
        />
        </Stack>
            </RevenueCatProvider>
          </AuthProvider>
        </PostHogProvider>
    </ThemeProvider>
  );
}
