import type { BreathingExerciseId, BreathingSessionConfig } from '../types';

import { BreathingRoutes } from './BreathingRoutes';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type BreathingStackParamList = {
  [BreathingRoutes.BreathingLibrary]: undefined;
  [BreathingRoutes.BreathingConfig]: { exerciseId: BreathingExerciseId };
  [BreathingRoutes.BreathingPlayer]: { config: BreathingSessionConfig };
  [BreathingRoutes.BreathingComplete]: {
    sessionId: string;
    config: BreathingSessionConfig;
    elapsedSeconds: number;
    completedCycles: number;
    completed: boolean;
  };
};

export type BreathingNavigationProp =
  NativeStackNavigationProp<BreathingStackParamList>;
