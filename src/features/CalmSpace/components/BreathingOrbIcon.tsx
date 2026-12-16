import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { useCalmPalette } from '../hooks/useCalmPalette';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface BreathingOrbIconProps {
  size?: number;
}

/** Tiny looping breathing orb used as the "Just Breathe" card icon. */
export function BreathingOrbIcon({ size = 40 }: BreathingOrbIconProps) {
  const palette = useCalmPalette();
  const reducedMotion = useReducedMotion();
  const breath = useSharedValue(0);

  useEffect(() => {
    if (reducedMotion) {
      breath.value = 0.5;
      return;
    }
    breath.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 4000, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
      false,
    );
  }, [breath, reducedMotion]);

  const coreStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 0.7 + breath.value * 0.3 }],
  }));
  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 0.8 + breath.value * 0.45 }],
    opacity: 0.35 - breath.value * 0.2,
  }));

  const core = size * 0.55;
  return (
    <View
      style={{ width: size, height: size }}
      className="items-center justify-center"
    >
      <Animated.View
        style={[
          styles.circle,
          ringStyle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: palette.primary,
          },
        ]}
      />
      <Animated.View
        style={[
          styles.circle,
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
  circle: { position: 'absolute' },
});
