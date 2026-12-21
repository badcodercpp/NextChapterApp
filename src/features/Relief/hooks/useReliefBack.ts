import {
  NavigationProp,
  TabActions,
  useNavigation,
} from '@react-navigation/native';

import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { TabParamList } from '@/navigation/Tab/TabParamList';
import { TabRoutes } from '@/navigation/Tab/TabRoutes';
import { useCallback } from 'react';

type ReliefTabRoute =
  | typeof TabRoutes.BreathingTab
  | typeof TabRoutes.MeditationTab;

export const useReliefBack = () => {
  const navigation = useNavigation<NavigationProp<any>>();

  const tabNavigation =
    navigation.getParent<BottomTabNavigationProp<TabParamList>>();

  const goBack = useCallback(() => {
    if (!tabNavigation) {
      if (navigation.canGoBack()) {
        navigation.goBack();
      }
      return;
    }

    const state = tabNavigation.getState();
    const activeRoute = state.routes[state.index];

    if (!activeRoute) {
      navigation.goBack();
      return;
    }

    const reliefRoute = activeRoute.name as ReliefTabRoute;

    if (
      reliefRoute !== TabRoutes.BreathingTab &&
      reliefRoute !== TabRoutes.MeditationTab
    ) {
      navigation.goBack();
      return;
    }

    const params = activeRoute.params as
      | { returnTo?: keyof TabParamList }
      | undefined;

    if (params?.returnTo) {
      tabNavigation.dispatch(TabActions.jumpTo(params.returnTo));
      return;
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  }, [navigation, tabNavigation]);

  return { goBack };
};
