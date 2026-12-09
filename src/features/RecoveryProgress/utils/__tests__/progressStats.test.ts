import { getProgressStats } from '../progressStats';
import {
  DailySessionHistoryQuery,
  DailySessionStatus,
} from '@/__generated__/graphql';

jest.mock('@/__generated__/graphql', () => ({
  DailySessionStatus: { Completed: 'COMPLETED', InProgress: 'IN_PROGRESS' },
}));

type Session = DailySessionHistoryQuery['dailySessionHistory'][number];

const session = (overrides: Partial<Session>): Session => ({
  id: 'session',
  status: DailySessionStatus.Completed,
  reflectionId: 'reflection',
  completedAt: null,
  missionCompletedAt: null,
  ...overrides,
});

test('counts distinct consecutive local days and permits yesterday as the latest day', () => {
  const now = new Date(2026, 11, 9, 12);
  const sessions = [
    session({ completedAt: new Date(2026, 11, 8, 8).toISOString() }),
    session({ completedAt: new Date(2026, 11, 8, 20).toISOString() }),
    session({ completedAt: new Date(2026, 11, 7, 12).toISOString() }),
    session({ completedAt: new Date(2026, 11, 5, 12).toISOString() }),
  ];
  expect(getProgressStats(sessions, 7, now)).toMatchObject({
    streak: 2,
    daysActive: 3,
    periodSessions: 4,
  });
  expect(getProgressStats(sessions, 7, new Date(2026, 11, 10, 12)).streak).toBe(
    0,
  );
});

test('summarizes completion dates in the selected rolling window', () => {
  const now = new Date(2026, 11, 9, 12);
  const sessions = [
    session({
      completedAt: new Date(2026, 11, 3, 12).toISOString(),
      missionCompletedAt: new Date(2026, 11, 4, 12).toISOString(),
    }),
    session({
      completedAt: new Date(2026, 11, 2, 12).toISOString(),
      missionCompletedAt: new Date(2026, 11, 2, 12).toISOString(),
    }),
    session({
      status: DailySessionStatus.InProgress,
      completedAt: null,
      reflectionId: null,
      missionCompletedAt: new Date(2026, 11, 9, 12).toISOString(),
    }),
    session({
      completedAt: 'invalid',
      missionCompletedAt: new Date(2026, 11, 10, 12).toISOString(),
    }),
  ];
  expect(getProgressStats(sessions, 7, now)).toMatchObject({
    streak: 0,
    periodSessions: 1,
    periodMissions: 2,
    periodReflections: 1,
  });
  expect(getProgressStats(sessions, 30, now)).toMatchObject({
    periodSessions: 2,
    periodMissions: 3,
    periodReflections: 2,
  });
});
