import Animated, {
  SharedValue,
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { StyleSheet, View } from 'react-native';

import type { BreathVisualProps } from './useBreathDriver';
import React from 'react';
import { useCalmPalette } from '@/features/CalmSpace/hooks/useCalmPalette';

const RIPPLES = [0, 1, 2, 3, 4];

function Ripple({
  breath,
  index,
  size,
  color,
  reducedMotion,
}: {
  breath: SharedValue<number>;
  index: number;
  size: number;
  color: string;
  reducedMotion: boolean;
}) {
  const total = RIPPLES.length;
  const style = useAnimatedStyle(() => {
    const closed = reducedMotion ? 0.7 : 0.18 + index * 0.05;
    const open = 0.35 + (index / (total - 1)) * 0.65;
    return {
      transform: [{ scale: interpolate(breath.value, [0, 1], [closed, open]) }],
      opacity: interpolate(
        breath.value,
        [0, 1],
        [0.06, 0.42 - (index / total) * 0.3],
      ),
    };
  });
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.ripple,
        style,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderColor: color,
          borderWidth: 2 - index * 0.25,
        },
      ]}
    />
  );
}

export function BreathingRipple({
  breath,
  size,
  reducedMotion,
}: BreathVisualProps) {
  const palette = useCalmPalette();

  const dropStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(breath.value, [0, 1], [0.7, 1]) }],
    opacity: interpolate(breath.value, [0, 1], [0.6, 1]),
  }));
  const surfaceStyle = useAnimatedStyle(() => ({
    opacity: interpolate(breath.value, [0, 1], [0.05, 0.14]),
  }));

  const drop = size * 0.16;

  return (
    <View
      style={{ width: size, height: size }}
      className="items-center justify-center"
    >
      <Animated.View
        pointerEvents="none"
        style={[
          styles.surface,
          surfaceStyle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: palette.primary,
          },
        ]}
      />
      {RIPPLES.map(index => (
        <Ripple
          key={index}
          breath={breath}
          index={index}
          size={size}
          color={palette.primary}
          reducedMotion={reducedMotion}
        />
      ))}
      <Animated.View
        pointerEvents="none"
        style={[
          dropStyle,
          {
            width: drop,
            height: drop,
            borderRadius: drop / 2,
            backgroundColor: palette.primary,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ripple: { position: 'absolute' },
  surface: { position: 'absolute' },
});
