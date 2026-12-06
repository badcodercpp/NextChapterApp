import {
  AppHeaderIconButton,
  NavigatorAppHeader,
  appHeaderOptions,
} from '@/components';

import { RecoveryProgressRoutes } from './RecoveryProgressRoutes';
import { RecoveryProgressScreen } from '../screens';
import { RecoveryProgressStackParamList } from './RecoveryProgressStackParamList';
import { Share2 } from 'lucide-react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<RecoveryProgressStackParamList>();

const handleSharePress = () => {};

const ShareButton = () => {
  const { t } = useTranslation();
  return (
    <AppHeaderIconButton
      icon={Share2}
      accessibilityLabel={t('app.locale.route.shareRecoveryProgress')}
      onPress={handleSharePress}
    />
  );
};

export function RecoveryProgressNavigator() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.recoveryProgress'),
            subtitle: t('app.locale.route.recoveryProgress.subtitle'),
            headerRight: ShareButton,
          }),
        }}
        name={RecoveryProgressRoutes.RecoveryProgressScreen}
        component={RecoveryProgressScreen}
      />
    </Stack.Navigator>
  );
}
