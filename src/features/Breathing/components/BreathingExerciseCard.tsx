import { AppCard, AppIcon, AppPressable, AppText } from '@/components';
import {
  BREATHING_EXERCISE_ICONS,
  formatPattern,
  patternHasHolds,
} from '../data';
import { ChevronRight, Clock3, Play } from 'lucide-react-native';

import { AppPatternArtwork } from '@/components/foundation/AppCard/AppCard';
import type { BreathingExercise } from '../types';
import type { BreathingPattern } from '../types';
import React from 'react';
import { View } from 'react-native';
import { cn } from '@/utils';
import { useCalmPalette } from '@/features/CalmSpace/hooks/useCalmPalette';
import { useTranslation } from 'react-i18next';

const ARTWORK = [
  'rings',
  'waves',
  'grid',
  'sparkles',
  'bubbles',
  'stripes',
] as const;

interface PatternBadgeProps {
  pattern: BreathingPattern;
  className?: string;
}

export function PatternBadge({ pattern, className }: PatternBadgeProps) {
  const { t } = useTranslation();
  const parts: Array<[string, number]> = [
    [t('app.locale.breathing.phase.inhale'), pattern.inhaleSeconds],
    [t('app.locale.breathing.phase.hold'), pattern.holdSeconds],
    [t('app.locale.breathing.phase.exhale'), pattern.exhaleSeconds],
    [t('app.locale.breathing.phase.rest'), pattern.restSeconds],
  ];
  return (
    <View className={cn('flex-row flex-wrap', className)}>
      {parts
        .filter(([, seconds]) => seconds > 0)
        .map(([label, seconds]) => (
          <View
            key={label}
            className="mb-1.5 mr-1.5 flex-row items-center rounded-full border border-primary-v2/25 bg-primary-v2/10 px-2.5 py-1"
          >
            <AppText variant="xs" className="font-semibold text-link-v2">
              {seconds}s
            </AppText>
            <AppText variant="xs" className="ml-1 text-text-muted-v2">
              {label}
            </AppText>
          </View>
        ))}
    </View>
  );
}

interface BreathingExerciseCardProps {
  exercise: BreathingExercise;
  /** Live pattern (custom exercises use the saved custom pattern). */
  pattern: BreathingPattern;
  index: number;
  onPress(): void;
  onStart(): void;
}

export function BreathingExerciseCard({
  exercise,
  pattern,
  index,
  onPress,
  onStart,
}: BreathingExerciseCardProps) {
  const { t } = useTranslation();
  const palette = useCalmPalette();
  const Icon = BREATHING_EXERCISE_ICONS[exercise.id];

  return (
    <AppPressable
      accessibilityRole="button"
      accessibilityLabel={t(
        `app.locale.breathing.exercise.${exercise.id}.name`,
      )}
      onPress={onPress}
    >
      <AppCard
        lockExempt
        className="overflow-hidden rounded-[24px] border border-primary-v2/25 bg-background-v2 p-4"
      >
        <View
          pointerEvents="none"
          className="absolute inset-0 bg-primary-v2/5"
        />
        <AppPatternArtwork
          variant={ARTWORK[index % ARTWORK.length]}
          className="h-full w-1/2"
        />

        <View className="flex-row items-start">
          <View className="h-12 w-12 items-center justify-center rounded-[16px] bg-primary-v2/15">
            <AppIcon icon={Icon} size={24} className="text-link-v2" />
          </View>
          <View className="ml-3 flex-1">
            <View className="flex-row items-center">
              <AppText
                variant="lg"
                className="flex-1 font-semibold text-text-v2"
              >
                {t(`app.locale.breathing.exercise.${exercise.id}.name`)}
              </AppText>
              <View className="ml-2 rounded-full bg-primary-v2/10 px-2 py-0.5">
                <AppText variant="xs" className="font-medium text-link-v2">
                  {t(`app.locale.breathing.level.${exercise.level}`)}
                </AppText>
              </View>
            </View>
            <AppText variant="sm" className="mt-1 leading-5 text-text-muted-v2">
              {t(`app.locale.breathing.exercise.${exercise.id}.description`)}
            </AppText>
          </View>
        </View>

        <PatternBadge pattern={pattern} className="mt-3" />

        <View className="mt-1 flex-row items-center">
          <AppIcon icon={Clock3} size={13} className="text-text-muted-v2" />
          <AppText variant="xs" className="ml-1 text-text-muted-v2">
            {t('app.locale.breathing.recommended', {
              minutes: exercise.recommendedMinutes,
            })}
          </AppText>
          <View className="mx-2 h-1 w-1 rounded-full bg-text-muted-v2" />
          <AppText variant="xs" className="text-text-muted-v2">
            {patternHasHolds(pattern)
              ? t(
                  exercise.holdsOptional
                    ? 'app.locale.breathing.holdsOptional'
                    : 'app.locale.breathing.withHolds',
                )
              : t('app.locale.breathing.noHolds')}
          </AppText>
        </View>

        <View className="mt-4 flex-row items-center">
          <AppPressable
            accessibilityRole="button"
            accessibilityLabel={t('app.locale.breathing.start')}
            onPress={onStart}
            className="flex-1 flex-row items-center justify-center rounded-full bg-primary-v2 py-3"
          >
            <AppIcon
              icon={Play}
              size={16}
              className="text-on-primary-v2"
              fill={palette.onPrimary}
            />
            <AppText
              variant="sm"
              className="ml-2 font-semibold text-on-primary-v2"
            >
              {t('app.locale.breathing.start')}
            </AppText>
          </AppPressable>
          <AppPressable
            accessibilityRole="button"
            accessibilityLabel={t('app.locale.breathing.customise')}
            onPress={onPress}
            className="ml-3 h-11 w-11 items-center justify-center rounded-full border border-primary-v2/30"
          >
            <AppIcon icon={ChevronRight} size={20} className="text-link-v2" />
          </AppPressable>
        </View>
        <AppText variant="xs" className="mt-2 text-text-muted-v2">
          {formatPattern(pattern)}
        </AppText>
      </AppCard>
    </AppPressable>
  );
}
