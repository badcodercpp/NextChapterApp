import { POST_SESSION_MOODS, PostSessionMood } from '../types';

import { AppCard } from '@/components/foundation/AppCard';
import { AppPressable } from '@/components/foundation/AppPressable';
import { AppText } from '@/components/foundation/AppText';
import { POST_SESSION_MOOD_EMOJI } from '../constants';
import React from 'react';
import { View } from 'react-native';
import { cn } from '@/utils';
import { useTranslation } from 'react-i18next';

interface MoodCheckInProps {
  value?: PostSessionMood;
  onChange(mood: PostSessionMood): void;
}

export function MoodCheckIn({ value, onChange }: MoodCheckInProps) {
  const { t } = useTranslation();
  const rows: PostSessionMood[][] = [];
  for (let index = 0; index < POST_SESSION_MOODS.length; index += 2) {
    rows.push(POST_SESSION_MOODS.slice(index, index + 2));
  }

  return (
    <AppCard
      lockExempt
      className="rounded-[24px] border border-primary-v2/25 bg-background-v2 p-4"
    >
      <AppText variant="md" className="font-semibold text-text-v2">
        {t('app.locale.calm.moodCheckIn.title')}
      </AppText>
      <AppText variant="xs" className="mt-1 text-text-muted-v2">
        {t('app.locale.calm.moodCheckIn.optional')}
      </AppText>

      <View className="mt-3 gap-2">
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} className="flex-row gap-2">
            {row.map(mood => {
              const selected = value === mood;
              return (
                <AppPressable
                  key={mood}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  onPress={() => onChange(mood)}
                  className={cn(
                    'min-h-11 flex-1 flex-row items-center justify-center rounded-full border px-2.5 py-2',
                    selected
                      ? 'border-primary-v2 bg-primary-v2/20'
                      : 'border-primary-v2/25 bg-surface-v2',
                  )}
                >
                  <AppText variant="sm">
                    {POST_SESSION_MOOD_EMOJI[mood]}
                  </AppText>
                  <AppText
                    variant="xs"
                    numberOfLines={1}
                    className={cn(
                      'ml-1.5 flex-shrink font-medium',
                      selected ? 'text-link-v2' : 'text-text-v2',
                    )}
                  >
                    {t(`app.locale.calm.moodCheckIn.${mood}`)}
                  </AppText>
                </AppPressable>
              );
            })}
          </View>
        ))}
      </View>
    </AppCard>
  );
}
