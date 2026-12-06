import { NavigatorAppHeader, appHeaderOptions } from '@/components';

import { AIChatRoutes } from './AIChatRoutes';
import { AIChatScreen } from '../screens';
import { AIChatStackParamList } from './AIChatStackParamList';
import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<AIChatStackParamList>();

const OnlineDot = () => (
  <View
    accessibilityLabel="Online"
    className="h-2.5 w-2.5 rounded-full bg-success-v2"
  />
);

export function AIChatNavigator() {
  const { t } = useTranslation();
  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.aiCoachChat'),
            subtitle: t('app.locale.route.aiCoachChat.subtitle'),
            headerTitleAccessory: OnlineDot,
          }),
        }}
        name={AIChatRoutes.AIChat}
        component={AIChatScreen}
      />
    </Stack.Navigator>
  );
}
