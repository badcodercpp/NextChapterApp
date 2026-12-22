import { AppAuthenticatedLayout, AppButton } from '@/components';
import { ChevronRight, CirclePlay } from 'lucide-react-native';
import {
  DailyAffirmationCard,
  QuickActionCardComponent,
  RecoveryScoreCard,
  TodaysQuestionCard,
} from '../components';

import { BreathingRoutes } from '@/features/Breathing/navigation/BreathingRoutes';
import { CalmSpaceCards } from '@/features/CalmSpace/components';
import { HomeScreenLoader } from '@/components/foundation/AppContentLoader/HomeScreenLoader';
import { MeditationRoutes } from '@/features/Meditation/navigation/MeditationRoutes';
import React from 'react';
import { TabRoutes } from '@/navigation/Tab/TabRoutes';
import { TodaysMissionCard } from '@/features/CommonFeature';
import { View } from 'react-native';
import { useHomeBootstrap } from '../hooks/useHomeBootstrap';
import { useStartDailySession } from '../hooks/useStartDailySession';
import { useTabNavigation } from '@/navigation/Tab/hooks/useTabNavigation';
import { useTranslation } from 'react-i18next';

export function HomeScreen() {
  const { isBootstrapping } = useHomeBootstrap();

  const {
    startNewOrResumeCurrentDailySession,
    dailySessionMetadataProcessing,
  } = useStartDailySession();

  const { t } = useTranslation();
  const navigation = useTabNavigation();

  return (
    <AppAuthenticatedLayout>
      {isBootstrapping ? (
        <>
          <HomeScreenLoader />
        </>
      ) : (
        <>
          <View className="mt-4">
            <RecoveryScoreCard />
          </View>
          <View className="mt-4">
            <TodaysQuestionCard
              onReflect={startNewOrResumeCurrentDailySession}
              loading={dailySessionMetadataProcessing}
            />
          </View>
          <View className="mt-4">
            <TodaysMissionCard />
          </View>

          <View className="mt-4">
            <AppButton
              title={t('app.locale.home.continueSession')}
              size="lg"
              leftIcon={CirclePlay}
              fullWidth
              className="mb-0 rounded-full bg-primary-v2 py-4"
              onPress={startNewOrResumeCurrentDailySession}
              rightIcon={ChevronRight}
              loading={dailySessionMetadataProcessing}
              disabled={dailySessionMetadataProcessing}
            />
          </View>

          <View className="mt-4">
            <QuickActionCardComponent />
          </View>

          <View className="mt-4">
            <CalmSpaceCards
              onOpenMeditation={() =>
                navigation.navigate(TabRoutes.MeditationTab, {
                  screen: MeditationRoutes.MeditationLibrary,
                  returnTo: 'home',
                })
              }
              onOpenBreathing={() =>
                navigation.navigate(TabRoutes.BreathingTab, {
                  screen: BreathingRoutes.BreathingLibrary,
                  returnTo: 'home',
                })
              }
            />
          </View>

          <View className="mt-4">
            <DailyAffirmationCard />
          </View>
        </>
      )}
    </AppAuthenticatedLayout>
  );
}
