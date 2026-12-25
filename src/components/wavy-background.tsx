import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';

const AnimatedPath = Animated.createAnimatedComponent(Path);

type WavyBackgroundProps = {
  width?: number;
  height?: number;
  color?: string;
  amplitude?: number;
  frequency?: number;
  speed?: number;
  style?: object;
};

export function WavyBackground({
  width = 400,
  height = 120,
  color = '#E8F0D4',
  amplitude = 20,
  frequency = 1.5,
  speed = 4000,
  style,
}: WavyBackgroundProps) {
  const phase = useSharedValue(0);

  useEffect(() => {
    phase.value = withRepeat(
      withTiming(Math.PI * 2, {
        duration: speed,
        easing: Easing.linear,
      }),
      -1,
      false
    );
  }, [speed]);

  const animatedProps = useAnimatedProps(() => {
    const p = phase.value;
    const points = 50;
    const step = width / points;

    let d = `M 0 ${height}`;

    for (let i = 0; i <= points; i++) {
      const x = i * step;
      const normalizedX = (x / width) * Math.PI * 2 * frequency;
      const y = height / 2 + Math.sin(normalizedX + p) * amplitude;
      d += ` L ${x} ${y}`;
    }

    d += ` L ${width} ${height} Z`;

    return { d };
  });

  return (
    <View style={[{ width, height, overflow: 'hidden' }, style]}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <AnimatedPath animatedProps={animatedProps} fill={color} opacity={0.6} />
      </Svg>
    </View>
  );
}

/** A thin wavy line decoration (no fill) */
export function WavyLine({
  width = 400,
  height = 40,
  color = '#C4D4A0',
  amplitude = 10,
  frequency = 2,
  speed = 5000,
  strokeWidth = 2,
  style,
}: WavyBackgroundProps & { strokeWidth?: number }) {
  const phase = useSharedValue(0);

  useEffect(() => {
    phase.value = withRepeat(
      withTiming(Math.PI * 2, {
        duration: speed,
        easing: Easing.linear,
      }),
      -1,
      false
    );
  }, [speed]);

  const animatedProps = useAnimatedProps(() => {
    const p = phase.value;
    const points = 50;
    const step = width / points;

    let d = `M 0 ${height / 2 + Math.sin(p) * amplitude}`;

    for (let i = 1; i <= points; i++) {
      const x = i * step;
      const normalizedX = (x / width) * Math.PI * 2 * frequency;
      const y = height / 2 + Math.sin(normalizedX + p) * amplitude;
      d += ` L ${x} ${y}`;
    }

    return { d };
  });

  return (
    <View style={[{ width, height, overflow: 'hidden' }, style]}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <AnimatedPath
          animatedProps={animatedProps}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      </Svg>
    </View>
  );
}
