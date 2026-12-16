import { AppIcon, AppPressable, AppText } from '@/components';
import { ScrollView, View } from 'react-native';

import { History } from 'lucide-react-native';
import type { Meditation } from '../types';
import { MeditationArtwork } from './MeditationArtwork';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface RecentlyPlayedRowProps {
  meditations: Meditation[];
  getProgress(id: string): number;
  onPress(meditation: Meditation): void;
}

export function RecentlyPlayedRow({
  meditations,
  getProgress,
  onPress,
}: RecentlyPlayedRowProps) {
  const { t } = useTranslation();
  if (meditations.length === 0) {
    return null;
  }

  return (
    <View>
      <View className="mb-3 flex-row items-center">
        <AppIcon icon={History} size={16} className="text-link-v2" />
        <AppText variant="md" className="ml-2 font-semibold text-text-v2">
          {t('app.locale.meditation.recentlyPlayed')}
        </AppText>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="pr-4"
      >
        {meditations.map(meditation => {
          const progress = getProgress(meditation.id);
          return (
            <AppPressable
              key={meditation.id}
              accessibilityRole="button"
              accessibilityLabel={meditation.title}
              onPress={() => onPress(meditation)}
              className="mr-3 w-[132px]"
            >
              <View className="h-[96px] w-full overflow-hidden rounded-[18px] border border-primary-v2/25">
                <MeditationArtwork
                  style={meditation.artwork}
                  className="h-full w-full"
                />
                {progress > 0.01 && (
                  <View className="absolute inset-x-0 bottom-0 h-1 bg-background-v2/60">
                    <View
                      className="h-full bg-primary-v2"
                      style={{ width: `${Math.round(progress * 100)}%` }}
                    />
                  </View>
                )}
              </View>
              <AppText
                variant="sm"
                className="mt-2 font-medium text-text-v2"
                numberOfLines={2}
              >
                {meditation.title}
              </AppText>
              <AppText variant="xs" className="text-text-muted-v2">
                {t('app.locale.calm.minutesShort', {
                  count: meditation.durationMinutes,
                })}
              </AppText>
            </AppPressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
