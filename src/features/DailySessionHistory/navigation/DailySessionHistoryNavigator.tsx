import { NavigatorAppHeader, appHeaderOptions } from '@/components';

import { DailySessionHistoryRoutes } from './DailySessionHistoryRoutes';
import { DailySessionHistoryScreen } from '../screens';
import { DailySessionHistoryStackParamList } from './DailySessionHistoryStackParamList';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<DailySessionHistoryStackParamList>();

export function DailySessionHistoryNavigator() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.dailySession.sessionHistory'),
            subtitle: t(
              'app.locale.route.dailySession.sessionHistory.subtitle',
            ),
          }),
        }}
        name={DailySessionHistoryRoutes.DailySessionHistory}
        component={DailySessionHistoryScreen}
      />
    </Stack.Navigator>
  );
}
