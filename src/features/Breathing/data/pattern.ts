import type { BreathingPattern } from '../types';

export const CUSTOM_PATTERN_LIMITS = {
  inhaleSeconds: { min: 2, max: 10 },
  exhaleSeconds: { min: 2, max: 12 },
  holdSeconds: { min: 0, max: 10 },
  restSeconds: { min: 0, max: 8 },
} as const;

/** Removes hold/rest phases when the user opts out of breath holding. */
export const applyHoldPreference = (
  pattern: BreathingPattern,
  includeHolds: boolean,
): BreathingPattern =>
  includeHolds ? pattern : { ...pattern, holdSeconds: 0, restSeconds: 0 };

export const patternHasHolds = (pattern: BreathingPattern) =>
  pattern.holdSeconds > 0 || pattern.restSeconds > 0;

export const cycleSeconds = (pattern: BreathingPattern) =>
  pattern.inhaleSeconds +
  pattern.holdSeconds +
  pattern.exhaleSeconds +
  pattern.restSeconds;

/** Compact "4 · 4 · 4 · 4" style label, skipping zero-length phases. */
export const formatPattern = (pattern: BreathingPattern) =>
  [
    pattern.inhaleSeconds,
    pattern.holdSeconds,
    pattern.exhaleSeconds,
    pattern.restSeconds,
  ]
    .filter((value, index) => index === 0 || index === 2 || value > 0)
    .join(' · ');
