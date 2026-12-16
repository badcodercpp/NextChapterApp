import {
  BreathingCompleteScreen,
  BreathingConfigScreen,
  BreathingLibraryScreen,
  BreathingPlayerScreen,
} from '../screens';
import { NavigatorAppHeader, appHeaderOptions } from '@/components';

import { BreathingRoutes } from './BreathingRoutes';
import { BreathingStackParamList } from './BreathingStackParamList';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<BreathingStackParamList>();

export function BreathingNavigator() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.breathing.library.title'),
            subtitle: t('app.locale.breathing.library.subtitle'),
          }),
        }}
        name={BreathingRoutes.BreathingLibrary}
        component={BreathingLibraryScreen}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name={BreathingRoutes.BreathingConfig}
        component={BreathingConfigScreen}
      />
      <Stack.Screen
        options={{
          headerShown: false,
          animation: 'fade',
          gestureEnabled: false,
        }}
        name={BreathingRoutes.BreathingPlayer}
        component={BreathingPlayerScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          animation: 'fade',
          ...appHeaderOptions({
            title: t('app.locale.breathing.complete.title'),
          }),
        }}
        name={BreathingRoutes.BreathingComplete}
        component={BreathingCompleteScreen}
      />
    </Stack.Navigator>
  );
}
