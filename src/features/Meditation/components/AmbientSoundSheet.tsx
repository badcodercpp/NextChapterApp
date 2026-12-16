import { AMBIENT_SOUNDS, AMBIENT_SOUND_ICONS } from '../data';
import {
  AppBottomSheet,
  AppIcon,
  AppPressable,
  AppSlider,
  AppText,
} from '@/components';
import { Check, Pause, Play, Volume1 } from 'lucide-react-native';

import type { AmbientSoundId } from '../types';
import React from 'react';
import { View } from 'react-native';
import { cn } from '@/utils';
import { useTranslation } from 'react-i18next';

interface AmbientSoundSheetProps {
  visible: boolean;
  onClose(): void;
  selectedId: AmbientSoundId;
  onSelect(id: AmbientSoundId): void;
  volume: number;
  onVolumeChange(value: number): void;
  previewingId: AmbientSoundId | null;
  onPreview(id: AmbientSoundId): void;
  onStopPreview(): void;
}

export function AmbientSoundSheet({
  visible,
  onClose,
  selectedId,
  onSelect,
  volume,
  onVolumeChange,
  previewingId,
  onPreview,
  onStopPreview,
}: AmbientSoundSheetProps) {
  const { t } = useTranslation();

  const handleClose = () => {
    onStopPreview();
    onClose();
  };

  return (
    <AppBottomSheet
      visible={visible}
      onClose={handleClose}
      title={t('app.locale.meditation.ambient.title')}
      subtitle={t('app.locale.meditation.ambient.subtitle')}
    >
      <View className="gap-2">
        {AMBIENT_SOUNDS.map(sound => {
          const available = sound.id === 'silence' || !!sound.source;
          const selected = selectedId === sound.id;
          const previewing = previewingId === sound.id;
          return (
            <AppPressable
              key={sound.id}
              accessibilityRole="radio"
              accessibilityState={{ selected, disabled: !available }}
              disabled={!available}
              onPress={() => onSelect(sound.id)}
              className={cn(
                'flex-row items-center rounded-2xl border px-3 py-3',
                selected
                  ? 'border-primary-v2 bg-primary-v2/15'
                  : 'border-primary-v2/25 bg-background-v2',
              )}
            >
              <View
                className={cn(
                  'h-10 w-10 items-center justify-center rounded-xl',
                  selected ? 'bg-primary-v2' : 'bg-primary-v2/15',
                )}
              >
                <AppIcon
                  icon={AMBIENT_SOUND_ICONS[sound.id]}
                  size={20}
                  className={selected ? 'text-on-primary-v2' : 'text-link-v2'}
                />
              </View>
              <View className="ml-3 flex-1">
                <AppText variant="md" className="font-semibold text-text-v2">
                  {t(`app.locale.meditation.ambient.${sound.id}`)}
                </AppText>
                {!available && (
                  <AppText variant="xs" className="text-text-muted-v2">
                    {t('app.locale.meditation.ambient.unavailable')}
                  </AppText>
                )}
              </View>
              {sound.source ? (
                <AppPressable
                  accessibilityRole="button"
                  accessibilityLabel={t(
                    previewing
                      ? 'app.locale.meditation.ambient.stopPreview'
                      : 'app.locale.meditation.ambient.preview',
                  )}
                  onPress={() =>
                    previewing ? onStopPreview() : onPreview(sound.id)
                  }
                  hitSlop={6}
                  className="mr-2 h-9 w-9 items-center justify-center rounded-full border border-primary-v2/30"
                >
                  <AppIcon
                    icon={previewing ? Pause : Play}
                    size={14}
                    className="text-link-v2"
                  />
                </AppPressable>
              ) : null}
              {selected && (
                <AppIcon icon={Check} size={20} className="text-link-v2" />
              )}
            </AppPressable>
          );
        })}
      </View>

      <View className="mt-5 rounded-2xl border border-primary-v2/20 bg-background-v2 px-4 py-3">
        <View className="flex-row items-center">
          <AppIcon icon={Volume1} size={18} className="text-link-v2" />
          <AppText
            variant="sm"
            className="ml-2 flex-1 font-semibold text-text-v2"
          >
            {t('app.locale.meditation.ambient.volume')}
          </AppText>
          <AppText variant="xs" className="text-text-muted-v2">
            {Math.round(volume * 100)}%
          </AppText>
        </View>
        <AppSlider
          value={volume}
          onValueChange={onVolumeChange}
          accessibilityLabel={t('app.locale.meditation.ambient.volume')}
        />
      </View>
    </AppBottomSheet>
  );
}
