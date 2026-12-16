import {
  AMBIENT_SOUND_ICONS,
  getMeditationById,
  getNarrator,
  MEDITATIONS,
} from '../data';
import {
  AmbientSoundSheet,
  MeditationArtwork,
  MeditationToneNote,
  PlaybackSpeedSheet,
  PlayerArtwork,
  PlayerSeekBar,
  VolumeSheet,
} from '../components';
import {
  AppConfirmModal,
  AppIcon,
  AppPressable,
  AppScreen,
  AppText,
} from '@/components';
import {
  ChevronDown,
  CircleStop,
  Gauge,
  Heart,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import {
  useAmbientSound,
  useMeditationFavorites,
  useMeditationPlayer,
} from '../hooks';

import type { MeditationStackParamList } from '../navigation/MeditationStackParamList';
import { MeditationRoutes } from '../navigation/MeditationRoutes';
import { useCalmPalette } from '@/features/CalmSpace/hooks/useCalmPalette';
import { useTranslation } from 'react-i18next';

type Props = NativeStackScreenProps<
  MeditationStackParamList,
  typeof MeditationRoutes.MeditationPlayer
>;

export function MeditationPlayerScreen({ navigation, route }: Props) {
  const meditation = getMeditationById(route.params.meditationId);
  if (!meditation) {
    return null;
  }
  return <Player navigation={navigation} meditation={meditation} />;
}

function Player({
  navigation,
  meditation,
}: {
  navigation: Props['navigation'];
  meditation: NonNullable<ReturnType<typeof getMeditationById>>;
}) {
  const { t } = useTranslation();
  const palette = useCalmPalette();
  const { width, height } = useWindowDimensions();
  const { isFavorite, toggleFavorite } = useMeditationFavorites();
  const [speedSheet, setSpeedSheet] = useState(false);
  const [volumeSheet, setVolumeSheet] = useState(false);
  const [ambientSheet, setAmbientSheet] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);

  const player = useMeditationPlayer({
    meditation,
    onComplete: useCallback(
      result => {
        navigation.replace(MeditationRoutes.MeditationComplete, {
          sessionId: result.sessionId,
          meditationId: meditation.id,
          listenedSeconds: result.listenedSeconds,
          completed: result.completed,
        });
      },
      [navigation, meditation.id],
    ),
  });

  const ambient = useAmbientSound({ active: player.isPlaying });
  const narrator = getNarrator(meditation.narratorId);
  const favorite = isFavorite(meditation.id);
  const ambientOn = ambient.soundId !== 'silence';
  const currentIndex = MEDITATIONS.findIndex(item => item.id === meditation.id);
  const nextMeditation =
    MEDITATIONS[(currentIndex + 1 + MEDITATIONS.length) % MEDITATIONS.length];
  const artworkSize = Math.min(width - 80, height * 0.31, 320);

  const minimise = () => {
    // Progress is persisted by the hook on unmount; leaving keeps the resume point.
    navigation.goBack();
  };

  return (
    <AppScreen safeArea={false} safeTop safeBottom className="bg-background-v2">
      <View pointerEvents="none" className="absolute inset-0 bg-primary-v2/5" />
      <View
        pointerEvents="none"
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary-v2/10"
      />
      <View
        pointerEvents="none"
        className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-primary-v2/10"
      />

      <View style={styles.screen}>
        <View style={styles.header}>
          <AppPressable
            accessibilityRole="button"
            accessibilityLabel={t('app.locale.meditation.player.minimize')}
            onPress={minimise}
            className="h-11 w-11 items-center justify-center rounded-full bg-background-v2/70"
          >
            <AppIcon icon={ChevronDown} size={24} className="text-text-v2" />
          </AppPressable>
          <View style={styles.headerActions}>
            <AppPressable
              accessibilityRole="button"
              accessibilityLabel={t(
                favorite
                  ? 'app.locale.meditation.removeFavorite'
                  : 'app.locale.meditation.addFavorite',
              )}
              onPress={() => toggleFavorite(meditation.id)}
              className="h-11 w-11 items-center justify-center rounded-full bg-background-v2/70"
            >
              <AppIcon
                icon={Heart}
                size={21}
                className={favorite ? 'text-rose-v2' : 'text-text-v2'}
                fill={favorite ? palette.rose : undefined}
              />
            </AppPressable>
            <AppText
              variant="xs"
              className="ml-3 uppercase tracking-widest text-text-muted-v2"
            >
              {t('app.locale.meditation.player.nowPlaying')}
            </AppText>
          </View>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.artworkSection}>
            <PlayerArtwork
              style={meditation.artwork}
              playing={player.isPlaying}
              size={artworkSize}
            />
            <AppText
              variant="2xl"
              className="mt-5 text-center font-bold leading-8 text-text-v2"
              numberOfLines={2}
            >
              {meditation.title}
            </AppText>
            <AppText
              variant="sm"
              className="mt-2 text-center text-text-muted-v2"
              numberOfLines={1}
            >
              {t(`app.locale.meditation.category.${meditation.category}`)} ·{' '}
              {t('app.locale.calm.minutesShort', {
                count: meditation.durationMinutes,
              })}
            </AppText>
            {meditation.audio.placeholder ? (
              <MeditationToneNote className="mt-2" />
            ) : (
              <AppText
                variant="xs"
                className="mt-1 text-center text-text-muted-v2"
                numberOfLines={1}
              >
                {t('app.locale.meditation.narratedBy')} {narrator.name}
              </AppText>
            )}
            {player.hasError && (
              <AppText variant="sm" className="mt-3 text-center text-error">
                {t('app.locale.meditation.player.loadError')}
              </AppText>
            )}
          </View>

          <View style={styles.playbackSection}>
            <PlayerSeekBar
              position={player.position}
              duration={player.duration}
              disabled={player.isLoading}
              onSlidingStart={player.beginScrub}
              onValueChange={player.scrub}
              onSlidingComplete={player.endScrub}
            />

            <View style={styles.transportRow}>
              <AppPressable
                accessibilityRole="button"
                accessibilityLabel={t('app.locale.meditation.player.speed')}
                onPress={() => setSpeedSheet(true)}
                className="h-11 min-w-[50px] flex-row items-center justify-center rounded-2xl bg-background-v2/70 px-2"
              >
                <AppText variant="xs" className="font-semibold text-link-v2">
                  {player.rate}×
                </AppText>
              </AppPressable>

              <AppPressable
                accessibilityRole="button"
                accessibilityLabel={t('app.locale.meditation.player.rewind')}
                onPress={player.skipBack}
                disabled={player.isLoading}
                className="h-12 w-12 items-center justify-center rounded-full"
              >
                <AppIcon icon={RotateCcw} size={27} className="text-text-v2" />
                <AppText
                  variant="xs"
                  className="absolute mt-1 text-[9px] font-bold text-text-v2"
                >
                  {player.skipSeconds}
                </AppText>
              </AppPressable>

              <AppPressable
                accessibilityRole="button"
                accessibilityLabel={t(
                  player.isPlaying
                    ? 'app.locale.meditation.player.pause'
                    : 'app.locale.meditation.player.play',
                )}
                onPress={player.toggle}
                disabled={player.isLoading || player.hasError}
                className="h-[72px] w-[72px] items-center justify-center rounded-full bg-primary-v2"
              >
                {player.isLoading ? (
                  <ActivityIndicator color={palette.onPrimary} />
                ) : (
                  <AppIcon
                    icon={player.isPlaying ? Pause : Play}
                    size={31}
                    className="text-on-primary-v2"
                    fill={palette.onPrimary}
                  />
                )}
              </AppPressable>

              <AppPressable
                accessibilityRole="button"
                accessibilityLabel={t('app.locale.meditation.player.forward')}
                onPress={player.skipForward}
                disabled={player.isLoading}
                className="h-12 w-12 items-center justify-center rounded-full"
              >
                <AppIcon icon={RotateCw} size={27} className="text-text-v2" />
                <AppText
                  variant="xs"
                  className="absolute mt-1 text-[9px] font-bold text-text-v2"
                >
                  {player.skipSeconds}
                </AppText>
              </AppPressable>

              <AppPressable
                accessibilityRole="button"
                accessibilityLabel={t('app.locale.meditation.player.volume')}
                onPress={() => setVolumeSheet(true)}
                className="h-11 min-w-[50px] items-center justify-center rounded-2xl bg-background-v2/70"
              >
                <AppIcon
                  icon={player.volume <= 0 ? VolumeX : Volume2}
                  size={18}
                  className="text-link-v2"
                />
              </AppPressable>
            </View>
          </View>

          <View
            className="flex-row items-stretch justify-between rounded-[24px] bg-primary-v2/10 p-1.5"
            style={styles.quickActions}
          >
            <AppPressable
              accessibilityRole="button"
              accessibilityState={{ selected: ambientOn }}
              accessibilityLabel={t('app.locale.meditation.ambient.title')}
              onPress={() => setAmbientSheet(true)}
              className="flex-1 items-center justify-center rounded-2xl px-1 py-3"
            >
              <AppIcon
                icon={AMBIENT_SOUND_ICONS[ambient.soundId]}
                size={21}
                className={ambientOn ? 'text-link-v2' : 'text-text-v2'}
              />
              <AppText
                variant="xs"
                className="mt-2 text-center text-text-muted-v2"
                numberOfLines={2}
              >
                {t('app.locale.meditation.ambient.title')}
              </AppText>
            </AppPressable>

            <AppPressable
              accessibilityRole="button"
              accessibilityLabel={t('app.locale.meditation.player.speed')}
              onPress={() => setSpeedSheet(true)}
              className="flex-1 items-center justify-center rounded-2xl px-1 py-3"
            >
              <AppIcon icon={Gauge} size={21} className="text-text-v2" />
              <AppText
                variant="xs"
                className="mt-2 text-center text-text-muted-v2"
                numberOfLines={2}
              >
                {t('app.locale.meditation.player.speed')}
              </AppText>
            </AppPressable>

            <AppPressable
              accessibilityRole="button"
              accessibilityLabel={t('app.locale.meditation.player.volume')}
              onPress={() => setVolumeSheet(true)}
              className="flex-1 items-center justify-center rounded-2xl px-1 py-3"
            >
              <AppIcon
                icon={SlidersHorizontal}
                size={21}
                className="text-text-v2"
              />
              <AppText
                variant="xs"
                className="mt-2 text-center text-text-muted-v2"
                numberOfLines={2}
              >
                {t('app.locale.meditation.player.volume')}
              </AppText>
            </AppPressable>

            <AppPressable
              accessibilityRole="button"
              accessibilityLabel={t('app.locale.meditation.player.endSession')}
              onPress={() => setConfirmEnd(true)}
              className="flex-1 items-center justify-center rounded-2xl px-1 py-3"
            >
              <AppIcon icon={CircleStop} size={21} className="text-text-v2" />
              <AppText
                variant="xs"
                className="mt-2 text-center text-text-muted-v2"
                numberOfLines={2}
              >
                {t('app.locale.meditation.player.endSession')}
              </AppText>
            </AppPressable>
          </View>

          <AppPressable
            accessibilityRole="button"
            accessibilityLabel={`${t('app.locale.common.next')}: ${
              nextMeditation.title
            }`}
            onPress={() =>
              navigation.replace(MeditationRoutes.MeditationPlayer, {
                meditationId: nextMeditation.id,
              })
            }
            className="flex-row items-center rounded-[24px] border border-primary-v2/25 bg-background-v2/75 p-3"
          >
            <View style={styles.nextArtwork}>
              <MeditationArtwork
                style={nextMeditation.artwork}
                className="h-full w-full"
              />
            </View>
            <View className="ml-3 flex-1">
              <AppText
                variant="xs"
                className="font-semibold uppercase tracking-wider text-link-v2"
              >
                {t('app.locale.common.next')}
              </AppText>
              <AppText
                variant="sm"
                className="mt-1 font-semibold text-text-v2"
                numberOfLines={1}
              >
                {nextMeditation.title}
              </AppText>
              <AppText variant="xs" className="mt-1 text-text-muted-v2">
                {t('app.locale.calm.minutesShort', {
                  count: nextMeditation.durationMinutes,
                })}
              </AppText>
            </View>
            <View className="h-10 w-10 items-center justify-center rounded-full bg-primary-v2/10">
              <AppIcon icon={Play} size={17} className="text-link-v2" />
            </View>
          </AppPressable>
        </ScrollView>

        <PlaybackSpeedSheet
          visible={speedSheet}
          onClose={() => setSpeedSheet(false)}
          value={player.rate}
          onChange={player.changeRate}
        />
        <VolumeSheet
          visible={volumeSheet}
          onClose={() => setVolumeSheet(false)}
          narrationVolume={player.volume}
          onNarrationVolumeChange={player.changeVolume}
          ambientVolume={ambient.volume}
          onAmbientVolumeChange={ambient.setVolume}
          ambientEnabled={ambientOn}
        />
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
        <AppConfirmModal
          visible={confirmEnd}
          title={t('app.locale.meditation.player.endSessionTitle')}
          message={t('app.locale.meditation.player.endSessionMessage')}
          confirmText={t('app.locale.meditation.player.endSession')}
          cancelText={t('app.locale.common.cancel')}
          onCancel={() => setConfirmEnd(false)}
          onConfirm={() => {
            setConfirmEnd(false);
            player.endSession();
          }}
        />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    minHeight: 0,
  },
  header: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scroll: {
    flex: 1,
    minHeight: 0,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
  },
  artworkSection: {
    alignItems: 'center',
    marginBottom: 18,
  },
  playbackSection: {
    marginBottom: 18,
  },
  transportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  quickActions: {
    marginBottom: 18,
  },
  nextArtwork: {
    width: 64,
    height: 64,
    overflow: 'hidden',
    borderRadius: 16,
  },
});
