import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import {
  AppBottomSheet,
  AppConfirmModal,
  AppIcon,
  AppPressable,
  AppScreen,
  AppText,
  AppToggleRow,
} from '@/components';
import {
  ChevronRight,
  CircleStop,
  Music,
  Pause,
  Play,
  Settings2,
  Vibrate,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import { useBreathingGuidance, useBreathingSession } from '../hooks';

import type { AppDispatch } from '@/state';
import { BreathingRoutes } from '../navigation/BreathingRoutes';
import type { BreathingSessionRecord } from '../types';
import type { BreathingSessionSnapshot } from '../types';
import type { BreathingStackParamList } from '../navigation/BreathingStackParamList';
import { AmbientSoundSheet } from '@/features/Meditation/components/AmbientSoundSheet';
import { SessionBreathingVisual } from '../components';
import { cn } from '@/utils';
import {
  createSessionId,
  formatClock,
  toMindfulMinutes,
} from '@/features/CalmSpace/constants';
import { recordBreathingSession } from '@/state/slices/local/breathing';
import { haptics } from '@/services/haptics';
import { speak, stopSpeaking } from '@/services/speech';
import { useAmbientSound } from '@/features/Meditation/hooks/useAmbientSound';
import { useCalmPalette } from '@/features/CalmSpace/hooks/useCalmPalette';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';

type Props = NativeStackScreenProps<
  BreathingStackParamList,
  typeof BreathingRoutes.BreathingPlayer
>;

export function BreathingPlayerScreen({ navigation, route }: Props) {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const palette = useCalmPalette();
  const { width } = useWindowDimensions();
  const { config } = route.params;

  const [voice, setVoice] = useState(config.voiceGuidance);
  const [haptic, setHaptic] = useState(config.hapticFeedback);
  const [ambientOn, setAmbientOn] = useState(config.ambientSound);
  const [ambientSheet, setAmbientSheet] = useState(false);
  const [settings, setSettings] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const finishedRef = useRef(false);
  const completeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const finish = useCallback(
    (snapshot: BreathingSessionSnapshot, completed: boolean) => {
      if (finishedRef.current) {
        return;
      }
      finishedRef.current = true;
      const sessionId = createSessionId();
      const record: BreathingSessionRecord = {
        id: sessionId,
        kind: 'breathing',
        exerciseId: config.exerciseId,
        pattern: config.pattern,
        durationSeconds: snapshot.elapsedSeconds,
        completedCycles: snapshot.completedCycles,
        completed,
        completedAt: new Date().toISOString(),
        mindfulMinutes: toMindfulMinutes(snapshot.elapsedSeconds),
      };
      dispatch(recordBreathingSession(record));
      navigation.replace(BreathingRoutes.BreathingComplete, {
        sessionId,
        config,
        elapsedSeconds: snapshot.elapsedSeconds,
        completedCycles: snapshot.completedCycles,
        completed,
      });
    },
    [config, dispatch, navigation],
  );

  const guidance = useBreathingGuidance({ voice, haptic });
  const session = useBreathingSession(config, {
    ...guidance,
    onComplete: snapshot => {
      guidance.onComplete();
      // Let the closing cue land before switching screens.
      completeTimer.current = setTimeout(() => finish(snapshot, true), 1400);
    },
    onCancel: snapshot => {
      guidance.onCancel();
      if (snapshot.elapsedSeconds > 0) {
        finish(snapshot, false);
      } else {
        navigation.goBack();
      }
    },
  });

  const ambient = useAmbientSound({
    active: session.isRunning,
    enabled: ambientOn,
  });

  useEffect(() => {
    session.start();
    return () => {
      if (completeTimer.current) {
        clearTimeout(completeTimer.current);
      }
    };
    // Start once when the screen mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { snapshot } = session;
  const visualSize = Math.min(width - 64, 320);

  const instructionKey = (() => {
    switch (snapshot.status) {
      case 'countdown':
        return 'app.locale.breathing.instruction.getReady';
      case 'inhale':
        return 'app.locale.breathing.instruction.inhale';
      case 'hold':
        return 'app.locale.breathing.instruction.hold';
      case 'exhale':
        return 'app.locale.breathing.instruction.exhale';
      case 'rest':
        return 'app.locale.breathing.instruction.rest';
      case 'paused':
        return 'app.locale.breathing.instruction.paused';
      case 'completed':
        return 'app.locale.breathing.instruction.complete';
      default:
        return 'app.locale.breathing.instruction.getReady';
    }
  })();

  const showCountdown =
    snapshot.status === 'countdown' ||
    snapshot.status === 'inhale' ||
    snapshot.status === 'hold' ||
    snapshot.status === 'exhale' ||
    snapshot.status === 'rest' ||
    snapshot.status === 'paused';

  const requestClose = () => {
    if (session.isFinished) {
      navigation.goBack();
      return;
    }
    session.pause();
    setConfirmEnd(true);
  };

  const setVoiceGuidance = (enabled: boolean) => {
    setVoice(enabled);
    if (!enabled) {
      stopSpeaking();
      return;
    }
    const phase = session.snapshot.phase;
    speak(
      t(
        phase
          ? `app.locale.breathing.voice.${phase}`
          : 'app.locale.breathing.voice.getReady',
      ),
    ).catch(() => undefined);
  };

  const setHapticFeedback = (enabled: boolean) => {
    setHaptic(enabled);
    if (enabled) {
      haptics.selection();
    }
  };

  const setAmbientSoundEnabled = (enabled: boolean) => {
    setAmbientOn(enabled);
    if (enabled && ambient.soundId === 'silence') {
      setSettings(false);
      setAmbientSheet(true);
    }
  };

  return (
    <AppScreen className="bg-background-v2" safeArea={false} safeTop safeBottom>
      <View pointerEvents="none" className="absolute inset-0 bg-primary-v2/5" />
      <View
        pointerEvents="none"
        className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-primary-v2/10"
      />
      <View
        pointerEvents="none"
        className="absolute -right-28 bottom-1/4 h-80 w-80 rounded-full bg-primary-v2/10"
      />

      {/* Top */}
      <View className="flex-row items-center justify-between px-4 pt-2">
        <AppPressable
          accessibilityRole="button"
          accessibilityLabel={t('app.locale.common.close')}
          onPress={requestClose}
          className="h-11 w-11 items-center justify-center rounded-full bg-primary-v2/10"
        >
          <AppIcon icon={X} size={24} className="text-text-v2" />
        </AppPressable>
        <AppText
          variant="md"
          className="font-semibold text-text-v2"
          numberOfLines={1}
        >
          {t(`app.locale.breathing.exercise.${config.exerciseId}.name`)}
        </AppText>
        <View className="flex-row">
          <AppPressable
            accessibilityRole="button"
            accessibilityState={{ selected: voice }}
            accessibilityLabel={t('app.locale.breathing.config.voice')}
            onPress={() => setVoiceGuidance(!voice)}
            className="h-11 w-11 items-center justify-center rounded-full bg-primary-v2/10"
          >
            <AppIcon
              icon={voice ? Volume2 : VolumeX}
              size={20}
              className={voice ? 'text-link-v2' : 'text-text-muted-v2'}
            />
          </AppPressable>
          <AppPressable
            accessibilityRole="button"
            accessibilityLabel={t('app.locale.breathing.player.settings')}
            onPress={() => setSettings(true)}
            className="ml-2 h-11 w-11 items-center justify-center rounded-full bg-primary-v2/10"
          >
            <AppIcon icon={Settings2} size={20} className="text-text-v2" />
          </AppPressable>
        </View>
      </View>

      {/* Centre */}
      <View className="flex-1 items-center justify-center">
        <View
          style={{ width: visualSize, height: visualSize }}
          className="items-center justify-center"
        >
          <SessionBreathingVisual
            style={config.animationStyle}
            snapshot={snapshot}
            size={visualSize}
          />
          <View pointerEvents="none" className="absolute items-center">
            <Animated.View
              key={instructionKey}
              entering={FadeIn.duration(350)}
              exiting={FadeOut.duration(200)}
            >
              <AppText
                variant="2xl"
                className="text-center font-bold text-text-v2"
                accessibilityLiveRegion="polite"
              >
                {t(instructionKey)}
              </AppText>
            </Animated.View>
            {showCountdown && (
              <AppText variant="5xl" className="mt-1 font-bold text-text-v2">
                {snapshot.phaseSecondsLeft}
              </AppText>
            )}
          </View>
        </View>
      </View>

      {/* Bottom */}
      <View className="px-6 pb-2">
        <View className="flex-row items-end justify-between">
          <View>
            <AppText
              variant="xs"
              className="uppercase tracking-wider text-text-muted-v2"
            >
              {t('app.locale.breathing.player.remaining')}
            </AppText>
            <AppText variant="2xl" className="font-bold text-text-v2">
              {formatClock(snapshot.sessionSecondsLeft)}
            </AppText>
          </View>
          <View className="items-end">
            <AppText
              variant="xs"
              className="uppercase tracking-wider text-text-muted-v2"
            >
              {t('app.locale.breathing.player.cycles')}
            </AppText>
            <AppText variant="2xl" className="font-bold text-text-v2">
              {snapshot.completedCycles}
              <AppText variant="md" className="text-text-muted-v2">
                {' '}
                / {session.totalCycles}
              </AppText>
            </AppText>
          </View>
        </View>

        <View className="mt-3 h-2 overflow-hidden rounded-full bg-primary-v2/15">
          <View
            className="h-full rounded-full bg-primary-v2"
            style={{ width: `${Math.round(snapshot.sessionProgress * 100)}%` }}
          />
        </View>

        <View className="mt-5 flex-row items-center justify-center">
          <AppPressable
            accessibilityRole="button"
            accessibilityLabel={t('app.locale.breathing.player.endSession')}
            onPress={requestClose}
            className="h-14 w-14 items-center justify-center rounded-full border border-primary-v2/30"
          >
            <AppIcon
              icon={CircleStop}
              size={24}
              className="text-text-muted-v2"
            />
          </AppPressable>

          <AppPressable
            accessibilityRole="button"
            accessibilityLabel={t(
              session.isPaused
                ? 'app.locale.breathing.player.resume'
                : 'app.locale.breathing.player.pause',
            )}
            onPress={session.toggle}
            disabled={session.isFinished}
            className={cn(
              'mx-6 h-[76px] w-[76px] items-center justify-center rounded-full bg-primary-v2',
              session.isFinished && 'opacity-50',
            )}
          >
            <AppIcon
              icon={session.isPaused || !session.isRunning ? Play : Pause}
              size={34}
              className="text-on-primary-v2"
              fill={palette.onPrimary}
            />
          </AppPressable>

          <AppPressable
            accessibilityRole="button"
            accessibilityState={{ selected: haptic }}
            accessibilityLabel={t('app.locale.breathing.config.haptics')}
            onPress={() => setHapticFeedback(!haptic)}
            className="h-14 w-14 items-center justify-center rounded-full border border-primary-v2/30"
          >
            <AppIcon
              icon={Vibrate}
              size={22}
              className={haptic ? 'text-link-v2' : 'text-text-muted-v2'}
            />
          </AppPressable>
        </View>
        <AppText variant="xs" className="mt-3 text-center text-text-muted-v2">
          {t('app.locale.breathing.player.pauseHint')}
        </AppText>
      </View>

      <AppBottomSheet
        visible={settings}
        onClose={() => setSettings(false)}
        title={t('app.locale.breathing.player.settings')}
      >
        <View className="gap-2">
          <AppToggleRow
            icon={Volume2}
            label={t('app.locale.breathing.config.voice')}
            value={voice}
            onValueChange={setVoiceGuidance}
          />
          <AppToggleRow
            icon={Vibrate}
            label={t('app.locale.breathing.config.haptics')}
            value={haptic}
            onValueChange={setHapticFeedback}
          />
          <AppToggleRow
            icon={Volume2}
            label={t('app.locale.breathing.config.ambient')}
            description={t(`app.locale.meditation.ambient.${ambient.soundId}`)}
            value={ambientOn}
            onValueChange={setAmbientSoundEnabled}
          />
          {ambientOn && (
            <AppPressable
              accessibilityRole="button"
              accessibilityLabel={t('app.locale.meditation.ambient.title')}
              onPress={() => {
                setSettings(false);
                setAmbientSheet(true);
              }}
              className="flex-row items-center rounded-2xl border border-primary-v2/25 bg-background-v2 px-4 py-3"
            >
              <AppIcon icon={Music} size={19} className="text-link-v2" />
              <AppText
                variant="sm"
                className="ml-3 flex-1 font-medium text-text-v2"
              >
                {t('app.locale.meditation.ambient.title')}
              </AppText>
              <AppIcon
                icon={ChevronRight}
                size={18}
                className="text-text-muted-v2"
              />
            </AppPressable>
          )}
        </View>
      </AppBottomSheet>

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
        title={t('app.locale.breathing.player.endSessionTitle')}
        message={t('app.locale.breathing.player.endSessionMessage')}
        confirmText={t('app.locale.breathing.player.endSession')}
        cancelText={t('app.locale.breathing.player.keepGoing')}
        onCancel={() => {
          setConfirmEnd(false);
          session.resume();
        }}
        onConfirm={() => {
          setConfirmEnd(false);
          session.cancel();
        }}
      />
    </AppScreen>
  );
}
