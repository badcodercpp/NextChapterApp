import { AmbientLoopPlayer } from '@/services/audio';
import type { AmbientSoundId } from '../types';
import { getAmbientSound } from '../data';
import { selectAmbientSoundId, selectAmbientVolume } from '@/state/selectors';
import {
  setAmbientSound,
  setAmbientVolume,
} from '@/state/slices/local/meditation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { AppDispatch } from '@/state';

const PREVIEW_MS = 6000;

interface UseAmbientSoundOptions {
  /** Whether the ambient bed should currently be audible. */
  active: boolean;
  /** Overrides the persisted selection (e.g. breathing "ambient off"). */
  enabled?: boolean;
}

/**
 * Drives the looping ambient layer from the persisted selection. Handles
 * cross-fading between sounds, pausing with the session, short previews and
 * cleanup on unmount.
 */
export function useAmbientSound({
  active,
  enabled = true,
}: UseAmbientSoundOptions) {
  const dispatch = useDispatch<AppDispatch>();
  const soundId = useSelector(selectAmbientSoundId);
  const volume = useSelector(selectAmbientVolume);

  const playerRef = useRef<AmbientLoopPlayer | null>(null);
  const loadedIdRef = useRef<AmbientSoundId | null>(null);
  const previewRef = useRef<AmbientLoopPlayer | null>(null);
  const previewTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [previewingId, setPreviewingId] = useState<AmbientSoundId | null>(null);
  const [loading, setLoading] = useState(false);

  const shouldPlay = active && enabled && soundId !== 'silence';

  useEffect(() => {
    let cancelled = false;
    const sound = getAmbientSound(soundId);

    const run = async () => {
      if (!shouldPlay || !sound.source) {
        await playerRef.current?.fadeOut(800);
        return;
      }
      if (!playerRef.current) {
        playerRef.current = new AmbientLoopPlayer(volume);
      }
      const player = playerRef.current;
      if (loadedIdRef.current !== soundId) {
        setLoading(true);
        await player.fadeOut(600);
        try {
          await player.load(sound.source);
          loadedIdRef.current = soundId;
        } catch {
          loadedIdRef.current = null;
          return;
        } finally {
          if (!cancelled) {
            setLoading(false);
          }
        }
      }
      if (!cancelled) {
        player.setVolume(volume, 0);
        player.fadeIn();
      }
    };

    run().catch(() => undefined);
    return () => {
      cancelled = true;
    };
    // Volume is applied separately so it does not restart the fade.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldPlay, soundId]);

  useEffect(() => {
    playerRef.current?.setVolume(volume);
    previewRef.current?.setVolume(volume);
  }, [volume]);

  const stopPreview = useCallback(() => {
    if (previewTimer.current) {
      clearTimeout(previewTimer.current);
      previewTimer.current = null;
    }
    setPreviewingId(null);
    previewRef.current?.fadeOut(500).catch(() => undefined);
  }, []);

  const preview = useCallback(
    async (id: AmbientSoundId) => {
      const sound = getAmbientSound(id);
      if (!sound.source) {
        stopPreview();
        return;
      }
      if (previewTimer.current) {
        clearTimeout(previewTimer.current);
      }
      setPreviewingId(id);
      if (!previewRef.current) {
        previewRef.current = new AmbientLoopPlayer(volume);
      }
      const player = previewRef.current;
      await player.fadeOut(300);
      try {
        await player.load(sound.source);
      } catch {
        setPreviewingId(null);
        return;
      }
      player.setVolume(volume, 0);
      player.fadeIn(600);
      previewTimer.current = setTimeout(stopPreview, PREVIEW_MS);
    },
    [stopPreview, volume],
  );

  const select = useCallback(
    (id: AmbientSoundId) => {
      dispatch(setAmbientSound(id));
    },
    [dispatch],
  );

  const changeVolume = useCallback(
    (value: number) => dispatch(setAmbientVolume(value)),
    [dispatch],
  );

  useEffect(
    () => () => {
      if (previewTimer.current) {
        clearTimeout(previewTimer.current);
      }
      playerRef.current?.release();
      previewRef.current?.release();
      playerRef.current = null;
      previewRef.current = null;
    },
    [],
  );

  return {
    soundId,
    select,
    volume,
    setVolume: changeVolume,
    preview,
    stopPreview,
    previewingId,
    loading,
    isAudible: shouldPlay,
  };
}
