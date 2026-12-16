import type {
  BreathingAnimationStyle,
  BreathingPattern,
  BreathingSessionSnapshot,
} from '../types';
import { useBreathDriver, useBreathPreview } from './useBreathDriver';

import { BreathingLotus } from './BreathingLotus';
import { BreathingOrb } from './BreathingOrb';
import { BreathingRipple } from './BreathingRipple';
import React from 'react';
import type { SharedValue } from 'react-native-reanimated';
import { useReducedMotion } from '@/features/CalmSpace/hooks/useReducedMotion';

const VISUALS = {
  orb: BreathingOrb,
  lotus: BreathingLotus,
  ripple: BreathingRipple,
} as const;

interface BreathingVisualProps {
  style: BreathingAnimationStyle;
  breath: SharedValue<number>;
  size: number;
}

export function BreathingVisual({ style, breath, size }: BreathingVisualProps) {
  const reducedMotion = useReducedMotion();
  const Visual = VISUALS[style] ?? BreathingOrb;
  return <Visual breath={breath} size={size} reducedMotion={reducedMotion} />;
}

interface SessionBreathingVisualProps {
  style: BreathingAnimationStyle;
  snapshot: BreathingSessionSnapshot;
  size: number;
}

/** Visual driven by a live session. */
export function SessionBreathingVisual({
  style,
  snapshot,
  size,
}: SessionBreathingVisualProps) {
  const breath = useBreathDriver(snapshot);
  return <BreathingVisual style={style} breath={breath} size={size} />;
}

interface PreviewBreathingVisualProps {
  style: BreathingAnimationStyle;
  pattern: BreathingPattern;
  size: number;
  active?: boolean;
}

/** Visual looping a pattern on its own, for previews. */
export function PreviewBreathingVisual({
  style,
  pattern,
  size,
  active = true,
}: PreviewBreathingVisualProps) {
  const breath = useBreathPreview(pattern, active);
  return <BreathingVisual style={style} breath={breath} size={size} />;
}
