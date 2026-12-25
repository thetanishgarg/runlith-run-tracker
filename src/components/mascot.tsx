import React, { useEffect } from 'react';
import { Image, ImageSourcePropType, ViewStyle } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  Easing 
} from 'react-native-reanimated';

interface MascotProps {
  source: ImageSourcePropType;
  size?: number;
  style?: ViewStyle;
  animate?: boolean;
}

export function Mascot({ source, size = 120, style, animate = true }: MascotProps) {
  const floatValue = useSharedValue(0);

  useEffect(() => {
    if (animate) {
      floatValue.value = withRepeat(
        withTiming(1, { duration: 2500, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
    }
  }, [animate]);

  const animatedStyle = useAnimatedStyle(() => {
    if (!animate) return {};
    return {
      transform: [{ translateY: floatValue.value * -8 }],
    };
  });

  return (
    <Animated.View style={[{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }, animatedStyle, style]}>
      <Image 
        source={source} 
        style={{ width: '100%', height: '100%' }}
        resizeMode="contain"
      />
    </Animated.View>
  );
}
