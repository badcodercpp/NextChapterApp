import { initSpeech, speak, stopSpeaking } from '@/services/speech';
import { useCallback, useEffect } from 'react';

import type { BreathingPhase } from '../types';
import { haptics } from '@/services/haptics';
import { useTranslation } from 'react-i18next';

interface UseBreathingGuidanceOptions {
  voice: boolean;
  haptic: boolean;
}

/**
 * Voice + haptic cues synchronised to the session engine's callbacks. Voice
 * stops immediately on pause/cancel so nothing keeps talking over a paused
 * screen.
 */
export function useBreathingGuidance({
  voice,
  haptic,
}: UseBreathingGuidanceOptions) {
  const { t } = useTranslation();

  const say = useCallback(
    (key: string) => {
      if (voice) {
        speak(t(key)).catch(() => undefined);
      }
    },
    [voice, t],
  );

  const onCountdownStart = useCallback(() => {
    say('app.locale.breathing.voice.getReady');
  }, [say]);

  const onPhaseChange = useCallback(
    (phase: BreathingPhase) => {
      if (haptic) {
        haptics.phase();
      }
      say(`app.locale.breathing.voice.${phase}`);
    },
    [haptic, say],
  );

  const onCycleComplete = useCallback(() => {
    if (haptic) {
      haptics.cycle();
    }
  }, [haptic]);

  const onPause = useCallback(() => {
    stopSpeaking();
  }, []);

  const onResume = useCallback(
    (phase: BreathingPhase) => {
      say(`app.locale.breathing.voice.${phase}`);
    },
    [say],
  );

  const onComplete = useCallback(() => {
    if (haptic) {
      haptics.success();
    }
    if (voice) {
      speak(
        `${t('app.locale.breathing.voice.returnToNatural')} ${t(
          'app.locale.breathing.voice.sessionComplete',
        )}`,
      ).catch(() => undefined);
    }
  }, [haptic, voice, t]);

  const onCancel = useCallback(() => {
    stopSpeaking();
  }, []);

  useEffect(() => {
    if (voice) {
      initSpeech();
    }
  }, [voice]);

  useEffect(() => () => stopSpeaking(), []);

  return {
    onCountdownStart,
    onPhaseChange,
    onCycleComplete,
    onPause,
    onResume,
    onComplete,
    onCancel,
  };
}
