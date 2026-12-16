import {
  Easing,
  SharedValue,
  cancelAnimation,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useEffect, useRef } from 'react';

import type { BreathingPattern, BreathingSessionSnapshot } from '../types';

export interface BreathVisualProps {
  /** 0 = fully exhaled, 1 = fully inhaled. */
  breath: SharedValue<number>;
  size: number;
  reducedMotion: boolean;
}

const ease = Easing.inOut(Easing.sin);

/**
 * Converts engine snapshots into one animated value. Phase transitions animate
 * over the *actual* remaining phase time so the visual stays synchronised even
 * after a pause/resume.
 */
export function useBreathDriver(snapshot: BreathingSessionSnapshot) {
  const breath = useSharedValue(0);
  const progressRef = useRef(snapshot.phaseProgress);
  progressRef.current = snapshot.phaseProgress;
  const durationRef = useRef(snapshot.phaseDurationSeconds);
  durationRef.current = snapshot.phaseDurationSeconds;

  const { status, phase } = snapshot;

  useEffect(() => {
    const remainingMs = Math.max(
      50,
      durationRef.current * (1 - progressRef.current) * 1000,
    );
    switch (status) {
      case 'inhale':
        breath.value = withTiming(1, { duration: remainingMs, easing: ease });
        break;
      case 'exhale':
        breath.value = withTiming(0, { duration: remainingMs, easing: ease });
        break;
      case 'hold':
        cancelAnimation(breath);
        breath.value = withTiming(1, { duration: 200 });
        break;
      case 'rest':
        cancelAnimation(breath);
        breath.value = withTiming(0, { duration: 200 });
        break;
      case 'paused':
        cancelAnimation(breath);
        break;
      case 'countdown':
      case 'idle':
        breath.value = withTiming(0.15, { duration: 600 });
        break;
      case 'completed':
      case 'cancelled':
        breath.value = withTiming(0.3, { duration: 1200, easing: ease });
        break;
    }
  }, [status, phase, breath]);

  return breath;
}

/** Autonomous looping preview of a pattern for the configuration screen. */
export function useBreathPreview(pattern: BreathingPattern, active = true) {
  const breath = useSharedValue(0);

  useEffect(() => {
    if (!active) {
      cancelAnimation(breath);
      breath.value = withTiming(0.2, { duration: 300 });
      return;
    }
    const inhale = withTiming(1, {
      duration: pattern.inhaleSeconds * 1000,
      easing: ease,
    });
    const exhale = withTiming(0, {
      duration: pattern.exhaleSeconds * 1000,
      easing: ease,
    });
    const hold =
      pattern.holdSeconds > 0
        ? withDelay(pattern.holdSeconds * 1000, withTiming(1, { duration: 1 }))
        : withTiming(1, { duration: 1 });
    const rest =
      pattern.restSeconds > 0
        ? withDelay(pattern.restSeconds * 1000, withTiming(0, { duration: 1 }))
        : withTiming(0, { duration: 1 });

    breath.value = 0;
    breath.value = withRepeat(
      withSequence(inhale, hold, exhale, rest),
      -1,
      false,
    );
    return () => cancelAnimation(breath);
  }, [
    active,
    breath,
    pattern.inhaleSeconds,
    pattern.holdSeconds,
    pattern.exhaleSeconds,
    pattern.restSeconds,
  ]);

  return breath;
}
