import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import React, { useEffect } from 'react';

import { CoachAvatar } from '@/features/AIChat/components/AIChatMessage';
import { View } from 'react-native';

function TypingDot({ delay }: { delay: number }) {
  const opacity = useSharedValue(0.3);
  const translateY = useSharedValue(0);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 300 }),
        withTiming(0.3, { duration: 300 }),
      ),
      -1,
    );

    translateY.value = withRepeat(
      withSequence(
        withTiming(-3, { duration: 300 }),
        withTiming(0, { duration: 300 }),
      ),
      -1,
    );
  }, [opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View
      style={[
        // eslint-disable-next-line react-native/no-inline-styles
        {
          width: 7,
          height: 7,
          borderRadius: 4,
          backgroundColor: '#8B5CF6',
          marginLeft: delay,
        },
        animatedStyle,
      ]}
    />
  );
}

export function AITypingIndicator() {
  return (
    <View className="mb-5 flex-row items-center">
      <CoachAvatar />

      <View className="flex-row items-center rounded-3xl rounded-bl-lg border border-border bg-surface px-4 py-4">
        <TypingDot delay={0} />
        <TypingDot delay={5} />
        <TypingDot delay={5} />
      </View>
    </View>
  );
}
