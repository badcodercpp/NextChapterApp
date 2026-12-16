import type { BreathingExercise, BreathingExerciseId } from '../types';
import {
  Box,
  Infinity,
  Moon,
  Scale,
  Settings2,
  Sprout,
} from 'lucide-react-native';

import type { LucideIcon } from 'lucide-react-native';

export const BREATHING_EXERCISES: BreathingExercise[] = [
  {
    id: 'gentle',
    pattern: {
      inhaleSeconds: 4,
      holdSeconds: 0,
      exhaleSeconds: 4,
      restSeconds: 0,
    },
    level: 'beginner',
    recommendedMinutes: 3,
    holdsOptional: false,
  },
  {
    id: 'extendedExhale',
    pattern: {
      inhaleSeconds: 4,
      holdSeconds: 0,
      exhaleSeconds: 6,
      restSeconds: 0,
    },
    level: 'beginner',
    recommendedMinutes: 3,
    holdsOptional: false,
  },
  {
    id: 'box',
    pattern: {
      inhaleSeconds: 4,
      holdSeconds: 4,
      exhaleSeconds: 4,
      restSeconds: 4,
    },
    level: 'intermediate',
    recommendedMinutes: 5,
    holdsOptional: true,
  },
  {
    id: 'fourSevenEight',
    pattern: {
      inhaleSeconds: 4,
      holdSeconds: 7,
      exhaleSeconds: 8,
      restSeconds: 0,
    },
    level: 'advanced',
    recommendedMinutes: 2,
    holdsOptional: true,
  },
  {
    id: 'balanced',
    pattern: {
      inhaleSeconds: 5,
      holdSeconds: 0,
      exhaleSeconds: 5,
      restSeconds: 0,
    },
    level: 'beginner',
    recommendedMinutes: 5,
    holdsOptional: false,
  },
  {
    id: 'custom',
    pattern: {
      inhaleSeconds: 4,
      holdSeconds: 0,
      exhaleSeconds: 6,
      restSeconds: 0,
    },
    level: 'intermediate',
    recommendedMinutes: 3,
    holdsOptional: true,
    isCustom: true,
  },
];

export const BREATHING_EXERCISE_ICONS: Record<BreathingExerciseId, LucideIcon> =
  {
    gentle: Sprout,
    extendedExhale: Moon,
    box: Box,
    fourSevenEight: Infinity,
    balanced: Scale,
    custom: Settings2,
  };

export const getBreathingExercise = (id: BreathingExerciseId) =>
  BREATHING_EXERCISES.find(exercise => exercise.id === id) ??
  BREATHING_EXERCISES[0];

export * from './pattern';
