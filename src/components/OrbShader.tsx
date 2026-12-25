import React from 'react';
import { ViewStyle, Dimensions } from 'react-native';
import { Canvas, Fill, Shader, Skia } from '@shopify/react-native-skia';
import { useDerivedValue, useFrameCallback, useSharedValue } from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const source = Skia.RuntimeEffect.Make(`
  uniform float time;
  uniform vec2 resolution;

  vec4 main(vec2 coord) {
    // Normalize coordinates (-1 to 1) with aspect ratio correction
    vec2 uv = (coord.xy - resolution.xy * 0.5) / resolution.y;
    
    // Base distance from center
    float radius = length(uv);
    
    // Add organic breathing distortion
    float angle = atan(uv.y, uv.x);
    // Slow down time heavily for subtle effect
    float t = time * 0.0003; 
    float distortion = sin(angle * 3.0 + t) * 0.04 + sin(angle * 5.0 - t * 0.8) * 0.03;
    radius += distortion;
    
    // Create a very soft glowing orb
    float intensity = smoothstep(0.45, 0.0, radius);
    
    // Colors
    vec3 bgColor = vec3(0.95, 0.965, 0.92); // Cream background approx (#F3F6EA)
    vec3 coreColor = vec3(0.90, 0.93, 0.85); // Core orb color approx (#E6EBE0)
    
    // Mix based on intensity
    vec3 finalColor = mix(bgColor, coreColor, intensity);
    
    return vec4(finalColor, 1.0);
  }
`);

interface OrbShaderProps {
  style?: ViewStyle;
  width?: number;
  height?: number;
}

export function OrbShader({ style, width = SCREEN_WIDTH, height = 400 }: OrbShaderProps) {
  const time = useSharedValue(0);

  useFrameCallback((frameInfo) => {
    if (frameInfo.timestamp) {
      time.value = frameInfo.timestamp;
    }
  });

  const uniforms = useDerivedValue(() => {
    return {
      time: time.value,
      resolution: [width, height],
    };
  }, [width, height]);

  if (!source) return null;

  return (
    <Canvas style={[style, { width, height }]}>
      <Fill>
        <Shader source={source} uniforms={uniforms} />
      </Fill>
    </Canvas>
  );
}
