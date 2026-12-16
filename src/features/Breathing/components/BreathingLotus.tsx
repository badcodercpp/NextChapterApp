import Animated, {
  SharedValue,
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import type { BreathVisualProps } from './useBreathDriver';
import React from 'react';
import { useCalmPalette } from '@/features/CalmSpace/hooks/useCalmPalette';

const PETAL_COUNT = 8;
const PETALS = Array.from({ length: PETAL_COUNT }, (_, index) => index);

function Petal({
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
  // Petals fan out from an almost-closed bud to a fully open bloom.
  const openAngle = (index / PETAL_COUNT) * 360;
  const closedAngle = openAngle * 0.1 + (index % 2 === 0 ? -6 : 6);
  const petalHeight = size * 0.46;
  const petalWidth = size * 0.26;

  const style = useAnimatedStyle(() => {
    const angle = interpolate(
      breath.value,
      [0, 1],
      [reducedMotion ? openAngle * 0.8 : closedAngle, openAngle],
    );
    const lift = interpolate(
      breath.value,
      [0, 1],
      [reducedMotion ? 0.95 : 0.55, 1],
    );
    return {
      transform: [
        { translateY: petalHeight / 2 },
        { rotate: `${angle}deg` },
        { translateY: -petalHeight / 2 },
        { scaleY: lift },
      ],
      opacity: interpolate(breath.value, [0, 1], [0.55, 0.92]),
    };
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.petal,
        style,
        {
          width: petalWidth,
          height: petalHeight,
          // Anchor the petal base at the flower centre.
          top: size / 2 - petalHeight,
          left: size / 2 - petalWidth / 2,
        },
      ]}
    >
      <Svg width="100%" height="100%" viewBox="0 0 40 70">
        <Path
          d="M20 0 C34 16 40 34 36 50 C33 62 26 70 20 70 C14 70 7 62 4 50 C0 34 6 16 20 0 Z"
          fill={color}
          fillOpacity={0.55 + (index % 2) * 0.2}
        />
      </Svg>
    </Animated.View>
  );
}

export function BreathingLotus({
  breath,
  size,
  reducedMotion,
}: BreathVisualProps) {
  const palette = useCalmPalette();

  const centreStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(breath.value, [0, 1], [0.8, 1.1]) }],
  }));
  const haloStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(breath.value, [0, 1], [0.6, 1.15]) }],
    opacity: interpolate(breath.value, [0, 1], [0.08, 0.22]),
  }));

  const centre = size * 0.2;

  return (
    <View style={{ width: size, height: size }}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.halo,
          haloStyle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: palette.primary,
          },
        ]}
      />
      {PETALS.map(index => (
        <Petal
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
          styles.centre,
          centreStyle,
          {
            width: centre,
            height: centre,
            borderRadius: centre / 2,
            top: size / 2 - centre / 2,
            left: size / 2 - centre / 2,
            backgroundColor: palette.onPrimary,
            borderColor: palette.primary,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  petal: { position: 'absolute' },
  halo: { position: 'absolute' },
  centre: { position: 'absolute', borderWidth: 4, opacity: 0.9 },
});
