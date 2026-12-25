import { Mascot } from '@/components/mascot';
import { SquishButton } from '@/components/SquishButton';
import { RunlithColors } from '@/constants/theme';
import { performGoogleLogin } from '@/lib/auth';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Dimensions, NativeScrollEvent, NativeSyntheticEvent, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const index = event.nativeEvent.contentOffset.x / slideSize;
    const roundIndex = Math.round(index);
    if (currentIndex !== roundIndex) {
      setCurrentIndex(roundIndex);
    }
  };

  const handleNext = () => {
    if (currentIndex === 0) {
      scrollRef.current?.scrollTo({ x: SCREEN_WIDTH, animated: true });
    } else {
      router.push('/onboarding/goal');
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 24) }]}>
      
      {/* Header with dots */}
      <View style={styles.topNav}>
        <View style={{ width: 44 }} />
        <View style={styles.dotsContainer}>
          {[0, 1].map((i) => (
            <View 
              key={i} 
              style={[
                styles.dot, 
                { backgroundColor: i === currentIndex ? RunlithColors.darkGreen : '#D3E5C2' },
                i === currentIndex && { width: 16 }
              ]} 
            />
          ))}
        </View>
        <View style={styles.skipButton} />
      </View>

      <ScrollView 
        ref={scrollRef}
        horizontal 
        pagingEnabled 
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        style={styles.scrollView}
      >
        {/* SLIDE 1 */}
        <View style={styles.slide}>
          <Animated.View entering={FadeIn.delay(100).duration(600)} style={styles.header}>
            <Pressable onLongPress={async () => {
              try {
                const sessionData = await performGoogleLogin();
                if (sessionData?.session?.user) {
                  router.push('/(tabs)');
                }
              } catch (e) {
                console.log('Dev Login failed', e);
              }
            }}>
              <Text style={styles.logo}>slimo.</Text>
            </Pressable>
            <Text style={styles.title}>Your 28-day transformation starts now.</Text>
            <Text style={styles.subtitle}>One day, one step at a time.</Text>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(200).duration(600)} style={styles.mascotWrap}>
            <View style={styles.mascotBg} />
            {/* Mascot welcoming the user */}
            <Mascot source={require('@/assets/highres_assets/mascot_celebrating.png')} size={280} />
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.loginWrap}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <Pressable onPress={async () => {
              try {
                await performGoogleLogin();
              } catch (e) {
                console.log('Login failed', e);
              }
            }}>
              <Text style={styles.loginLink}>Log In</Text>
            </Pressable>
          </Animated.View>
        </View>

        {/* SLIDE 2 */}
        <View style={styles.slide}>
          <Animated.View entering={FadeInDown.delay(100).duration(600)} style={styles.slide2Header}>
            <Text style={styles.slide2Title}>Hi! I'm Slimo 👋</Text>
            <Text style={styles.slide2Subtitle}>I'll be with you on your journey to become stronger and healthier.</Text>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(200).duration(600)} style={styles.mascotWrap2}>
            <View style={styles.mascotBg2} />
            <Mascot source={require('@/assets/highres_assets/mascot_idle.png')} size={280} />
          </Animated.View>

          <Animated.View entering={FadeIn.delay(400).duration(600)} style={styles.footerTextWrap}>
            <Text style={styles.footerText}>I celebrate wins, nudge you forward and never judge.</Text>
          </Animated.View>
        </View>
      </ScrollView>

      {/* Persistent Bottom Button */}
      <View style={styles.footer}>
        <SquishButton style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>{currentIndex === 0 ? "Start My Journey" : "Let's Go"}</Text>
        </SquishButton>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCFCFA',
  },
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    height: 44,
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  skipButton: {
    width: 44,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
    color: RunlithColors.captionText,
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    width: SCREEN_WIDTH,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  logo: {
    fontSize: 42,
    fontWeight: '800',
    color: '#3F5036',
    letterSpacing: -1.5,
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1F291E',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 16,
    color: RunlithColors.subtitleText,
    textAlign: 'center',
  },
  mascotWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    position: 'relative',
    flex: 1,
  },
  mascotBg: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#E8F0DD',
    bottom: 20,
  },
  loginWrap: {
    flexDirection: 'row',
    marginTop: 'auto',
    marginBottom: 20,
  },
  loginText: {
    fontSize: 14,
    color: RunlithColors.subtitleText,
  },
  loginLink: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3F5036',
    textDecorationLine: 'underline',
  },
  slide2Header: {
    marginTop: 60,
    marginBottom: 40,
  },
  slide2Title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1F291E',
    marginBottom: 16,
    letterSpacing: -1,
  },
  slide2Subtitle: {
    fontSize: 18,
    color: RunlithColors.subtitleText,
    lineHeight: 28,
  },
  mascotWrap2: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    position: 'relative',
    width: '100%',
  },
  mascotBg2: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#E8F0DD',
    bottom: 40,
  },
  footerTextWrap: {
    marginBottom: 20,
    paddingHorizontal: 16,
    backgroundColor: '#FAFDF3',
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6EBE0',
    width: '100%',
  },
  footerText: {
    fontSize: 15,
    color: RunlithColors.subtitleText,
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: '500',
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  nextButton: {
    backgroundColor: '#3F5036',
    paddingVertical: 18,
    borderRadius: 24,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
