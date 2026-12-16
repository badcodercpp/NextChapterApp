import { MeditationRoutes } from './MeditationRoutes';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type MeditationStackParamList = {
  [MeditationRoutes.MeditationLibrary]: undefined;
  [MeditationRoutes.MeditationDetails]: { meditationId: string };
  [MeditationRoutes.MeditationPlayer]: { meditationId: string };
  [MeditationRoutes.MeditationComplete]: {
    sessionId: string;
    meditationId: string;
    listenedSeconds: number;
    completed: boolean;
  };
};

export type MeditationNavigationProp =
  NativeStackNavigationProp<MeditationStackParamList>;
