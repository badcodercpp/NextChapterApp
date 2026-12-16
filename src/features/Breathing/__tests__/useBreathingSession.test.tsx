import React from 'react';
import { act, create } from 'react-test-renderer';
import {
  buildPhaseSteps,
  locatePhase,
  resolveSessionSeconds,
  useBreathingSession,
} from '../hooks/useBreathingSession';

import { AppState } from 'react-native';
import type { BreathingSessionConfig } from '../types';

jest.mock('react-native', () => {
  const listeners: Array<(state: string) => void> = [];
  return {
    AppState: {
      addEventListener: jest.fn((_: string, cb: (state: string) => void) => {
        listeners.push(cb);
        return {
          remove: () => listeners.splice(listeners.indexOf(cb), 1),
        };
      }),
      __emit: (state: string) => listeners.forEach(cb => cb(state)),
    },
  };
});

const box: BreathingSessionConfig = {
  exerciseId: 'box',
  pattern: {
    inhaleSeconds: 4,
    holdSeconds: 4,
    exhaleSeconds: 4,
    restSeconds: 4,
  },
  durationSeconds: 32,
  animationStyle: 'orb',
  voiceGuidance: false,
  hapticFeedback: false,
  ambientSound: false,
  countdownSeconds: 2,
};

const advance = (ms: number) => act(() => jest.advanceTimersByTime(ms));

type Session = ReturnType<typeof useBreathingSession>;
type Callbacks = NonNullable<Parameters<typeof useBreathingSession>[1]>;

/** Minimal harness mirroring the repo's react-test-renderer hook tests. */
function renderHook(config: BreathingSessionConfig, callbacks?: Callbacks) {
  const result = { current: null as unknown as Session };
  function Harness() {
    result.current = useBreathingSession(config, callbacks);
    return null;
  }
  let screen: ReturnType<typeof create>;
  act(() => {
    screen = create(<Harness />);
  });
  return { result, unmount: () => act(() => screen.unmount()) };
}

beforeEach(() => {
  jest.useFakeTimers();
  jest.setSystemTime(0);
});

afterEach(() => {
  jest.useRealTimers();
});

describe('pure helpers', () => {
  test('buildPhaseSteps skips zero-length phases and tracks offsets', () => {
    expect(
      buildPhaseSteps({
        inhaleSeconds: 4,
        holdSeconds: 0,
        exhaleSeconds: 6,
        restSeconds: 0,
      }),
    ).toEqual([
      { phase: 'inhale', seconds: 4, offset: 0 },
      { phase: 'exhale', seconds: 6, offset: 4 },
    ]);
  });

  test('resolveSessionSeconds ends on the closest whole breath, never zero', () => {
    const pattern = {
      inhaleSeconds: 4,
      holdSeconds: 7,
      exhaleSeconds: 8,
      restSeconds: 0,
    };
    expect(resolveSessionSeconds(pattern, 60)).toEqual({
      cycles: 3,
      totalSeconds: 57,
    });
    expect(resolveSessionSeconds(pattern, 5)).toEqual({
      cycles: 1,
      totalSeconds: 19,
    });
  });

  test('locatePhase finds the phase inside later cycles', () => {
    const steps = buildPhaseSteps(box.pattern);
    const location = locatePhase(steps, 16, 16 + 9.5);
    expect(location.cycleIndex).toBe(1);
    expect(location.step.phase).toBe('exhale');
    expect(location.intoPhase).toBeCloseTo(1.5);
  });
});

describe('useBreathingSession', () => {
  test('walks countdown → phases → completion from elapsed time', () => {
    const onPhaseChange = jest.fn();
    const onComplete = jest.fn();
    const onCycleComplete = jest.fn();
    const { result } = renderHook(box, {
      onPhaseChange,
      onComplete,
      onCycleComplete,
    });

    expect(result.current.snapshot.status).toBe('idle');
    expect(result.current.totalCycles).toBe(2);

    act(() => result.current.start());
    expect(result.current.snapshot.status).toBe('countdown');
    expect(result.current.snapshot.phaseSecondsLeft).toBe(2);

    advance(2000);
    expect(result.current.snapshot.status).toBe('inhale');
    expect(result.current.snapshot.phaseSecondsLeft).toBe(4);
    expect(onPhaseChange).toHaveBeenLastCalledWith('inhale', 4);

    advance(4000);
    expect(result.current.snapshot.status).toBe('hold');
    advance(4000);
    expect(result.current.snapshot.status).toBe('exhale');
    advance(4000);
    expect(result.current.snapshot.status).toBe('rest');

    advance(4000);
    expect(result.current.snapshot.status).toBe('inhale');
    expect(result.current.snapshot.completedCycles).toBe(1);
    expect(onCycleComplete).toHaveBeenCalledWith(1);

    advance(16000);
    expect(result.current.snapshot.status).toBe('completed');
    expect(result.current.snapshot.completedCycles).toBe(2);
    expect(result.current.snapshot.sessionSecondsLeft).toBe(0);
    expect(onComplete).toHaveBeenCalledTimes(1);

    // No further ticks after completion.
    advance(5000);
    expect(onPhaseChange).toHaveBeenCalledTimes(8);
  });

  test('pause freezes time and resume continues the same phase', () => {
    const onPause = jest.fn();
    const onResume = jest.fn();
    const { result } = renderHook(box, { onPause, onResume });
    act(() => result.current.start());
    advance(2000 + 1500); // 1.5s into inhale

    act(() => result.current.pause());
    expect(result.current.snapshot.status).toBe('paused');
    expect(result.current.snapshot.phase).toBe('inhale');
    expect(onPause).toHaveBeenCalledTimes(1);

    advance(10000); // paused time must not count
    expect(result.current.snapshot.status).toBe('paused');

    act(() => result.current.resume());
    expect(result.current.snapshot.status).toBe('inhale');
    expect(onResume).toHaveBeenCalledWith('inhale', expect.closeTo(2.5, 1));
    expect(result.current.snapshot.phaseSecondsLeft).toBe(3);

    advance(2500);
    expect(result.current.snapshot.status).toBe('hold');
  });

  test('pauses when the app leaves the foreground', () => {
    const { result } = renderHook(box);
    act(() => result.current.start());
    advance(3000);
    expect(result.current.snapshot.status).toBe('inhale');

    act(() => (AppState as any).__emit('background'));
    expect(result.current.snapshot.status).toBe('paused');
  });

  test('cancel stops the timer and reports the partial snapshot', () => {
    const onCancel = jest.fn();
    const { result } = renderHook(box, { onCancel });
    act(() => result.current.start());
    advance(2000 + 17000);
    act(() => result.current.cancel());
    expect(result.current.snapshot.status).toBe('cancelled');
    expect(onCancel).toHaveBeenCalledWith(
      expect.objectContaining({ completedCycles: 1, elapsedSeconds: 17 }),
    );
    advance(5000);
    expect(result.current.snapshot.status).toBe('cancelled');
  });

  test('start is idempotent and restart begins again from the countdown', () => {
    const { result } = renderHook(box);
    act(() => result.current.start());
    advance(5000);
    act(() => result.current.start());
    expect(result.current.snapshot.status).toBe('inhale');

    act(() => result.current.restart());
    expect(result.current.snapshot.status).toBe('countdown');
    expect(result.current.snapshot.completedCycles).toBe(0);
  });
});
