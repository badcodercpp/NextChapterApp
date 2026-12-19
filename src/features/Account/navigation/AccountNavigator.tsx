import { NavigatorAppDrawerScreenHeader, appHeaderOptions } from '@/components';

import { AccountRoutes } from './AccountRoutes';
import { AccountScreen } from '../screens';
import { AccountStackParamList } from './AccountStackParamList';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<AccountStackParamList>();

export function AccountNavigator() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppDrawerScreenHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.account'),
          }),
        }}
        name={AccountRoutes.AccountStack}
        component={AccountScreen}
      />
    </Stack.Navigator>
  );
}
