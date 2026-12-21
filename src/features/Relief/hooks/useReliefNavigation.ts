import { NavigationProp, useNavigation } from '@react-navigation/native';

import { MeditationRoutes } from '@/features/Meditation/navigation/MeditationRoutes';
import { TabParamList } from '@/navigation/Tab/TabParamList';
import { TabRoutes } from '@/navigation/Tab/TabRoutes';

export const useReliefNavigation = () => {
  const navigation = useNavigation();

  const tabNavigation = navigation.getParent<NavigationProp<TabParamList>>();

  const getCurrentTab = (): keyof TabParamList | undefined => {
    const state = tabNavigation?.getState();

    return state?.routes[state.index]?.name as keyof TabParamList | undefined;
  };

  const openBreathingLibrary = () => {
    tabNavigation?.navigate(TabRoutes.BreathingTab, {
      screen: 'BreathingLibrary',
      returnTo: getCurrentTab(),
    });
  };

  const openMeditationLibrary = () => {
    tabNavigation?.navigate(TabRoutes.MeditationTab, {
      screen: MeditationRoutes.MeditationLibrary,
      returnTo: getCurrentTab(),
    });
  };

  const openMeditationDetails = (meditationId: string) => {
    tabNavigation?.navigate(TabRoutes.MeditationTab, {
      screen: MeditationRoutes.MeditationDetails,
      params: { meditationId },
      returnTo: getCurrentTab(),
    });
  };

  const openMeditationPlayer = (meditationId: string) => {
    tabNavigation?.navigate(TabRoutes.MeditationTab, {
      screen: MeditationRoutes.MeditationPlayer,
      params: { meditationId },
      returnTo: getCurrentTab(),
    });
  };

  const openMeditationComplete = (params: {
    sessionId: string;
    meditationId: string;
    listenedSeconds: number;
    completed: boolean;
  }) => {
    tabNavigation?.navigate(TabRoutes.MeditationTab, {
      screen: MeditationRoutes.MeditationComplete,
      params,
      returnTo: getCurrentTab(),
    });
  };

  return {
    openBreathingLibrary,
    openMeditationLibrary,
    openMeditationDetails,
    openMeditationPlayer,
    openMeditationComplete,
  };
};
