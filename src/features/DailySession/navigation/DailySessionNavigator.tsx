import { AppIcon, NavigatorAppHeader, appHeaderOptions } from '@/components';
import {
  DailySessionCompleteStepScreen,
  DailySessionFollowUpStepScreen,
  DailySessionLandingScreen,
  DailySessionMissionStepScreen,
  DailySessionQuestionStepScreen,
  DailySessionReflectStepScreen,
} from '../screens';
import {
  DailySessionStatus,
  JourneyStatus,
  useActiveDailySessionQuery,
  useActiveJourneyQuery,
} from '@/__generated__/graphql';
import {
  selectActiveDailySession,
  selectActiveJourney,
  selectApplicationConfig,
} from '@/state/selectors';

import { AppState } from 'react-native';
import { Check } from 'lucide-react-native';
import { DailySessionRoutes } from './DailySessionRoutes';
import { DailySessionStackParamList } from './DailySessionStackParamList';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator<DailySessionStackParamList>();

export function DailySessionNavigator() {
  const { refetch: refetchJourney, isError: journeyError } =
    useActiveJourneyQuery();
  const { refetch: refetchSession, isError: sessionError } =
    useActiveDailySessionQuery();
  useFocusEffect(
    useCallback(() => {
      refetchJourney();
      refetchSession();
      const subscription = AppState.addEventListener('change', state => {
        if (state === 'active') {
          refetchJourney();
          refetchSession();
        }
      });
      return () => subscription.remove();
    }, [refetchJourney, refetchSession]),
  );
  const { data: session } = useSelector(selectActiveDailySession);
  const { data: journey } = useSelector(selectActiveJourney);
  const { data: config } = useSelector(selectApplicationConfig);

  const { t } = useTranslation();

  const totalDays = config?.totalProgramDays;
  const programCompleted =
    journey?.status === JourneyStatus.Completed ||
    (totalDays != null &&
      session?.day === totalDays &&
      session.status === DailySessionStatus.Completed);
  const savedDay = journey?.currentDay ?? session?.day;
  const day =
    programCompleted && totalDays != null
      ? totalDays
      : savedDay == null
      ? undefined
      : totalDays == null
      ? savedDay
      : Math.min(savedDay, totalDays);
  const daySubtitle =
    journeyError || sessionError
      ? t('app.locale.route.dailySession.unableToRefreshJourneyProgress')
      : day == null
      ? undefined
      : totalDays == null
      ? `Day ${day}`
      : `Day ${day} out of ${totalDays}`;
  const progressHeader = appHeaderOptions({
    subtitle: daySubtitle,
    headerSubtitleAccessory:
      programCompleted && !journeyError && !sessionError
        ? () => <AppIcon icon={Check} size={14} className="text-success" />
        : undefined,
  });

  return (
    <Stack.Navigator>
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.dailySession'),
            ...progressHeader,
          }),
        }}
        name={DailySessionRoutes.DailySessionLanding}
        component={DailySessionLandingScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.dailySession'),
            ...progressHeader,
          }),
        }}
        name={DailySessionRoutes.DailySessionQuestionStep}
        component={DailySessionQuestionStepScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.dailySession.followUpConversation'),
            ...progressHeader,
          }),
        }}
        name={DailySessionRoutes.DailySessionFollowUpStep}
        component={DailySessionFollowUpStepScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.dailySession.missionDetail'),
            ...progressHeader,
          }),
        }}
        name={DailySessionRoutes.DailySessionMissionStep}
        component={DailySessionMissionStepScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.dailySession'),
            ...progressHeader,
          }),
        }}
        name={DailySessionRoutes.DailySessionReflectStep}
        component={DailySessionReflectStepScreen}
      />
      <Stack.Screen
        options={{
          headerShown: true,
          header: NavigatorAppHeader,
          ...appHeaderOptions({
            title: t('app.locale.route.dailySession'),
            ...progressHeader,
          }),
        }}
        name={DailySessionRoutes.DailySessionCompleteStep}
        component={DailySessionCompleteStepScreen}
      />
    </Stack.Navigator>
  );
}
