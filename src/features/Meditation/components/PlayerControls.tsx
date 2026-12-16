import {
  AppBottomSheet,
  AppIcon,
  AppPressable,
  AppSlider,
  AppText,
} from '@/components';
import { Check, Volume1, Volume2, VolumeX } from 'lucide-react-native';
import { PLAYBACK_RATES, PlaybackRate } from '../types';

import React from 'react';
import { View } from 'react-native';
import { cn } from '@/utils';
import { formatClock } from '@/features/CalmSpace/constants';
import { useTranslation } from 'react-i18next';

interface PlayerSeekBarProps {
  position: number;
  duration: number;
  disabled?: boolean;
  onSlidingStart(): void;
  onValueChange(value: number): void;
  onSlidingComplete(value: number): void;
}

export function PlayerSeekBar({
  position,
  duration,
  disabled,
  onSlidingStart,
  onValueChange,
  onSlidingComplete,
}: PlayerSeekBarProps) {
  const { t } = useTranslation();
  return (
    <View>
      <AppSlider
        value={position}
        minimumValue={0}
        maximumValue={Math.max(duration, 1)}
        disabled={disabled || duration <= 0}
        onSlidingStart={onSlidingStart}
        onValueChange={onValueChange}
        onSlidingComplete={onSlidingComplete}
        accessibilityLabel={t('app.locale.meditation.player.seek')}
      />
      <View className="flex-row justify-between">
        <AppText variant="xs" className="text-text-muted-v2">
          {formatClock(position)}
        </AppText>
        <AppText variant="xs" className="text-text-muted-v2">
          -{formatClock(Math.max(0, duration - position))}
        </AppText>
      </View>
    </View>
  );
}

interface PlaybackSpeedSheetProps {
  visible: boolean;
  onClose(): void;
  value: PlaybackRate;
  onChange(rate: PlaybackRate): void;
}

export function PlaybackSpeedSheet({
  visible,
  onClose,
  value,
  onChange,
}: PlaybackSpeedSheetProps) {
  const { t } = useTranslation();
  return (
    <AppBottomSheet
      visible={visible}
      onClose={onClose}
      title={t('app.locale.meditation.player.speed')}
      subtitle={t('app.locale.meditation.player.speedHint')}
    >
      <View className="gap-2">
        {PLAYBACK_RATES.map(rate => {
          const selected = rate === value;
          return (
            <AppPressable
              key={rate}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              onPress={() => {
                onChange(rate);
                onClose();
              }}
              className={cn(
                'flex-row items-center justify-between rounded-2xl border px-4 py-3.5',
                selected
                  ? 'border-primary-v2 bg-primary-v2/15'
                  : 'border-primary-v2/25 bg-background-v2',
              )}
            >
              <AppText
                variant="md"
                className={cn(
                  'font-semibold',
                  selected ? 'text-link-v2' : 'text-text-v2',
                )}
              >
                {rate === 1
                  ? t('app.locale.meditation.player.speedNormal')
                  : `${rate}×`}
              </AppText>
              {selected && (
                <AppIcon icon={Check} size={20} className="text-link-v2" />
              )}
            </AppPressable>
          );
        })}
      </View>
    </AppBottomSheet>
  );
}

interface VolumeSheetProps {
  visible: boolean;
  onClose(): void;
  narrationVolume: number;
  onNarrationVolumeChange(value: number): void;
  ambientVolume: number;
  onAmbientVolumeChange(value: number): void;
  ambientEnabled: boolean;
}

export function VolumeSheet({
  visible,
  onClose,
  narrationVolume,
  onNarrationVolumeChange,
  ambientVolume,
  onAmbientVolumeChange,
  ambientEnabled,
}: VolumeSheetProps) {
  const { t } = useTranslation();
  const volumeIcon = (value: number) =>
    value <= 0 ? VolumeX : value < 0.5 ? Volume1 : Volume2;

  return (
    <AppBottomSheet
      visible={visible}
      onClose={onClose}
      title={t('app.locale.meditation.player.volume')}
    >
      <View className="rounded-2xl border border-primary-v2/20 bg-background-v2 px-4 py-3">
        <View className="flex-row items-center">
          <AppIcon
            icon={volumeIcon(narrationVolume)}
            size={18}
            className="text-link-v2"
          />
          <AppText
            variant="sm"
            className="ml-2 flex-1 font-semibold text-text-v2"
          >
            {t('app.locale.meditation.player.narrationVolume')}
          </AppText>
          <AppText variant="xs" className="text-text-muted-v2">
            {Math.round(narrationVolume * 100)}%
          </AppText>
        </View>
        <AppSlider
          value={narrationVolume}
          onValueChange={onNarrationVolumeChange}
          accessibilityLabel={t('app.locale.meditation.player.narrationVolume')}
        />
      </View>

      <View
        className={cn(
          'mt-3 rounded-2xl border border-primary-v2/20 bg-background-v2 px-4 py-3',
          !ambientEnabled && 'opacity-50',
        )}
      >
        <View className="flex-row items-center">
          <AppIcon
            icon={volumeIcon(ambientVolume)}
            size={18}
            className="text-link-v2"
          />
          <AppText
            variant="sm"
            className="ml-2 flex-1 font-semibold text-text-v2"
          >
            {t('app.locale.meditation.ambient.volume')}
          </AppText>
          <AppText variant="xs" className="text-text-muted-v2">
            {Math.round(ambientVolume * 100)}%
          </AppText>
        </View>
        <AppSlider
          value={ambientVolume}
          disabled={!ambientEnabled}
          onValueChange={onAmbientVolumeChange}
          accessibilityLabel={t('app.locale.meditation.ambient.volume')}
        />
        {!ambientEnabled && (
          <AppText variant="xs" className="text-text-muted-v2">
            {t('app.locale.meditation.player.ambientOffHint')}
          </AppText>
        )}
      </View>
    </AppBottomSheet>
  );
}
