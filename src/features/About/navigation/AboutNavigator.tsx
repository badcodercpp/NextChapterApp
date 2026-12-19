import { NavigatorAppHeader, appHeaderOptions } from '@/components';

import { AboutRoutes } from './AboutRoutes';
import { AboutScreen } from '../screens';
import { AboutStackParamList } from './AboutStackParamList';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<AboutStackParamList>();

export function AboutNavigator() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.about'),
          }),
        }}
        name={AboutRoutes.AboutStack}
        component={AboutScreen}
      />
    </Stack.Navigator>
  );
}
