import Animated, {
  SharedValue,
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { StyleSheet, View } from 'react-native';

import type { BreathVisualProps } from './useBreathDriver';
import React from 'react';
import { useCalmPalette } from '@/features/CalmSpace/hooks/useCalmPalette';

const RINGS = [0, 1, 2];

function OrbRing({
  breath,
  index,
  diameter,
  color,
  reducedMotion,
}: {
  breath: SharedValue<number>;
  index: number;
  diameter: number;
  color: string;
  reducedMotion: boolean;
}) {
  const style = useAnimatedStyle(() => {
    const base = reducedMotion ? 1 : 0.7 + index * 0.08;
    const open = 1.12 + index * 0.18;
    return {
      transform: [{ scale: interpolate(breath.value, [0, 1], [base, open]) }],
      opacity: interpolate(breath.value, [0, 1], [0.1, 0.28 - index * 0.06]),
    };
  });
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.ring,
        style,
        {
          width: diameter,
          height: diameter,
          borderRadius: diameter / 2,
          borderColor: color,
        },
      ]}
    />
  );
}

export function BreathingOrb({
  breath,
  size,
  reducedMotion,
}: BreathVisualProps) {
  const palette = useCalmPalette();
  const minScale = reducedMotion ? 0.86 : 0.55;

  const coreStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(breath.value, [0, 1], [minScale, 1]) }],
    opacity: interpolate(breath.value, [0, 1], [0.85, 1]),
  }));

  const glowStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: interpolate(breath.value, [0, 1], [minScale * 1.1, 1.25]) },
    ],
    opacity: interpolate(breath.value, [0, 1], [0.1, 0.3]),
  }));

  const core = size * 0.62;

  return (
    <View
      style={{ width: size, height: size }}
      className="items-center justify-center"
    >
      {RINGS.map(index => (
        <OrbRing
          key={index}
          breath={breath}
          index={index}
          diameter={core}
          color={palette.primary}
          reducedMotion={reducedMotion}
        />
      ))}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.fill,
          glowStyle,
          {
            width: core,
            height: core,
            borderRadius: core / 2,
            backgroundColor: palette.primary,
          },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.fill,
          coreStyle,
          {
            width: core,
            height: core,
            borderRadius: core / 2,
            backgroundColor: palette.primary,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ring: { position: 'absolute', borderWidth: 1.5 },
  fill: { position: 'absolute' },
});
