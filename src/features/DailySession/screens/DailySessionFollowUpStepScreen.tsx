import {
  AppAuthenticatedLayout,
  AppButton,
  AppConfirmModal,
  AppIcon,
  AppLoadingModal,
  AppText,
} from '@/components';
import { ChevronRight, LockKeyhole, Summary } from 'lucide-react-native';
import {
  FollowUpChats,
  FollowUpProgressCard,
  QuickFollowupReplyCard,
  SessionProgress,
} from '../components';

import { CardAccessBoundary } from '@/components/foundation/AppCard/CardAccess';
import React from 'react';
import { TodaysFollowUpInputCard } from '@/features/CommonFeature';
import { View } from 'react-native';
import { useDailySessionFollowUpStep } from '../hooks/useDailySessionFollowUpStep';
import { useTranslation } from 'react-i18next';

export function DailySessionFollowUpStepScreen() {
  const {
    isPending,
    showProceedModal,
    goToNextStep,
    openProceedModal,
    closeProceedModal,
    createFollowupRecord,
    createQuickReplyFollowupRecord,
    showSummaryModal,
    closeSummaryModal,
    lastAssistantConversation,
  } = useDailySessionFollowUpStep();

  const { t } = useTranslation();

  return (
    <AppAuthenticatedLayout noBottomPadding keyboard={false}>
      <View className="mt-5">
        <SessionProgress currentStep={'FOLLOW_UPS'} />
      </View>
      <View className="mt-5">
        <FollowUpChats />
      </View>
      <View className="mt-4">
        <QuickFollowupReplyCard
          createQuickReplyFollowupRecord={createQuickReplyFollowupRecord}
        />
      </View>
      <View className="mt-4">
        <CardAccessBoundary>
          <TodaysFollowUpInputCard
            endIconDisabled={isPending}
            onEndIconPress={createFollowupRecord}
          />
        </CardAccessBoundary>
        <View className="mt-3 flex-row items-center justify-center px-3">
          <AppIcon
            icon={LockKeyhole}
            size={16}
            className="mr-2 text-text-muted-v2"
          />
          <AppText
            variant="xs"
            className="shrink text-center text-text-muted-v2"
          >
            {t('app.locale.screen.misc.onlyYouAndYourAiCoach')}
          </AppText>
        </View>
      </View>
      <View className="mt-4">
        <FollowUpProgressCard total={5} />
      </View>
      <View className="mt-4">
        <AppButton
          title={t('app.locale.screen.misc.next')}
          size="lg"
          fullWidth
          className="mb-0"
          onPress={openProceedModal}
          rightIcon={ChevronRight}
          disabled={isPending}
        />
      </View>
      <AppConfirmModal
        visible={showProceedModal}
        title={t('app.locale.screen.misc.completeNFollowup')}
        message={t('app.locale.screen.misc.answerNFollowupQuestions')}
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
        message={t('app.locale.screen.misc.pleaseWaitCreateingFollowupRecord')}
      />
      <AppConfirmModal
        visible={showSummaryModal}
        title={t('app.locale.screen.misc.takeAMomentToReadSummryOfFollowups')}
        message={lastAssistantConversation?.summary ?? ''}
        confirmText={t('app.locale.screen.misc.proceed')}
        cancelText={t('app.locale.screen.misc.cancel')}
        onCancel={closeSummaryModal}
        icon={Summary}
        onConfirm={() => {
          closeSummaryModal();
          goToNextStep();
        }}
      />
    </AppAuthenticatedLayout>
  );
}
