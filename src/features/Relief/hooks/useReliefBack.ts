import type { DrawerNavigationProp } from '@react-navigation/drawer';
import { DrawerParamList } from '@/navigation/Drawer/DrawerParamList';
import { DrawerRoutes } from '@/navigation/Drawer/DrawerRoutes';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParamListBase } from '@react-navigation/native';
import { TabRoutes } from '@/navigation/Tab/TabRoutes';
import { useCallback } from 'react';

type ReliefReturnTo = 'home' | 'relief';

type ReliefStackNavigation = NativeStackNavigationProp<ParamListBase>;

export const useReliefBack = (navigation: ReliefStackNavigation) => {
  const goBack = useCallback(() => {
    const stackState = navigation.getState();

    // 1. Details -> Library, Player -> previous screen, etc.
    if (stackState.index > 0) {
      navigation.goBack();
      return;
    }

    // 2. We are at the root screen of Meditation/Breathing.
    const tabNavigation = navigation.getParent();
    const tabState = tabNavigation?.getState();

    const activeRoute = tabState?.routes[tabState.index];

    const params = activeRoute?.params as
      | { returnTo?: ReliefReturnTo }
      | undefined;

    const returnTo = params?.returnTo;

    console.log('Returning to:', returnTo);

    const drawerNavigation =
      tabNavigation?.getParent<DrawerNavigationProp<DrawerParamList>>();

    // 3. Return to Home.
    if (returnTo === 'home') {
      drawerNavigation?.reset({
        index: 0,
        routes: [
          {
            name: DrawerRoutes.Tabs,
            params: {
              screen: TabRoutes.Home,
            },
          },
        ],
      });
      return;
    }

    // 4. Return to Relief.
    if (returnTo === 'relief') {
      drawerNavigation?.reset({
        index: 0,
        routes: [{ name: DrawerRoutes.Relief }],
      });
      return;
    }

    // 5. Fallback.
    navigation.goBack();
  }, [navigation]);

  return { goBack };
};
