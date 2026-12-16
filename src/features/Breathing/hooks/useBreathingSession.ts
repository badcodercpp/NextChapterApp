import type {
  BreathingPattern,
  BreathingPhase,
  BreathingSessionConfig,
  BreathingSessionSnapshot,
  BreathingSessionStatus,
} from '../types';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { AppState } from 'react-native';
import { cycleSeconds } from '../data/pattern';

const TICK_MS = 100;
const DEFAULT_COUNTDOWN_SECONDS = 3;

export interface PhaseStep {
  phase: BreathingPhase;
  seconds: number;
  /** Seconds from the start of the cycle to the start of this phase. */
  offset: number;
}

/** Ordered, non-empty phases of one breathing cycle. */
export function buildPhaseSteps(pattern: BreathingPattern): PhaseStep[] {
  const ordered: Array<[BreathingPhase, number]> = [
    ['inhale', pattern.inhaleSeconds],
    ['hold', pattern.holdSeconds],
    ['exhale', pattern.exhaleSeconds],
    ['rest', pattern.restSeconds],
  ];
  let offset = 0;
  return ordered
    .filter(([, seconds]) => seconds > 0)
    .map(([phase, seconds]) => {
      const step = { phase, seconds, offset };
      offset += seconds;
      return step;
    });
}

/**
 * Sessions end on a whole breath: the closest whole number of cycles to the
 * requested duration (never fewer than one).
 */
export function resolveSessionSeconds(
  pattern: BreathingPattern,
  requestedSeconds: number,
) {
  const cycle = cycleSeconds(pattern);
  const cycles = Math.max(1, Math.round(requestedSeconds / cycle));
  return { cycles, totalSeconds: cycles * cycle };
}

export interface PhaseLocation {
  step: PhaseStep;
  cycleIndex: number;
  /** Seconds elapsed inside the current phase. */
  intoPhase: number;
}

export function locatePhase(
  steps: PhaseStep[],
  cycleLength: number,
  elapsedSeconds: number,
): PhaseLocation {
  const cycleIndex = Math.floor(elapsedSeconds / cycleLength);
  const within = elapsedSeconds - cycleIndex * cycleLength;
  let step = steps[steps.length - 1];
  for (const candidate of steps) {
    if (within < candidate.offset + candidate.seconds) {
      step = candidate;
      break;
    }
  }
  return { step, cycleIndex, intoPhase: within - step.offset };
}

export interface BreathingSessionCallbacks {
  onCountdownStart?(seconds: number): void;
  onPhaseChange?(phase: BreathingPhase, durationSeconds: number): void;
  onCycleComplete?(completedCycles: number): void;
  onPause?(): void;
  onResume?(phase: BreathingPhase, remainingSeconds: number): void;
  onComplete?(snapshot: BreathingSessionSnapshot): void;
  onCancel?(snapshot: BreathingSessionSnapshot): void;
}

const idleSnapshot = (totalSeconds: number): BreathingSessionSnapshot => ({
  status: 'idle',
  phase: null,
  phaseSecondsLeft: 0,
  phaseProgress: 0,
  phaseDurationSeconds: 0,
  sessionSecondsLeft: totalSeconds,
  sessionProgress: 0,
  elapsedSeconds: 0,
  completedCycles: 0,
});

interface EngineState {
  /** Wall-clock time the countdown started. */
  startedAt: number;
  /** Total milliseconds spent paused. */
  pausedMs: number;
  /** When the current pause began, or null while running. */
  pausedAt: number | null;
  lastPhaseKey: string | null;
  lastCycle: number;
}

/**
 * Reusable breathing session controller. All timing derives from elapsed wall
 * clock time (minus paused time) so phase boundaries stay accurate regardless
 * of timer drift, and a single ticking interval is ever alive.
 */
export function useBreathingSession(
  config: BreathingSessionConfig,
  callbacks: BreathingSessionCallbacks = {},
) {
  const countdownSeconds = config.countdownSeconds ?? DEFAULT_COUNTDOWN_SECONDS;
  const steps = useMemo(
    () => buildPhaseSteps(config.pattern),
    [config.pattern],
  );
  const cycleLength = useMemo(
    () => cycleSeconds(config.pattern),
    [config.pattern],
  );
  const { cycles: totalCycles, totalSeconds } = useMemo(
    () => resolveSessionSeconds(config.pattern, config.durationSeconds),
    [config.pattern, config.durationSeconds],
  );

  const [snapshot, setSnapshot] = useState<BreathingSessionSnapshot>(() =>
    idleSnapshot(totalSeconds),
  );
  const snapshotRef = useRef(snapshot);
  const statusRef = useRef<BreathingSessionStatus>('idle');
  const engine = useRef<EngineState | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const callbacksRef = useRef(callbacks);
  callbacksRef.current = callbacks;

  const commit = useCallback((next: BreathingSessionSnapshot) => {
    const prev = snapshotRef.current;
    snapshotRef.current = next;
    statusRef.current = next.status;
    const changed =
      prev.status !== next.status ||
      prev.phase !== next.phase ||
      prev.phaseSecondsLeft !== next.phaseSecondsLeft ||
      prev.sessionSecondsLeft !== next.sessionSecondsLeft ||
      prev.completedCycles !== next.completedCycles ||
      prev.elapsedSeconds !== next.elapsedSeconds;
    if (changed) {
      setSnapshot(next);
    }
  }, []);

  const stopTimer = useCallback(() => {
    if (timer.current) {
      clearInterval(timer.current);
      timer.current = null;
    }
  }, []);

  const elapsedMs = useCallback((state: EngineState, now: number) => {
    const pausedSoFar =
      state.pausedMs + (state.pausedAt ? now - state.pausedAt : 0);
    return Math.max(0, now - state.startedAt - pausedSoFar);
  }, []);

  const tick = useCallback(() => {
    const state = engine.current;
    if (!state || state.pausedAt !== null) {
      return;
    }
    const now = Date.now();
    const elapsed = elapsedMs(state, now) / 1000;

    if (elapsed < countdownSeconds) {
      const left = countdownSeconds - elapsed;
      commit({
        status: 'countdown',
        phase: null,
        phaseSecondsLeft: Math.ceil(left),
        phaseProgress: elapsed / countdownSeconds,
        phaseDurationSeconds: countdownSeconds,
        sessionSecondsLeft: totalSeconds,
        sessionProgress: 0,
        elapsedSeconds: 0,
        completedCycles: 0,
      });
      return;
    }

    const sessionElapsed = elapsed - countdownSeconds;

    if (sessionElapsed >= totalSeconds) {
      stopTimer();
      const final: BreathingSessionSnapshot = {
        status: 'completed',
        phase: null,
        phaseSecondsLeft: 0,
        phaseProgress: 1,
        phaseDurationSeconds: 0,
        sessionSecondsLeft: 0,
        sessionProgress: 1,
        elapsedSeconds: totalSeconds,
        completedCycles: totalCycles,
      };
      if (state.lastCycle < totalCycles) {
        state.lastCycle = totalCycles;
        callbacksRef.current.onCycleComplete?.(totalCycles);
      }
      engine.current = null;
      commit(final);
      callbacksRef.current.onComplete?.(final);
      return;
    }

    const { step, cycleIndex, intoPhase } = locatePhase(
      steps,
      cycleLength,
      sessionElapsed,
    );
    const phaseKey = `${cycleIndex}:${step.phase}`;
    if (state.lastPhaseKey !== phaseKey) {
      state.lastPhaseKey = phaseKey;
      callbacksRef.current.onPhaseChange?.(step.phase, step.seconds);
    }
    if (cycleIndex > state.lastCycle) {
      state.lastCycle = cycleIndex;
      callbacksRef.current.onCycleComplete?.(cycleIndex);
    }

    const phaseLeft = step.seconds - intoPhase;
    commit({
      status: step.phase,
      phase: step.phase,
      phaseSecondsLeft: Math.max(1, Math.ceil(phaseLeft - 1e-6)),
      phaseProgress: Math.min(1, intoPhase / step.seconds),
      phaseDurationSeconds: step.seconds,
      sessionSecondsLeft: Math.ceil(totalSeconds - sessionElapsed - 1e-6),
      sessionProgress: Math.min(1, sessionElapsed / totalSeconds),
      elapsedSeconds: Math.floor(sessionElapsed),
      completedCycles: cycleIndex,
    });
  }, [
    commit,
    countdownSeconds,
    cycleLength,
    elapsedMs,
    steps,
    stopTimer,
    totalCycles,
    totalSeconds,
  ]);

  const startTimer = useCallback(() => {
    stopTimer();
    timer.current = setInterval(tick, TICK_MS);
  }, [stopTimer, tick]);

  const start = useCallback(() => {
    if (engine.current) {
      return;
    }
    engine.current = {
      startedAt: Date.now(),
      pausedMs: 0,
      pausedAt: null,
      lastPhaseKey: null,
      lastCycle: 0,
    };
    callbacksRef.current.onCountdownStart?.(countdownSeconds);
    tick();
    startTimer();
  }, [countdownSeconds, startTimer, tick]);

  const pause = useCallback(() => {
    const state = engine.current;
    if (!state || state.pausedAt !== null) {
      return;
    }
    tick();
    state.pausedAt = Date.now();
    stopTimer();
    commit({ ...snapshotRef.current, status: 'paused' });
    callbacksRef.current.onPause?.();
  }, [commit, stopTimer, tick]);

  const resume = useCallback(() => {
    const state = engine.current;
    if (!state || state.pausedAt === null) {
      return;
    }
    state.pausedMs += Date.now() - state.pausedAt;
    state.pausedAt = null;
    const current = snapshotRef.current;
    if (current.phase) {
      callbacksRef.current.onResume?.(
        current.phase,
        current.phaseDurationSeconds * (1 - current.phaseProgress),
      );
    }
    tick();
    startTimer();
  }, [startTimer, tick]);

  const cancel = useCallback(() => {
    if (!engine.current) {
      return;
    }
    stopTimer();
    engine.current = null;
    const final: BreathingSessionSnapshot = {
      ...snapshotRef.current,
      status: 'cancelled',
    };
    commit(final);
    callbacksRef.current.onCancel?.(final);
  }, [commit, stopTimer]);

  const restart = useCallback(() => {
    stopTimer();
    engine.current = null;
    commit(idleSnapshot(totalSeconds));
    start();
  }, [commit, start, stopTimer, totalSeconds]);

  const toggle = useCallback(() => {
    const state = engine.current;
    if (!state) {
      start();
    } else if (state.pausedAt !== null) {
      resume();
    } else {
      pause();
    }
  }, [pause, resume, start]);

  // Pause whenever the app leaves the foreground; the user resumes explicitly.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextState => {
      if (nextState !== 'active') {
        pause();
      }
    });
    return () => subscription.remove();
  }, [pause]);

  useEffect(
    () => () => {
      stopTimer();
      engine.current = null;
    },
    [stopTimer],
  );

  const isRunning =
    snapshot.status !== 'idle' &&
    snapshot.status !== 'paused' &&
    snapshot.status !== 'completed' &&
    snapshot.status !== 'cancelled';

  return {
    snapshot,
    isRunning,
    isPaused: snapshot.status === 'paused',
    isFinished:
      snapshot.status === 'completed' || snapshot.status === 'cancelled',
    totalSeconds,
    totalCycles,
    steps,
    start,
    pause,
    resume,
    toggle,
    cancel,
    restart,
  };
}
