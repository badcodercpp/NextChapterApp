import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import type { MeditationArtworkStyle } from '../types';
import { MeditationArtwork } from './MeditationArtwork';
import { useCalmPalette } from '@/features/CalmSpace/hooks/useCalmPalette';
import { useReducedMotion } from '@/features/CalmSpace/hooks/useReducedMotion';

interface PlayerArtworkProps {
  style: MeditationArtworkStyle;
  playing: boolean;
  size: number;
}

/**
 * Artwork that "breathes" very slowly while audio plays and settles when it
 * pauses. Respects the OS reduce-motion setting.
 */
export function PlayerArtwork({ style, playing, size }: PlayerArtworkProps) {
  const palette = useCalmPalette();
  const reducedMotion = useReducedMotion();
  const breath = useSharedValue(0);
  const ring = useSharedValue(0);

  useEffect(() => {
    if (playing && !reducedMotion) {
      breath.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 5000, easing: Easing.inOut(Easing.sin) }),
          withTiming(0, { duration: 5000, easing: Easing.inOut(Easing.sin) }),
        ),
        -1,
        false,
      );
      ring.value = withRepeat(
        withTiming(1, { duration: 6000, easing: Easing.out(Easing.quad) }),
        -1,
        false,
      );
    } else {
      cancelAnimation(breath);
      cancelAnimation(ring);
      breath.value = withTiming(0, { duration: 800 });
      ring.value = withTiming(0, { duration: 400 });
    }
  }, [playing, reducedMotion, breath, ring]);

  const artStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + breath.value * 0.03 }],
  }));
  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + ring.value * 0.28 }],
    opacity: (1 - ring.value) * 0.35,
  }));
  const ringStyleTwo = useAnimatedStyle(() => {
    const phase = (ring.value + 0.5) % 1;
    return {
      transform: [{ scale: 1 + phase * 0.28 }],
      opacity: (1 - phase) * 0.25,
    };
  });

  const radius = size * 0.22;

  return (
    <View
      style={{ width: size, height: size }}
      className="items-center justify-center"
    >
      <Animated.View
        pointerEvents="none"
        style={[
          styles.ring,
          ringStyle,
          {
            width: size,
            height: size,
            borderRadius: radius,
            borderColor: palette.primary,
          },
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          styles.ring,
          ringStyleTwo,
          {
            width: size,
            height: size,
            borderRadius: radius,
            borderColor: palette.primary,
          },
        ]}
      />
      <Animated.View
        style={[
          styles.art,
          artStyle,
          {
            width: size,
            height: size,
            borderRadius: radius,
            borderColor: `${palette.primary}55`,
          },
        ]}
      >
        <MeditationArtwork style={style} className="h-full w-full" />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  art: {
    overflow: 'hidden',
    borderWidth: 1,
  },
  ring: {
    position: 'absolute',
    borderWidth: 1.5,
  },
});
