import { useGlobalSearchParams, usePathname } from 'expo-router';
import { PostHogProvider as PHProvider, usePostHog } from 'posthog-react-native';
import { useEffect } from 'react';
import { Platform } from 'react-native';

const POSTHOG_API_KEY = 'REDACTED';
const POSTHOG_HOST = 'https://us.i.posthog.com';

// Automatically tracks screen views for Expo Router
function ScreenTracker() {
  const posthog = usePostHog();
  const pathname = usePathname();
  const params = useGlobalSearchParams();

  useEffect(() => {
    if (pathname && posthog) {
      // Create a clean screen name from the pathname
      let screenName = pathname;
      if (screenName === '') screenName = '/';
      
      // Track screen with any search params attached
      posthog.screen(screenName, params);
    }
  }, [pathname, params, posthog]);

  return null;
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  if (!POSTHOG_API_KEY) {
    // If no API key is provided, just render children without tracking
    console.warn('PostHog API Key not found. Analytics will be disabled.');
    return <>{children}</>;
  }

  return (
    <PHProvider
      apiKey={POSTHOG_API_KEY}
      options={{
        host: POSTHOG_HOST || 'https://us.i.posthog.com',
        // Optional: session replay (uncomment to enable)
        // enableSessionReplay: true,
        // sessionReplayConfig: {
        //   maskAllTextInputs: true,
        //   maskAllImages: true,
        // },
      }}
    >
      <ScreenTracker />
      {children}
    </PHProvider>
  );
}
