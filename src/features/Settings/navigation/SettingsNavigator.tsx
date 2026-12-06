import { NavigatorAppDrawerScreenHeader } from '@/components';
import { SettingsRoutes } from './SettingsRoutes';
import { SettingsScreen } from '../screens';
import { SettingsStackParamList } from './SettingsStackParamList';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<SettingsStackParamList>();

export function SettingsNavigator() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppDrawerScreenHeader,
          title: t('app.locale.route.settings'),
        }}
        name={SettingsRoutes.SettingsScreen}
        component={SettingsScreen}
      />
    </Stack.Navigator>
  );
}
