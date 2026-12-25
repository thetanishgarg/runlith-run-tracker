import React from 'react';
import { Pressable, PressableProps, ViewStyle } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring 
} from 'react-native-reanimated';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface SquishButtonProps extends PressableProps {
  style?: any;
  children: React.ReactNode;
  scaleTo?: number;
}

export function SquishButton({ onPress, children, style, scaleTo = 0.96, ...props }: SquishButtonProps) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPressIn={(e) => {
        scale.value = withSpring(scaleTo);
        props.onPressIn && props.onPressIn(e);
      }}
      onPressOut={(e) => {
        scale.value = withSpring(1);
        props.onPressOut && props.onPressOut(e);
      }}
      onPress={onPress}
      style={[style, animatedStyle]}
      {...props}
    >
      {children}
    </AnimatedPressable>
  );
}
