import { Redirect } from 'expo-router';

export default function Index() {
  // Route directly to onboarding flow.
  // Later, add onboarding gate: if (hasCompletedOnboarding) return <Redirect href="/(tabs)" />;
  return <Redirect href="/onboarding/welcome" />;
}
