import {
  CreateAccountScreen,
  CreatePasswordScreen,
  ForgotPasswordScreen,
  HowAreYouFeelingScreen,
  HowLongHasItBeenScreen,
  LandingScreen,
  LoginScreen,
  MeetYourAIScreen,
  RecoveryStartsTodayScreen,
  ReminderScreen,
  VerifyEmailScreen,
  VerifyIdentityScreen,
  WhatBringsYouHereScreen,
  WhatWouldYouLikeHelpWithScreen,
} from '../screens';

import { CreateForgotPasswordScreen } from '@/features/Landing/screens/CreateForgotPassword';
import { HabitsScreen } from '@/features/Landing/screens/Habits';
import { LandingRoutes } from './LandingRoutes';
import { LandingStackParamList } from './LandingStackParamList';
import { NavigatorAppHeader } from '@/components/foundation/AppHeader';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<LandingStackParamList>();

export function LandingNavigator() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        header: NavigatorAppHeader,
      }}
    >
      <Stack.Screen
        name={LandingRoutes.Landing}
        component={LandingScreen}
        options={{
          title: t('app.locale.route.landing'),
        }}
      />
      <Stack.Screen
        name={LandingRoutes.WhatBringsYouHere}
        component={WhatBringsYouHereScreen}
        options={{
          title: t('app.locale.route.whatBringsYouHere'),
        }}
      />

      <Stack.Screen
        name={LandingRoutes.Habits}
        component={HabitsScreen}
        options={{
          title: t('app.locale.route.habits'),
        }}
      />

      <Stack.Screen
        name={LandingRoutes.HowLongHasItBeen}
        component={HowLongHasItBeenScreen}
        options={{
          title: t('app.locale.route.howLongHasItBeen'),
        }}
      />

      <Stack.Screen
        name={LandingRoutes.HowAreYouFeeling}
        component={HowAreYouFeelingScreen}
        options={{
          title: t('app.locale.route.howAreYouFeeling'),
        }}
      />

      <Stack.Screen
        name={LandingRoutes.WhatWouldYouLikeHelpWith}
        component={WhatWouldYouLikeHelpWithScreen}
        options={{
          title: t('app.locale.route.whatWouldYouLikeHelpWith'),
        }}
      />

      <Stack.Screen
        name={LandingRoutes.MeetYourAI}
        component={MeetYourAIScreen}
        options={{
          title: t('app.locale.route.meetYourAI'),
        }}
      />

      <Stack.Screen
        name={LandingRoutes.CreateAccount}
        component={CreateAccountScreen}
        options={{
          title: t('app.locale.route.createAccount'),
        }}
      />

      <Stack.Screen
        name={LandingRoutes.Reminder}
        component={ReminderScreen}
        options={{
          title: t('app.locale.route.reminder'),
        }}
      />

      <Stack.Screen
        name={LandingRoutes.RecoveryStartsToday}
        component={RecoveryStartsTodayScreen}
        options={{
          title: t('app.locale.route.recoveryStartsToday'),
        }}
      />

      <Stack.Screen
        name={LandingRoutes.Login}
        component={LoginScreen}
        options={{
          title: t('app.locale.route.login'),
        }}
      />

      <Stack.Screen
        name={LandingRoutes.CreatePassword}
        component={CreatePasswordScreen}
        options={{
          title: t('app.locale.route.createPassword'),
        }}
      />

      <Stack.Screen
        name={LandingRoutes.VerifyEmail}
        component={VerifyEmailScreen}
        options={{
          title: t('app.locale.route.verifyEmail'),
        }}
      />

      <Stack.Screen
        name={LandingRoutes.ForgotPassword}
        component={ForgotPasswordScreen}
        options={{
          title: t('app.locale.route.forgotPassword'),
        }}
      />

      <Stack.Screen
        name={LandingRoutes.VerifyIdentity}
        component={VerifyIdentityScreen}
        options={{
          title: t('app.locale.route.verifyIdentity'),
        }}
      />

      <Stack.Screen
        name={LandingRoutes.CreateForgotPassword}
        component={CreateForgotPasswordScreen}
        options={{
          title: t('app.locale.route.createForgotPassword'),
        }}
      />
    </Stack.Navigator>
  );
}
