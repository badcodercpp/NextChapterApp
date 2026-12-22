// import { NavigationProp, useNavigation } from '@react-navigation/native';

// import { DrawerNavigationProp } from '@react-navigation/drawer';
// import { DrawerParamList } from '@/navigation/Drawer/DrawerParamList';
// import { DrawerRoutes } from '@/navigation/Drawer/DrawerRoutes';
// import { MeditationRoutes } from '@/features/Meditation/navigation/MeditationRoutes';
// import { ReliefReturnTo } from '@/navigation/Tab/ReliefReturnTarget';
// import { TabRoutes } from '@/navigation/Tab/TabRoutes';
// import { useCallback } from 'react';

// export const useReliefNavigation = () => {
//   const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>();

//   const getReturnTarget = useCallback((): ReliefReturnTo => {
//     let current: NavigationProp<any> | undefined = navigation;

//     while (current) {
//       const state = current.getState();

//       // Called from a screen inside ReliefNavigator
//       if (state.routeNames.includes('ReliefStack')) {
//         return { type: 'relief' };
//       }

//       // Called from a screen inside one of the tab navigators
//       if (state.type === 'tab') {
//         const activeTab = state.routes[state.index];

//         return {
//           type: 'tab',
//           tab: activeTab.name as keyof import('@/navigation/Tab/TabParamList').TabParamList,
//         };
//       }

//       current = current.getParent() ?? undefined;
//     }

//     return {
//       type: 'tab',
//       tab: TabRoutes.Home,
//     };
//   }, [navigation]);

//   const openBreathingLibrary = useCallback(() => {
//     const returnTo = getReturnTarget();

//     navigation.navigate(DrawerRoutes.Tabs, {
//       screen: TabRoutes.BreathingTab,
//       params: {
//         screen: 'BreathingLibrary',
//         returnTo,
//       },
//     });
//   }, [navigation, getReturnTarget]);

//   const openMeditationLibrary = useCallback(() => {
//     const returnTo = getReturnTarget();

//     navigation.navigate(DrawerRoutes.Tabs, {
//       screen: TabRoutes.MeditationTab,
//       params: {
//         screen: MeditationRoutes.MeditationLibrary,
//         returnTo,
//       },
//     });
//   }, [navigation, getReturnTarget]);

//   return {
//     openBreathingLibrary,
//     openMeditationLibrary,
//   };
// };
