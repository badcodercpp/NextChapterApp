import type { CalmSessionRecordBase } from '@/features/CalmSpace/types';

export interface BreathingPattern {
  inhaleSeconds: number;
  holdSeconds: number;
  exhaleSeconds: number;
  restSeconds: number;
}

export type BreathingExerciseId =
  | 'gentle'
  | 'extendedExhale'
  | 'box'
  | 'fourSevenEight'
  | 'balanced'
  | 'custom';

export type BreathingExerciseLevel = 'beginner' | 'intermediate' | 'advanced';

export interface BreathingExercise {
  id: BreathingExerciseId;
  pattern: BreathingPattern;
  level: BreathingExerciseLevel;
  recommendedMinutes: number;
  /** Whether hold/rest phases are optional and can be toggled off. */
  holdsOptional: boolean;
  isCustom?: boolean;
}

export const BREATHING_DURATIONS_MINUTES = [1, 2, 3, 5, 10] as const;
export type BreathingDurationMinutes =
  (typeof BREATHING_DURATIONS_MINUTES)[number];

export const BREATHING_ANIMATION_STYLES = ['orb', 'lotus', 'ripple'] as const;
export type BreathingAnimationStyle =
  (typeof BREATHING_ANIMATION_STYLES)[number];

export interface BreathingPreferences {
  durationMinutes: BreathingDurationMinutes;
  animationStyle: BreathingAnimationStyle;
  voiceGuidance: boolean;
  hapticFeedback: boolean;
  ambientSound: boolean;
  includeHolds: boolean;
}

export interface BreathingSessionConfig {
  exerciseId: BreathingExerciseId;
  pattern: BreathingPattern;
  durationSeconds: number;
  animationStyle: BreathingAnimationStyle;
  voiceGuidance: boolean;
  hapticFeedback: boolean;
  ambientSound: boolean;
  countdownSeconds?: number;
}

export type BreathingPhase = 'inhale' | 'hold' | 'exhale' | 'rest';

export type BreathingSessionStatus =
  | 'idle'
  | 'countdown'
  | BreathingPhase
  | 'paused'
  | 'completed'
  | 'cancelled';

export interface BreathingSessionSnapshot {
  status: BreathingSessionStatus;
  /** Active phase; retained while paused so the UI can hold its shape. */
  phase: BreathingPhase | null;
  /** Seconds remaining in the current phase (or countdown), rounded up. */
  phaseSecondsLeft: number;
  /** 0 → 1 progress through the current phase. */
  phaseProgress: number;
  phaseDurationSeconds: number;
  sessionSecondsLeft: number;
  sessionProgress: number;
  elapsedSeconds: number;
  completedCycles: number;
}

export interface BreathingSessionRecord extends CalmSessionRecordBase {
  kind: 'breathing';
  exerciseId: BreathingExerciseId;
  pattern: BreathingPattern;
  durationSeconds: number;
  completedCycles: number;
  completed: boolean;
}
