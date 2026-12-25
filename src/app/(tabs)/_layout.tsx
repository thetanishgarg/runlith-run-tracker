import React from 'react';
import { Tabs } from 'expo-router';
import { StyleSheet, View, Text, Platform } from 'react-native';
import Svg, { Path, Rect, Circle } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RunlithColors } from '@/constants/theme';

function TabIcon({ name, focused }: { name: string; focused: boolean }) {
  const color = focused ? RunlithColors.darkGreen : RunlithColors.captionText;
  const size = 24;

  const renderIcon = () => {
    switch (name) {
      case 'home':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Path
              d="M12 3L4 9V21H9V14H15V21H20V9L12 3Z"
              fill={focused ? RunlithColors.lightGreen : 'none'}
              stroke={color}
              strokeWidth={1.8}
              strokeLinejoin="round"
            />
          </Svg>
        );
      case 'plan':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Path d="M6 4V20M18 4V20M10 12H14" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
            <Rect x="2" y="8" width="4" height="8" rx="1" fill={focused ? RunlithColors.lightGreen : 'none'} stroke={color} strokeWidth={1.8}/>
            <Rect x="18" y="8" width="4" height="8" rx="1" fill={focused ? RunlithColors.lightGreen : 'none'} stroke={color} strokeWidth={1.8}/>
          </Svg>
        );
      case 'progress':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Path d="M4 20H20" stroke={color} strokeWidth={2} strokeLinecap="round"/>
            <Rect x="6" y="12" width="4" height="8" rx="1" fill={focused ? RunlithColors.lightGreen : 'none'} stroke={color} strokeWidth={1.8}/>
            <Rect x="14" y="6" width="4" height="14" rx="1" fill={focused ? RunlithColors.lightGreen : 'none'} stroke={color} strokeWidth={1.8}/>
          </Svg>
        );
      case 'history':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke={color} strokeWidth={1.8}/>
            <Path d="M12 6V12L16 16" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"/>
          </Svg>
        );
      default:
        return null;
    }
  };

  return (
    <View style={[styles.iconWrapper, focused && styles.iconWrapperFocused]}>
      {renderIcon()}
    </View>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FCFCFA',
          borderTopWidth: 1,
          borderTopColor: '#E6EBE0',
          elevation: 0,
          height: 65 + insets.bottom,
          paddingBottom: insets.bottom,
          paddingTop: 8,
          shadowColor: 'transparent',
        },
        tabBarActiveTintColor: RunlithColors.darkGreen,
        tabBarInactiveTintColor: RunlithColors.captionText,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => <TabIcon name="home" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="plan"
        options={{
          title: 'Plan',
          tabBarIcon: ({ focused }) => <TabIcon name="plan" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: 'Progress',
          tabBarIcon: ({ focused }) => <TabIcon name="progress" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'History',
          tabBarIcon: ({ focused }) => <TabIcon name="history" focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 48,
    height: 32,
    borderRadius: 16,
  },
  iconWrapperFocused: {
    backgroundColor: '#E8F0DD',
  },
});
