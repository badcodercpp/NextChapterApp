import { AppCard, AppIcon, AppPressable, AppText } from '@/components';
import { Clock3, Crown, Heart, Play } from 'lucide-react-native';

import { MEDITATION_CATEGORY_ICONS } from '../data';
import type { Meditation } from '../types';
import { MeditationArtwork } from './MeditationArtwork';
import React from 'react';
import { View } from 'react-native';
import { cn } from '@/utils';
import { useCalmPalette } from '@/features/CalmSpace/hooks/useCalmPalette';
import { useTranslation } from 'react-i18next';

interface MeditationCardProps {
  meditation: Meditation;
  favorite: boolean;
  /** 0 → 1 playback progress for a previously started session. */
  progress?: number;
  locked?: boolean;
  onPress(): void;
  onPlay(): void;
  onToggleFavorite(): void;
}

export function MeditationCard({
  meditation,
  favorite,
  progress = 0,
  locked = false,
  onPress,
  onPlay,
  onToggleFavorite,
}: MeditationCardProps) {
  const { t } = useTranslation();
  const palette = useCalmPalette();
  const CategoryIcon = MEDITATION_CATEGORY_ICONS[meditation.category];
  const started = progress > 0.01 && progress < 0.98;

  return (
    <AppPressable
      accessibilityRole="button"
      accessibilityLabel={meditation.title}
      onPress={onPress}
    >
      <AppCard
        lockExempt
        className="flex-row overflow-hidden rounded-[24px] border border-primary-v2/25 bg-background-v2 p-3"
      >
        <View className="relative h-[108px] w-[96px] overflow-hidden rounded-[18px]">
          <MeditationArtwork
            style={meditation.artwork}
            className="h-full w-full"
          />
          {meditation.premium && (
            <View className="absolute left-2 top-2 h-6 w-6 items-center justify-center rounded-full bg-background-v2/80">
              <AppIcon icon={Crown} size={13} className="text-link-v2" />
            </View>
          )}
          <AppPressable
            accessibilityRole="button"
            accessibilityLabel={t('app.locale.meditation.player.play')}
            onPress={onPlay}
            hitSlop={6}
            className="absolute bottom-2 right-2 h-9 w-9 items-center justify-center rounded-full bg-primary-v2"
          >
            <AppIcon
              icon={Play}
              size={16}
              className="text-on-primary-v2"
              fill={palette.onPrimary}
            />
          </AppPressable>
        </View>

        <View className="ml-3 flex-1 justify-between py-0.5">
          <View>
            <View className="flex-row items-start">
              <AppText
                variant="md"
                className="flex-1 font-semibold leading-6 text-text-v2"
                numberOfLines={2}
              >
                {meditation.title}
              </AppText>
              <AppPressable
                accessibilityRole="button"
                accessibilityLabel={t(
                  favorite
                    ? 'app.locale.meditation.removeFavorite'
                    : 'app.locale.meditation.addFavorite',
                )}
                accessibilityState={{ selected: favorite }}
                onPress={onToggleFavorite}
                hitSlop={8}
                className="ml-2 h-8 w-8 items-center justify-center rounded-full bg-primary-v2/10"
              >
                <AppIcon
                  icon={Heart}
                  size={16}
                  className={favorite ? 'text-rose-v2' : 'text-text-muted-v2'}
                  fill={favorite ? palette.rose : undefined}
                />
              </AppPressable>
            </View>
            <AppText
              variant="xs"
              className="mt-1 leading-4 text-text-muted-v2"
              numberOfLines={2}
            >
              {meditation.description}
            </AppText>
          </View>

          <View className="mt-2 flex-row items-center">
            <View className="flex-row items-center rounded-full bg-primary-v2/10 px-2 py-1">
              <AppIcon icon={CategoryIcon} size={12} className="text-link-v2" />
              <AppText
                variant="xs"
                className="ml-1 text-link-v2"
                numberOfLines={1}
              >
                {t(`app.locale.meditation.category.${meditation.category}`)}
              </AppText>
            </View>
            <View className="ml-2 flex-row items-center">
              <AppIcon icon={Clock3} size={12} className="text-text-muted-v2" />
              <AppText variant="xs" className="ml-1 text-text-muted-v2">
                {t('app.locale.calm.minutesShort', {
                  count: meditation.durationMinutes,
                })}
              </AppText>
            </View>
            {locked && (
              <AppText
                variant="xs"
                className="ml-auto font-semibold text-link-v2"
              >
                {t('app.locale.premium.plan')}
              </AppText>
            )}
          </View>

          {started && (
            <View className="mt-2 h-1.5 overflow-hidden rounded-full bg-primary-v2/15">
              <View
                className={cn('h-full rounded-full bg-primary-v2')}
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </View>
          )}
        </View>
      </AppCard>
    </AppPressable>
  );
}
