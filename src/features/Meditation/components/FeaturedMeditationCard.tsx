import { AppCard, AppIcon, AppPressable, AppText } from '@/components';
import { Clock3, Heart, Play, Sparkles } from 'lucide-react-native';

import type { Meditation } from '../types';
import { MeditationArtwork } from './MeditationArtwork';
import React from 'react';
import { View } from 'react-native';
import { getNarrator } from '../data';
import { useCalmPalette } from '@/features/CalmSpace/hooks/useCalmPalette';
import { useTranslation } from 'react-i18next';

interface FeaturedMeditationCardProps {
  meditation: Meditation;
  favorite: boolean;
  onPress(): void;
  onPlay(): void;
  onToggleFavorite(): void;
}

export function FeaturedMeditationCard({
  meditation,
  favorite,
  onPress,
  onPlay,
  onToggleFavorite,
}: FeaturedMeditationCardProps) {
  const { t } = useTranslation();
  const palette = useCalmPalette();
  const narrator = getNarrator(meditation.narratorId);

  return (
    <AppPressable
      accessibilityRole="button"
      accessibilityLabel={`${t('app.locale.meditation.featured')}, ${
        meditation.title
      }`}
      onPress={onPress}
    >
      <AppCard
        lockExempt
        className="overflow-hidden rounded-[28px] border border-primary-v2/35 bg-background-v2 p-0"
      >
        <View className="h-[190px]">
          <MeditationArtwork
            style={meditation.artwork}
            className="h-full w-full"
          />
          <View
            pointerEvents="none"
            className="absolute inset-x-0 bottom-0 h-24 bg-background-v2/60"
          />
          <View className="absolute left-4 top-4 flex-row items-center rounded-full bg-background-v2/80 px-3 py-1.5">
            <AppIcon icon={Sparkles} size={14} className="text-link-v2" />
            <AppText variant="xs" className="ml-1.5 font-semibold text-link-v2">
              {t('app.locale.meditation.featured')}
            </AppText>
          </View>
          <AppPressable
            accessibilityRole="button"
            accessibilityLabel={t(
              favorite
                ? 'app.locale.meditation.removeFavorite'
                : 'app.locale.meditation.addFavorite',
            )}
            onPress={onToggleFavorite}
            hitSlop={8}
            className="absolute right-4 top-4 h-10 w-10 items-center justify-center rounded-full bg-background-v2/80"
          >
            <AppIcon
              icon={Heart}
              size={18}
              className={favorite ? 'text-rose-v2' : 'text-text-v2'}
              fill={favorite ? palette.rose : undefined}
            />
          </AppPressable>
        </View>

        <View className="flex-row items-end p-4">
          <View className="flex-1 pr-3">
            <AppText
              variant="xl"
              className="font-bold text-text-v2"
              numberOfLines={2}
            >
              {meditation.title}
            </AppText>
            <AppText
              variant="sm"
              className="mt-1 leading-5 text-text-muted-v2"
              numberOfLines={2}
            >
              {meditation.description}
            </AppText>
            <View className="mt-3 flex-row items-center">
              <AppIcon icon={Clock3} size={14} className="text-text-muted-v2" />
              <AppText variant="xs" className="ml-1 text-text-muted-v2">
                {t('app.locale.calm.minutesShort', {
                  count: meditation.durationMinutes,
                })}
              </AppText>
              <View className="mx-2 h-1 w-1 rounded-full bg-text-muted-v2" />
              <AppText variant="xs" className="text-text-muted-v2">
                {narrator.name}
              </AppText>
            </View>
          </View>
          <AppPressable
            accessibilityRole="button"
            accessibilityLabel={t('app.locale.meditation.player.play')}
            onPress={onPlay}
            className="h-14 w-14 items-center justify-center rounded-full bg-primary-v2"
          >
            <AppIcon
              icon={Play}
              size={24}
              className="text-on-primary-v2"
              fill={palette.onPrimary}
            />
          </AppPressable>
        </View>
      </AppCard>
    </AppPressable>
  );
}
