import React from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable, TextInput, KeyboardAvoidingView, Platform, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { RunlithColors, BorderRadius } from '@/constants/theme';

export default function AiCoachScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.iconButton}>
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
              <Path d="M15 18L9 12L15 6" stroke={RunlithColors.oliveText} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </Svg>
          </Pressable>
          <Text style={styles.headerTitle}>RUNLITH COACH</Text>
          <View style={styles.iconButton} />
        </View>

        <ScrollView 
          style={styles.scrollView} 
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Incoming Message */}
          <View style={styles.messageRow}>
            <Image 
              source={require('@/assets/highres_assets/app_logo.png')} 
              style={styles.avatar} 
            />
            <View style={styles.messageBubbleLeft}>
              <Text style={styles.messageTextLeft}>
                You're recovering well. A light 20-min jog will keep blood flowing without adding fatigue. Sound good?
              </Text>
            </View>
          </View>

          {/* Outgoing Message */}
          <View style={[styles.messageRow, styles.messageRowRight]}>
            <View style={styles.messageBubbleRight}>
              <Text style={styles.messageTextRight}>
                Yes, let's do it.
              </Text>
            </View>
          </View>

          {/* Typing Indicator */}
          <View style={styles.messageRow}>
            <Image 
              source={require('@/assets/highres_assets/app_logo.png')} 
              style={styles.avatar} 
            />
            <View style={styles.typingBubble}>
              <View style={styles.dot} />
              <View style={[styles.dot, styles.dotDelay1]} />
              <View style={[styles.dot, styles.dotDelay2]} />
            </View>
          </View>
        </ScrollView>

        {/* Input Area */}
        <View style={[styles.inputContainer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              placeholder="Type a message..."
              placeholderTextColor={RunlithColors.captionText}
            />
            <Pressable style={styles.micButton}>
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                <Path d="M12 2C10.34 2 9 3.34 9 5V11C9 12.66 10.34 14 12 14C13.66 14 15 12.66 15 11V5C15 3.34 13.66 2 12 2Z" fill={RunlithColors.warmWhite}/>
                <Path d="M19 10V11C19 14.87 15.87 18 12 18C8.13 18 5 14.87 5 11V10M12 18V22M8 22H16" stroke={RunlithColors.warmWhite} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </Svg>
            </Pressable>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: RunlithColors.cream,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: RunlithColors.divider,
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: RunlithColors.captionText,
    letterSpacing: 1,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 24,
    gap: 20,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
    maxWidth: '85%',
  },
  messageRowRight: {
    alignSelf: 'flex-end',
    justifyContent: 'flex-end',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: RunlithColors.warmWhite,
  },
  messageBubbleLeft: {
    backgroundColor: RunlithColors.warmWhite,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
  },
  messageBubbleRight: {
    backgroundColor: RunlithColors.sageGreen,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    borderBottomRightRadius: 4,
  },
  messageTextLeft: {
    fontSize: 15,
    color: RunlithColors.oliveText,
    lineHeight: 22,
  },
  messageTextRight: {
    fontSize: 15,
    color: RunlithColors.darkGreen,
    lineHeight: 22,
    fontWeight: '500',
  },
  typingBubble: {
    backgroundColor: RunlithColors.warmWhite,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 20,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: RunlithColors.captionText,
    opacity: 0.5,
  },
  dotDelay1: {
    opacity: 0.7,
  },
  dotDelay2: {
    opacity: 1,
  },
  inputContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: RunlithColors.cream,
    borderTopWidth: 1,
    borderColor: RunlithColors.divider,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: RunlithColors.warmWhite,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: RunlithColors.cardBorder,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: RunlithColors.oliveText,
    minHeight: 32,
    maxHeight: 100,
  },
  micButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: RunlithColors.darkGreen,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
});
