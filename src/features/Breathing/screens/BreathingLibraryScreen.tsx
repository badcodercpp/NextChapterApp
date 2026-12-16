import {
  AppAuthenticatedLayout,
  AppCard,
  AppIcon,
  AppText,
} from '@/components';
import { BREATHING_EXERCISES, applyHoldPreference } from '../data';
import {
  selectBreathingPreferences,
  selectBreathingSessions,
  selectCustomBreathingPattern,
} from '@/state/selectors';

import type { BreathingExercise } from '../types';
import { BreathingExerciseCard } from '../components';
import type { BreathingNavigationProp } from '../navigation/BreathingStackParamList';
import { BreathingRoutes } from '../navigation/BreathingRoutes';
import React from 'react';
import { SafetyNotice } from '../components';
import { Sparkles } from 'lucide-react-native';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

export function BreathingLibraryScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<BreathingNavigationProp>();
  const preferences = useSelector(selectBreathingPreferences);
  const customPattern = useSelector(selectCustomBreathingPattern);
  const sessions = useSelector(selectBreathingSessions);

  const totalMinutes = sessions.reduce(
    (sum, session) => sum + session.mindfulMinutes,
    0,
  );

  const patternFor = (exercise: BreathingExercise) =>
    exercise.isCustom ? customPattern : exercise.pattern;

  const openConfig = (exercise: BreathingExercise) =>
    navigation.navigate(BreathingRoutes.BreathingConfig, {
      exerciseId: exercise.id,
    });

  const quickStart = (exercise: BreathingExercise) => {
    const pattern = patternFor(exercise);
    navigation.navigate(BreathingRoutes.BreathingPlayer, {
      config: {
        exerciseId: exercise.id,
        pattern: exercise.holdsOptional
          ? applyHoldPreference(pattern, preferences.includeHolds)
          : pattern,
        durationSeconds: exercise.recommendedMinutes * 60,
        animationStyle: preferences.animationStyle,
        voiceGuidance: preferences.voiceGuidance,
        hapticFeedback: preferences.hapticFeedback,
        ambientSound: preferences.ambientSound,
      },
    });
  };

  return (
    <AppAuthenticatedLayout keyboard={false}>
      {sessions.length > 0 && (
        <View className="mt-4">
          <AppCard
            lockExempt
            decorated
            className="flex-row items-center overflow-hidden rounded-[24px] border border-primary-v2/30 bg-background-v2 p-4"
          >
            <View className="h-11 w-11 items-center justify-center rounded-[14px] bg-primary-v2/20">
              <AppIcon icon={Sparkles} size={24} className="text-link-v2" />
            </View>
            <View className="ml-3 flex-1">
              <AppText variant="md" className="font-semibold text-text-v2">
                {t('app.locale.breathing.library.progressTitle', {
                  count: sessions.length,
                })}
              </AppText>
              <AppText variant="sm" className="mt-0.5 text-text-muted-v2">
                {t('app.locale.breathing.library.progressSubtitle', {
                  minutes: totalMinutes,
                })}
              </AppText>
            </View>
          </AppCard>
        </View>
      )}

      <View className="mt-4">
        <SafetyNotice />
      </View>

      <AppText variant="lg" className="mt-6 font-semibold text-text-v2">
        {t('app.locale.breathing.library.exercises')}
      </AppText>

      <View className="mb-6 mt-3 gap-3">
        {BREATHING_EXERCISES.map((exercise, index) => (
          <BreathingExerciseCard
            key={exercise.id}
            exercise={exercise}
            pattern={patternFor(exercise)}
            index={index}
            onPress={() => openConfig(exercise)}
            onStart={() => quickStart(exercise)}
          />
        ))}
      </View>
    </AppAuthenticatedLayout>
  );
}
