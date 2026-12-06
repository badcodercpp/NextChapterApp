import { NavigatorAppDrawerScreenHeader, appHeaderOptions } from '@/components';

import { ReferToFriendScreen } from '../screens/ReferToFriendScreen';
import type { ReferToFriendStackParamList } from './types';
import { ReferralRewardsScreen } from '../screens/ReferralRewardsScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<ReferToFriendStackParamList>();

export function ReferToFriendNavigator() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        header: NavigatorAppDrawerScreenHeader,
      }}
    >
      <Stack.Screen
        name="ReferToFriendScreen"
        component={ReferToFriendScreen}
        options={appHeaderOptions({
          title: t('app.locale.route.referToFriend'),
        })}
      />
      <Stack.Screen
        name="ReferralRewards"
        component={ReferralRewardsScreen}
        options={appHeaderOptions({
          title: t('app.locale.route.referralRewards'),
        })}
      />
    </Stack.Navigator>
  );
}
