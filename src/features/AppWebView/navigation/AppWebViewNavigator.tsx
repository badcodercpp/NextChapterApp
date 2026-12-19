import { NavigatorAppHeader, appHeaderOptions } from '@/components';

import { AppWebViewRoutes } from './AppWebViewRoutes';
import { AppWebViewScreen } from '../screens';
import { AppWebViewStackParamList } from './AppWebViewStackParamList';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<AppWebViewStackParamList>();

export function AppWebViewNavigator() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.appWebView'),
          }),
        }}
        name={AppWebViewRoutes.AppWebViewStack}
        component={AppWebViewScreen}
      />
    </Stack.Navigator>
  );
}
