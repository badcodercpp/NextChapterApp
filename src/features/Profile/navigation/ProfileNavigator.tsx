import {
  AchievementsScreen,
  EditProfileScreen,
  EditProfileSuccessScreen,
  ProfileScreen,
} from '../screens';
import {
  NavigatorAppDrawerScreenHeader,
  NavigatorAppHeader,
  appHeaderOptions,
} from '@/components';

import { DeleteProfileScreen } from '@/features/Profile/screens';
import { ProfileRoutes } from './ProfileRoutes';
import { ProfileStackParamList } from './ProfileStackParamList';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export function ProfileNavigator() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppDrawerScreenHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.profile'),
          }),
        }}
        name={ProfileRoutes.ProfileScreen}
        component={ProfileScreen}
      />

      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.editProfile'),
          }),
        }}
        name={ProfileRoutes.EditProfileScreen}
        component={EditProfileScreen}
      />

      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.deleteProfile'),
          }),
        }}
        name={ProfileRoutes.DeleteProfileScreen}
        component={DeleteProfileScreen}
      />

      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.editProfileSuccess'),
          }),
        }}
        name={ProfileRoutes.EditProfileSuccessScreen}
        component={EditProfileSuccessScreen}
      />

      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.achievements'),
          }),
        }}
        name={ProfileRoutes.AchievementsScreen}
        component={AchievementsScreen}
      />
    </Stack.Navigator>
  );
}
