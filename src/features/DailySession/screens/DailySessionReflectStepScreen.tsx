import {
  AppAuthenticatedLayout,
  AppButton,
  AppCard,
  AppIcon,
  AppLoadingModal,
  AppText,
} from '@/components';
import { ChevronRight, PencilLine } from 'lucide-react-native';
import {
  MoodSelector,
  ReflectionAddiotionalUserMessageInputCard,
  RememberCard,
} from '@/features/CommonFeature';
import React, { useCallback } from 'react';
import {
  ReflectionIntroCard,
  ReflectionPrompts,
  SessionProgress,
} from '../components';
import {
  TutorialTarget,
  dailySessionTutorials,
  useTutorial,
} from '@/features/tutorials';

import { View } from 'react-native';
import { useDailySessionReflectStep } from '../hooks/useDailySessionReflectStep';
import { useFocusEffect } from '@react-navigation/native';
import { useOptimisticSessionEndMoodUpdate } from '../hooks/useOptimisticSessionEndMoodUpdate';
import { useTranslation } from 'react-i18next';

export function DailySessionReflectStepScreen() {
  const { optimisticDailySessionEndMoods, updateDailySessionEndMoods } =
    useOptimisticSessionEndMoodUpdate();

  const {
    isPendingCurrentSessionReflectionQuery,
    isPendingUpdateSessionReflectionQuery,
    goToNextStep,
  } = useDailySessionReflectStep();

  const { t } = useTranslation();
  const { startTutorial, closeTutorial } = useTutorial();

  useFocusEffect(
    useCallback(() => {
      startTutorial(dailySessionTutorials.reflection);

      return () => {
        closeTutorial();
      };
    }, [startTutorial, closeTutorial]),
  );

  return (
    <AppAuthenticatedLayout noBottomPadding keyboard={false}>
      <View className="mt-5">
        <SessionProgress currentStep={'REFLECTION'} />
      </View>
      <View className="mt-5">
        <TutorialTarget id="daily-session-reflection">
          <ReflectionIntroCard />
        </TutorialTarget>
      </View>
      <View className="mt-4">
        <ReflectionPrompts />
      </View>
      <View className="mt-4">
        <MoodSelector
          variant="journal"
          collapsedCount={6}
          description={t('app.locale.screen.misc.checkInWithYourEmotions')}
          value={optimisticDailySessionEndMoods}
          setValue={updateDailySessionEndMoods}
        />
      </View>
      <View className="mt-4">
        <AppCard className="rounded-[24px] border border-primary-v2/30 bg-background-v2 p-3">
          <View className="mb-2 flex-row items-center">
            <AppIcon
              icon={PencilLine}
              size={20}
              className="mr-2 text-link-v2"
            />
            <AppText variant="sm" className="flex-1 text-text-v2">
              {t('app.locale.screen.misc.anythingElse')}
            </AppText>
          </View>
          <ReflectionAddiotionalUserMessageInputCard />
        </AppCard>
      </View>
      <View className="mt-4">
        <AppButton
          title={t('app.locale.common.continue')}
          size="lg"
          fullWidth
          className="mb-0"
          onPress={goToNextStep}
          rightIcon={ChevronRight}
        />
      </View>
      <View className="mt-4">
        <RememberCard
          themed
          title={t('app.locale.screen.misc.remember')}
          message={t(
            'app.locale.screen.misc.reflectionTurnsExperiencesIntoGrowth',
          )}
        />
      </View>
      <AppLoadingModal
        visible={isPendingCurrentSessionReflectionQuery}
        message={t('app.locale.screen.misc.pleaseWaitFetchingReflection')}
      />
      <AppLoadingModal
        visible={isPendingUpdateSessionReflectionQuery}
        message={t('app.locale.screen.misc.pleaseWaitUpdatingReflection')}
      />
    </AppAuthenticatedLayout>
  );
}
