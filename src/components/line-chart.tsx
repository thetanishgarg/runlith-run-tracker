import React, { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Svg, { Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { RunlithColors, MetricFontSizes } from '@/constants/theme';

const AnimatedPath = Animated.createAnimatedComponent(Path);

type DataPoint = {
  value: number;
  label?: string;
};

type LineChartProps = {
  data: DataPoint[];
  width?: number;
  height?: number;
  lineColor?: string;
  fillColor?: string;
  showDots?: boolean;
  showLabels?: boolean;
  showFill?: boolean;
  style?: object;
};

function generateSmoothPath(
  data: DataPoint[],
  width: number,
  height: number,
  padding: number = 16
): string {
  if (data.length < 2) return '';

  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  const maxValue = Math.max(...data.map((d) => d.value));
  const minValue = Math.min(...data.map((d) => d.value));
  const range = maxValue - minValue || 1;

  const points = data.map((d, i) => ({
    x: padding + (i / (data.length - 1)) * chartWidth,
    y: padding + chartHeight - ((d.value - minValue) / range) * chartHeight,
  }));

  // Build smooth cubic bezier path
  let path = `M ${points[0].x} ${points[0].y}`;

  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const cpx = (curr.x + next.x) / 2;

    path += ` C ${cpx} ${curr.y}, ${cpx} ${next.y}, ${next.x} ${next.y}`;
  }

  return path;
}

function generateFillPath(
  data: DataPoint[],
  width: number,
  height: number,
  padding: number = 16
): string {
  const linePath = generateSmoothPath(data, width, height, padding);
  if (!linePath) return '';

  const chartWidth = width - padding * 2;
  const lastX = padding + chartWidth;

  return `${linePath} L ${lastX} ${height} L ${padding} ${height} Z`;
}

export function LineChart({
  data,
  width = 300,
  height = 150,
  lineColor = RunlithColors.sageGreen,
  fillColor = RunlithColors.lightGreen,
  showDots = false,
  showLabels = true,
  showFill = true,
  style,
}: LineChartProps) {
  const drawProgress = useSharedValue(0);

  useEffect(() => {
    drawProgress.value = withTiming(1, {
      duration: 1500,
      easing: Easing.out(Easing.cubic),
    });
  }, []);

  const linePath = generateSmoothPath(data, width, height);
  const fillPath = generateFillPath(data, width, height);

  // Calculate approximate path length for dash animation
  const pathLength = width * 2;

  const animatedLineProps = useAnimatedProps(() => ({
    strokeDashoffset: pathLength * (1 - drawProgress.value),
  }));

  const animatedFillProps = useAnimatedProps(() => ({
    opacity: drawProgress.value,
  }));

  return (
    <View style={[{ width, height: height + (showLabels ? 24 : 0) }, style]}>
      <Svg width={width} height={height}>
        <Defs>
          <SvgLinearGradient id="fillGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={fillColor} stopOpacity={0.5} />
            <Stop offset="1" stopColor={fillColor} stopOpacity={0.05} />
          </SvgLinearGradient>
        </Defs>

        {/* Fill area */}
        {showFill && fillPath && (
          <AnimatedPath
            d={fillPath}
            fill="url(#fillGrad)"
            animatedProps={animatedFillProps}
          />
        )}

        {/* Line */}
        {linePath && (
          <AnimatedPath
            d={linePath}
            fill="none"
            stroke={lineColor}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={pathLength}
            animatedProps={animatedLineProps}
          />
        )}
      </Svg>

      {/* Labels */}
      {showLabels && (
        <View style={styles.labelsContainer}>
          {data.map(
            (point, index) =>
              point.label && (
                <Text
                  key={index}
                  style={[
                    styles.label,
                    {
                      left: `${(index / (data.length - 1)) * 100}%`,
                    },
                  ]}
                >
                  {point.label}
                </Text>
              )
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  labelsContainer: {
    flexDirection: 'row',
    position: 'relative',
    height: 24,
    marginTop: 4,
  },
  label: {
    position: 'absolute',
    fontSize: MetricFontSizes.caption,
    color: RunlithColors.captionText,
    fontWeight: '500',
    transform: [{ translateX: -10 }],
  },
});
