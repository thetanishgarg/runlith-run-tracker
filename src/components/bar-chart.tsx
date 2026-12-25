import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Rect, Text as SvgText } from 'react-native-svg';
import { RunlithColors } from '@/constants/theme';

interface BarChartProps {
  data: { value: number; label?: string }[];
  width: number;
  height: number;
  barColor?: string;
}

export function BarChart({ data, width, height, barColor = RunlithColors.sageGreen }: BarChartProps) {
  const maxValue = Math.max(...data.map(d => d.value));
  const barWidth = width / data.length - 4; // 4px spacing

  return (
    <View style={{ width, height }}>
      <Svg width={width} height={height}>
        {data.map((item, index) => {
          const barHeight = (item.value / maxValue) * (height - 20); // 20px for labels
          const x = index * (width / data.length);
          const y = height - 20 - barHeight;

          return (
            <React.Fragment key={index}>
              <Rect
                x={x + 2}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={barColor}
                rx={2}
              />
              {item.label && (
                <SvgText
                  x={x + barWidth / 2 + 2}
                  y={height - 2}
                  fontSize={10}
                  fill={RunlithColors.captionText}
                  textAnchor="middle"
                  fontWeight="600"
                >
                  {item.label}
                </SvgText>
              )}
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
}
