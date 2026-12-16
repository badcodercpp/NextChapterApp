import {
  BufferTrackPlayer,
  TrackPlaybackStatus,
  addAudioInterruptionListener,
} from '@/services/audio';
import type {
  Meditation,
  MeditationSessionRecord,
  PlaybackRate,
} from '../types';
import { PLAYBACK_RATES } from '../types';
import {
  clearMeditationProgress,
  markMeditationPlayed,
  recordMeditationSession,
  saveMeditationProgress,
  setNarrationVolume,
  setPlaybackRate,
} from '@/state/slices/local/meditation';
import {
  createSessionId,
  toMindfulMinutes,
} from '@/features/CalmSpace/constants';
import {
  selectMeditationProgressMap,
  selectNarrationVolume,
  selectPlaybackRate,
} from '@/state/selectors';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { AppDispatch } from '@/state';

const SKIP_SECONDS = 15;
const PERSIST_EVERY_SECONDS = 5;
/** Progress this close to the end counts as finished and restarts next time. */
const RESUME_TAIL_SECONDS = 5;

export interface MeditationSessionResult {
  sessionId: string;
  listenedSeconds: number;
  completed: boolean;
}

interface UseMeditationPlayerOptions {
  meditation: Meditation;
  onComplete(result: MeditationSessionResult): void;
}

export function useMeditationPlayer({
  meditation,
  onComplete,
}: UseMeditationPlayerOptions) {
  const dispatch = useDispatch<AppDispatch>();
  const progressMap = useSelector(selectMeditationProgressMap);
  const rate = useSelector(selectPlaybackRate);
  const volume = useSelector(selectNarrationVolume);

  const [status, setStatus] = useState<TrackPlaybackStatus>('idle');
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const scrubbingRef = useRef(false);

  const playerRef = useRef<BufferTrackPlayer | null>(null);
  const lastPersisted = useRef(0);
  const startedRef = useRef(false);
  const finishedRef = useRef(false);
  const listenedRef = useRef(0);
  const resumeAfterInterruption = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const persist = useCallback(
    (pos: number, dur: number) => {
      if (dur <= 0) {
        return;
      }
      dispatch(
        saveMeditationProgress({
          id: meditation.id,
          positionSeconds: pos,
          durationSeconds: dur,
          updatedAt: new Date().toISOString(),
        }),
      );
      lastPersisted.current = pos;
    },
    [dispatch, meditation.id],
  );

  const finish = useCallback(
    (completed: boolean) => {
      if (finishedRef.current) {
        return;
      }
      finishedRef.current = true;
      const player = playerRef.current;
      const listened = Math.max(
        listenedRef.current,
        completed ? player?.duration ?? 0 : player?.getPosition() ?? 0,
      );
      const sessionId = createSessionId();
      const record: MeditationSessionRecord = {
        id: sessionId,
        kind: 'meditation',
        meditationId: meditation.id,
        title: meditation.title,
        completed,
        completedAt: new Date().toISOString(),
        mindfulMinutes: toMindfulMinutes(listened),
      };
      dispatch(recordMeditationSession(record));
      if (completed) {
        dispatch(clearMeditationProgress(meditation.id));
      } else if (player) {
        persist(player.getPosition(), player.duration);
      }
      onCompleteRef.current({
        sessionId,
        listenedSeconds: listened,
        completed,
      });
    },
    [dispatch, meditation.id, meditation.title, persist],
  );

  useEffect(() => {
    const player = new BufferTrackPlayer({
      onStatusChange: setStatus,
      onProgress: progress => {
        listenedRef.current = Math.max(listenedRef.current, progress.position);
        setDuration(progress.duration);
        if (!scrubbingRef.current) {
          setPosition(progress.position);
        }
        if (
          player.status === 'playing' &&
          progress.position - lastPersisted.current >= PERSIST_EVERY_SECONDS
        ) {
          persist(progress.position, progress.duration);
        }
      },
      onEnded: () => finish(true),
    });
    playerRef.current = player;
    player.setRate(rate);
    player.setVolume(volume);

    player
      .load(meditation.audio.source)
      .then(() => {
        setDuration(player.duration);
        const saved = progressMap[meditation.id];
        if (
          saved &&
          saved.positionSeconds > 1 &&
          saved.positionSeconds < player.duration - RESUME_TAIL_SECONDS
        ) {
          player.seekTo(saved.positionSeconds);
          setPosition(saved.positionSeconds);
        }
        player.play();
      })
      .catch(() => undefined);

    const removeInterruption = addAudioInterruptionListener(event => {
      if (event.type === 'began') {
        resumeAfterInterruption.current = player.status === 'playing';
        player.pause();
      } else if (event.shouldResume && resumeAfterInterruption.current) {
        resumeAfterInterruption.current = false;
        player.play();
      }
    });

    return () => {
      removeInterruption();
      if (!finishedRef.current && player.duration > 0) {
        persist(player.getPosition(), player.duration);
      }
      player.release();
      playerRef.current = null;
    };
    // The player lives for the lifetime of the screen for one meditation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meditation.id]);

  useEffect(() => {
    if (status === 'playing' && !startedRef.current) {
      startedRef.current = true;
      dispatch(markMeditationPlayed(meditation.id));
    }
  }, [status, dispatch, meditation.id]);

  const play = useCallback(() => playerRef.current?.play(), []);
  const pause = useCallback(() => {
    const player = playerRef.current;
    if (!player) {
      return;
    }
    player.pause();
    persist(player.getPosition(), player.duration);
  }, [persist]);

  const toggle = useCallback(() => {
    if (status === 'playing') {
      pause();
    } else {
      play();
    }
  }, [status, play, pause]);

  const seekTo = useCallback((seconds: number) => {
    playerRef.current?.seekTo(seconds);
    setPosition(seconds);
  }, []);

  const beginScrub = useCallback(() => {
    scrubbingRef.current = true;
  }, []);
  const scrub = useCallback((seconds: number) => setPosition(seconds), []);
  const endScrub = useCallback(
    (seconds: number) => {
      scrubbingRef.current = false;
      seekTo(seconds);
    },
    [seekTo],
  );

  const skipBack = useCallback(() => {
    const player = playerRef.current;
    if (player) {
      seekTo(Math.max(0, player.getPosition() - SKIP_SECONDS));
    }
  }, [seekTo]);

  const skipForward = useCallback(() => {
    const player = playerRef.current;
    if (player) {
      seekTo(Math.min(player.duration, player.getPosition() + SKIP_SECONDS));
    }
  }, [seekTo]);

  const cycleRate = useCallback(() => {
    const index = PLAYBACK_RATES.indexOf(rate);
    const next = PLAYBACK_RATES[(index + 1) % PLAYBACK_RATES.length];
    dispatch(setPlaybackRate(next));
  }, [dispatch, rate]);

  const changeRate = useCallback(
    (next: PlaybackRate) => dispatch(setPlaybackRate(next)),
    [dispatch],
  );

  const changeVolume = useCallback(
    (next: number) => dispatch(setNarrationVolume(next)),
    [dispatch],
  );

  useEffect(() => {
    playerRef.current?.setRate(rate);
  }, [rate]);

  useEffect(() => {
    playerRef.current?.setVolume(volume);
  }, [volume]);

  const endSession = useCallback(() => {
    playerRef.current?.pause();
    finish(false);
  }, [finish]);

  return {
    status,
    isPlaying: status === 'playing',
    isLoading: status === 'idle' || status === 'loading',
    hasError: status === 'error',
    position,
    duration,
    remaining: Math.max(0, duration - position),
    rate,
    volume,
    play,
    pause,
    toggle,
    seekTo,
    beginScrub,
    scrub,
    endScrub,
    skipBack,
    skipForward,
    cycleRate,
    changeRate,
    changeVolume,
    endSession,
    skipSeconds: SKIP_SECONDS,
  };
}
