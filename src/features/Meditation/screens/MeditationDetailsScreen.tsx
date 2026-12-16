import {
  AMBIENT_SOUND_ICONS,
  MEDITATION_CATEGORY_ICONS,
  getMeditationById,
  getNarrator,
} from '../data';
import {
  AppAuthenticatedLayout,
  AppButton,
  AppCard,
  AppIcon,
  AppPressable,
  AppText,
} from '@/components';
import {
  ChevronRight,
  Clock3,
  Crown,
  Heart,
  Mic,
  Play,
  Sparkles,
} from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  MeditationArtwork,
  MeditationToneNote,
  AmbientSoundSheet,
} from '../components';
import React, { useState } from 'react';
import {
  useAmbientSound,
  useMeditationAccess,
  useMeditationFavorites,
} from '../hooks';

import type { MeditationStackParamList } from '../navigation/MeditationStackParamList';
import { MeditationRoutes } from '../navigation/MeditationRoutes';
import { View } from 'react-native';
import { useCalmPalette } from '@/features/CalmSpace/hooks/useCalmPalette';
import { useTranslation } from 'react-i18next';

type Props = NativeStackScreenProps<
  MeditationStackParamList,
  typeof MeditationRoutes.MeditationDetails
>;

export function MeditationDetailsScreen({ navigation, route }: Props) {
  const { t } = useTranslation();
  const palette = useCalmPalette();
  const meditation = getMeditationById(route.params.meditationId);
  const { isFavorite, toggleFavorite } = useMeditationFavorites();
  const { isLocked, requestAccess } = useMeditationAccess();
  const ambient = useAmbientSound({ active: false });
  const [ambientSheet, setAmbientSheet] = useState(false);

  if (!meditation) {
    return null;
  }

  const narrator = getNarrator(meditation.narratorId);
  const favorite = isFavorite(meditation.id);
  const locked = isLocked(meditation);
  const CategoryIcon = MEDITATION_CATEGORY_ICONS[meditation.category];

  const start = () => {
    if (locked) {
      requestAccess();
      return;
    }
    navigation.navigate(MeditationRoutes.MeditationPlayer, {
      meditationId: meditation.id,
    });
  };

  return (
    <AppAuthenticatedLayout keyboard={false}>
      <View className="mt-4 overflow-hidden rounded-[28px] border border-primary-v2/30">
        <View className="h-[280px]">
          <MeditationArtwork
            style={meditation.artwork}
            className="h-full w-full"
          />
          <View
            pointerEvents="none"
            className="absolute inset-x-0 bottom-0 h-32 bg-background-v2/70"
          />
          {meditation.premium && (
            <View className="absolute left-4 top-4 flex-row items-center rounded-full bg-background-v2/85 px-3 py-1.5">
              <AppIcon icon={Crown} size={14} className="text-link-v2" />
              <AppText
                variant="xs"
                className="ml-1.5 font-semibold text-link-v2"
              >
                {t('app.locale.premium.plan')}
              </AppText>
            </View>
          )}
          <AppPressable
            accessibilityRole="button"
            accessibilityLabel={t(
              favorite
                ? 'app.locale.meditation.removeFavorite'
                : 'app.locale.meditation.addFavorite',
            )}
            onPress={() => toggleFavorite(meditation.id)}
            className="absolute right-4 top-4 h-11 w-11 items-center justify-center rounded-full bg-background-v2/85"
          >
            <AppIcon
              icon={Heart}
              size={20}
              className={favorite ? 'text-rose-v2' : 'text-text-v2'}
              fill={favorite ? palette.rose : undefined}
            />
          </AppPressable>
          <View className="absolute inset-x-0 bottom-0 p-5">
            <View className="flex-row items-center">
              <View className="flex-row items-center rounded-full bg-primary-v2/20 px-2.5 py-1">
                <AppIcon
                  icon={CategoryIcon}
                  size={12}
                  className="text-link-v2"
                />
                <AppText variant="xs" className="ml-1 font-medium text-link-v2">
                  {t(`app.locale.meditation.category.${meditation.category}`)}
                </AppText>
              </View>
              <View className="ml-2 flex-row items-center">
                <AppIcon
                  icon={Clock3}
                  size={13}
                  className="text-text-muted-v2"
                />
                <AppText variant="xs" className="ml-1 text-text-muted-v2">
                  {t('app.locale.calm.minutesShort', {
                    count: meditation.durationMinutes,
                  })}
                </AppText>
              </View>
            </View>
            <AppText
              variant="3xl"
              className="mt-2 font-bold leading-9 text-text-v2"
            >
              {meditation.title}
            </AppText>
          </View>
        </View>
      </View>

      {meditation.audio.placeholder ? (
        <MeditationToneNote className="mt-4" />
      ) : (
        <View className="mt-4">
          <AppCard
            lockExempt
            className="flex-row items-center rounded-[22px] border border-primary-v2/25 bg-background-v2 p-4"
          >
            <View className="h-11 w-11 items-center justify-center rounded-[14px] bg-primary-v2/15">
              <AppIcon icon={Mic} size={22} className="text-link-v2" />
            </View>
            <View className="ml-3 flex-1">
              <AppText
                variant="xs"
                className="uppercase tracking-wider text-text-muted-v2"
              >
                {t('app.locale.meditation.narratedBy')}
              </AppText>
              <AppText variant="md" className="font-semibold text-text-v2">
                {narrator.name}
              </AppText>
              <AppText variant="xs" className="text-text-muted-v2">
                {narrator.tagline}
              </AppText>
            </View>
          </AppCard>
        </View>
      )}

      <View className="mt-4">
        <AppText variant="lg" className="font-semibold text-text-v2">
          {t('app.locale.meditation.about')}
        </AppText>
        <AppText variant="md" className="mt-2 leading-7 text-text-muted-v2">
          {meditation.description}
        </AppText>
      </View>

      <View className="mt-5">
        <AppCard
          lockExempt
          decorated
          className="overflow-hidden rounded-[24px] border border-primary-v2/25 bg-background-v2 p-4"
        >
          <View className="flex-row items-center">
            <AppIcon icon={Sparkles} size={18} className="text-link-v2" />
            <AppText variant="md" className="ml-2 font-semibold text-text-v2">
              {t('app.locale.meditation.whatToExpect')}
            </AppText>
          </View>
          <View className="mt-3 gap-2.5">
            {meditation.whatToExpect.map((item, index) => (
              <View key={item} className="flex-row">
                <View className="mt-0.5 h-6 w-6 items-center justify-center rounded-full bg-primary-v2/15">
                  <AppText variant="xs" className="font-bold text-link-v2">
                    {index + 1}
                  </AppText>
                </View>
                <AppText
                  variant="sm"
                  className="ml-3 flex-1 leading-6 text-text-v2"
                >
                  {item}
                </AppText>
              </View>
            ))}
          </View>
        </AppCard>
      </View>

      <View className="mt-4">
        <AppPressable
          accessibilityRole="button"
          accessibilityLabel={t('app.locale.meditation.ambient.title')}
          onPress={() => setAmbientSheet(true)}
        >
          <AppCard
            lockExempt
            className="flex-row items-center rounded-[22px] border border-primary-v2/25 bg-background-v2 p-4"
          >
            <View className="h-11 w-11 items-center justify-center rounded-[14px] bg-primary-v2/15">
              <AppIcon
                icon={AMBIENT_SOUND_ICONS[ambient.soundId]}
                size={22}
                className="text-link-v2"
              />
            </View>
            <View className="ml-3 flex-1">
              <AppText
                variant="xs"
                className="uppercase tracking-wider text-text-muted-v2"
              >
                {t('app.locale.meditation.ambient.backgroundSound')}
              </AppText>
              <AppText variant="md" className="font-semibold text-text-v2">
                {t(`app.locale.meditation.ambient.${ambient.soundId}`)}
              </AppText>
            </View>
            <AppIcon
              icon={ChevronRight}
              size={20}
              className="text-text-muted-v2"
            />
          </AppCard>
        </AppPressable>
      </View>

      <View className="mb-6 mt-6">
        <AppButton
          title={t(
            locked
              ? 'app.locale.meditation.unlockToStart'
              : 'app.locale.meditation.startMeditation',
          )}
          size="lg"
          fullWidth
          leftIcon={locked ? Crown : Play}
          rightIcon={ChevronRight}
          className="rounded-full bg-primary-v2 py-4"
          onPress={start}
        />
      </View>

      <AmbientSoundSheet
        visible={ambientSheet}
        onClose={() => setAmbientSheet(false)}
        selectedId={ambient.soundId}
        onSelect={ambient.select}
        volume={ambient.volume}
        onVolumeChange={ambient.setVolume}
        previewingId={ambient.previewingId}
        onPreview={ambient.preview}
        onStopPreview={ambient.stopPreview}
      />
    </AppAuthenticatedLayout>
  );
}
