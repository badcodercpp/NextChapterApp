import { NavigatorAppDrawerScreenHeader, appHeaderOptions } from '@/components';

import { HelpScreen } from '../screens/HelpScreen';
import type { HelpStackParamList } from './types';
import { HelpTopicScreen } from '../screens/HelpTopicScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<HelpStackParamList>();

export function HelpNavigator() {
  const { t } = useTranslation();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        header: NavigatorAppDrawerScreenHeader,
        ...appHeaderOptions({ title: t('app.locale.route.help') }),
      }}
    >
      <Stack.Screen name="HelpScreen" component={HelpScreen} />
      <Stack.Screen name="HelpTopic" component={HelpTopicScreen} />
    </Stack.Navigator>
  );
}
