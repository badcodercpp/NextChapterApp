import {
  AnswerStarterCard,
  HealingMessageCard,
  PrivateAnswerCard,
  SessionProgress,
  TodaysQuestionCardInSession,
} from '../components';
import {
  AppAuthenticatedLayout,
  AppButton,
  AppConfirmModal,
  AppLoadingModal,
} from '@/components';
import React, { useCallback } from 'react';
import {
  TutorialTarget,
  dailySessionTutorials,
  useTutorial,
} from '@/features/tutorials';

import { CardAccessBoundary } from '@/components/foundation/AppCard/CardAccess';
import { ChevronRight } from 'lucide-react-native';
import { TodaysQuestionAnswerInputCard } from '@/features/CommonFeature';
import { View } from 'react-native';
import { useDailySessionQuestionStep } from '../hooks/useDailySessionQuestionStep';
import { useFocusEffect } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

export function DailySessionQuestionStepScreen() {
  const {
    showProceedModal,
    goToNextStep,
    openProceedModal,
    closeProceedModal,
    isPending,
  } = useDailySessionQuestionStep();
  const { t } = useTranslation();
  const { startTutorial, closeTutorial } = useTutorial();

  useFocusEffect(
    useCallback(() => {
      startTutorial(dailySessionTutorials.question);

      return () => {
        closeTutorial();
      };
    }, [startTutorial, closeTutorial]),
  );

  return (
    <AppAuthenticatedLayout noBottomPadding keyboard={false}>
      <View className="mt-5">
        <SessionProgress currentStep={'QUESTION'} />
      </View>
      <View className="mt-5">
        <View>
          <TutorialTarget id="daily-session-question">
            <TodaysQuestionCardInSession />
          </TutorialTarget>
        </View>
      </View>
      <View className="mt-4">
        <PrivateAnswerCard />
      </View>
      <View className="mt-4">
        <CardAccessBoundary>
          <TodaysQuestionAnswerInputCard
            variant="v2"
            inputClassName="min-h-[112px] px-3 pt-3 text-text-v2 leading-6"
            containerClassName="rounded-[24px] border-primary-v2/50 bg-selected-v2/40"
            endIconDisabled={isPending}
            onEndIconPress={goToNextStep}
          />
        </CardAccessBoundary>
      </View>
      <View className="mt-4">
        <AnswerStarterCard />
      </View>
      <View className="mt-4">
        <AppButton
          title="Next"
          size="lg"
          fullWidth
          className="mb-0"
          onPress={openProceedModal}
          rightIcon={ChevronRight}
          loading={isPending}
          disabled={isPending}
        />
      </View>
      <View className="mt-4">
        <HealingMessageCard />
      </View>
      <AppConfirmModal
        visible={showProceedModal}
        title={t('app.locale.screen.misc.pleaseAnswerTodaysQuestion')}
        message={t('app.locale.screen.misc.pleaseAnswerTodaysQuestion.message')}
        confirmText={t('app.locale.screen.misc.ok')}
        cancelText={t('app.locale.screen.misc.cancel')}
        onCancel={closeProceedModal}
        onConfirm={() => {
          closeProceedModal();
          goToNextStep();
        }}
      />

      <AppLoadingModal
        visible={isPending}
        message={t('app.locale.modal.pleaseWaitCreatingAnswerRecord')}
      />
    </AppAuthenticatedLayout>
  );
}
