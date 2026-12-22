import { AppNavigatorReliefScreenHeader, appHeaderOptions } from '@/components';

import { ReliefRoutes } from './ReliefRoutes';
import { ReliefScreen } from '../screens';
import { ReliefStackParamList } from './ReliefStackParamList';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<ReliefStackParamList>();

export function ReliefNavigator() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerShown: true,
          header: AppNavigatorReliefScreenHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.relief'),
          }),
        }}
        name={ReliefRoutes.ReliefStack}
        component={ReliefScreen}
      />
    </Stack.Navigator>
  );
}
