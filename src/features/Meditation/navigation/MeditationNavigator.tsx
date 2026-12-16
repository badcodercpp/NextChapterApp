import {
  MeditationCompleteScreen,
  MeditationDetailsScreen,
  MeditationLibraryScreen,
  MeditationPlayerScreen,
} from '../screens';
import { NavigatorAppHeader, appHeaderOptions } from '@/components';

import { MeditationRoutes } from './MeditationRoutes';
import { MeditationStackParamList } from './MeditationStackParamList';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<MeditationStackParamList>();

export function MeditationNavigator() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.meditation.library.title'),
            subtitle: t('app.locale.meditation.library.subtitle'),
          }),
        }}
        name={MeditationRoutes.MeditationLibrary}
        component={MeditationLibraryScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.meditation.details.title'),
          }),
        }}
        name={MeditationRoutes.MeditationDetails}
        component={MeditationDetailsScreen}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          animation: 'slide_from_bottom',
          gestureEnabled: false,
        }}
        name={MeditationRoutes.MeditationPlayer}
        component={MeditationPlayerScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          animation: 'fade',
          ...appHeaderOptions({
            title: t('app.locale.meditation.complete.title'),
          }),
        }}
        name={MeditationRoutes.MeditationComplete}
        component={MeditationCompleteScreen}
      />
    </Stack.Navigator>
  );
}
