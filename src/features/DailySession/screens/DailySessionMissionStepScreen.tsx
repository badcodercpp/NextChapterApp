import {
  AppAuthenticatedLayout,
  AppButton,
  AppConfirmModal,
  AppLoadingModal,
} from '@/components';
import {
  MissionOverviewCard,
  MissionProgressCard,
  MissionStepsCard,
  SessionProgress,
} from '../components';
import React, { useCallback } from 'react';
import {
  TutorialTarget,
  dailySessionTutorials,
  useTutorial,
} from '@/features/tutorials';

import { ChevronRight } from 'lucide-react-native';
import { TodaysMissionCard } from '@/features/CommonFeature';
import { View } from 'react-native';
import { useDailySessionMissionStep } from '../hooks/useDailySessionMissionStep';
import { useFocusEffect } from '@react-navigation/native';
import { useMissionMetadata } from '@/features/CommonFeature/hooks/useMissionMetadata';
import { useTranslation } from 'react-i18next';

export function DailySessionMissionStepScreen() {
  const {
    isStartTodaysMissionPending,
    isCompleteTodaysMissionPending,
    showProceedModal,
    openProceedModal,
    closeProceedModal,
    startTodaysMission,
    completeTodaysMission,
    goToNextStep,
  } = useDailySessionMissionStep();
  const { t } = useTranslation();
  const { startTutorial, closeTutorial } = useTutorial();

  const { isMissionStarted, isMissionCompleted } = useMissionMetadata();

  useFocusEffect(
    useCallback(() => {
      startTutorial(dailySessionTutorials.mission);

      return () => {
        closeTutorial();
      };
    }, [startTutorial, closeTutorial]),
  );

  return (
    <AppAuthenticatedLayout noBottomPadding keyboard={false}>
      <View className="mt-5">
        <SessionProgress currentStep={'MISSION'} />
      </View>
      <View className="mt-5">
        <TutorialTarget id="daily-session-mission">
          <TodaysMissionCard showProgress={false} />
        </TutorialTarget>
      </View>
      <View className="mt-4">
        <MissionProgressCard />
      </View>
      <View className="mt-4">
        <MissionOverviewCard />
      </View>
      <View className="mt-4">
        <MissionStepsCard />
      </View>
      <View className="mt-4">
        {!isMissionStarted && !isMissionCompleted && (
          <AppButton
            title={t('app.locale.common.startMission')}
            size="lg"
            fullWidth
            className="mb-0"
            onPress={startTodaysMission}
            rightIcon={ChevronRight}
            disabled={isStartTodaysMissionPending}
            loading={isStartTodaysMissionPending}
          />
        )}
        {isMissionStarted && (
          <AppButton
            title={t('app.locale.common.completeMission')}
            size="lg"
            fullWidth
            className="mb-0"
            onPress={openProceedModal}
            rightIcon={ChevronRight}
            disabled={isCompleteTodaysMissionPending}
            loading={isCompleteTodaysMissionPending}
          />
        )}
        {isMissionCompleted && (
          <AppButton
            title={t('app.locale.common.continue')}
            size="lg"
            fullWidth
            className="mb-0"
            onPress={goToNextStep}
            rightIcon={ChevronRight}
          />
        )}
      </View>

      <AppConfirmModal
        visible={showProceedModal}
        title={t('app.locale.common.stayTrueToYourself')}
        message={t('app.locale.common.stayTrueToYourself.message')}
        confirmText={t('app.locale.common.continue')}
        cancelText={t('app.locale.common.stayHere')}
        onCancel={closeProceedModal}
        onConfirm={() => {
          closeProceedModal();
          completeTodaysMission();
        }}
      />
      <AppLoadingModal
        visible={isStartTodaysMissionPending}
        message={t('app.locale.modal.pleaseWaitStartingYourMission')}
      />
      {isCompleteTodaysMissionPending && (
        <AppLoadingModal
          visible={isCompleteTodaysMissionPending}
          message={t('app.locale.modal.pleaseWaitCompletingYourMission')}
        />
      )}
    </AppAuthenticatedLayout>
  );
}
