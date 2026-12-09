import {
  DailySessionHistoryQuery,
  DailySessionStatus,
} from '@/__generated__/graphql';

type Session = DailySessionHistoryQuery['dailySessionHistory'][number];

function calendarDay(value: unknown): number | null {
  if (typeof value !== 'string' && typeof value !== 'number') {
    return null;
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000,
  );
}

export function getProgressStats(
  sessions: Session[],
  periodDays: number,
  now: Date = new Date(),
) {
  const today = calendarDay(now.getTime())!;
  const completed = sessions.filter(
    session => session.status === DailySessionStatus.Completed,
  );
  const completedDays = new Set(
    completed
      .map(session => calendarDay(session.completedAt))
      .filter((day): day is number => day !== null && day <= today),
  );
  let day = completedDays.has(today) ? today : today - 1;
  let streak = 0;
  while (completedDays.has(day)) {
    streak += 1;
    day -= 1;
  }

  const inPeriod = (value: unknown) => {
    const date = calendarDay(value);
    return date !== null && date >= today - periodDays + 1 && date <= today;
  };
  const periodSessions = completed.filter(session =>
    inPeriod(session.completedAt),
  );
  return {
    streak,
    daysActive: completedDays.size,
    completedSessions: completed.length,
    missions: sessions.filter(session => session.missionCompletedAt != null)
      .length,
    reflections: sessions.filter(session => session.reflectionId != null)
      .length,
    periodSessions: periodSessions.length,
    periodMissions: sessions.filter(session =>
      inPeriod(session.missionCompletedAt),
    ).length,
    periodReflections: periodSessions.filter(session => session.reflectionId)
      .length,
  };
}
