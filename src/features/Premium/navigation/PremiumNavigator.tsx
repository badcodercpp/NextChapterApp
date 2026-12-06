import { NavigatorAppDrawerScreenHeader, appHeaderOptions } from '@/components';

import { PremiumScreen } from '../screens/PremiumScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator();

export function PremiumNavigator() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="PremiumScreen"
        component={PremiumScreen}
        options={{
          headerShown: true,
          header: NavigatorAppDrawerScreenHeader,
          ...appHeaderOptions({ title: t('app.locale.route.goPremium') }),
        }}
      />
    </Stack.Navigator>
  );
}
