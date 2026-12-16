export const POST_SESSION_MOODS = [
  'muchCalmer',
  'aLittleBetter',
  'aboutTheSame',
  'stillOverwhelmed',
  'preferNotToAnswer',
] as const;

export type PostSessionMood = (typeof POST_SESSION_MOODS)[number];

export type CalmSessionKind = 'meditation' | 'breathing';

export interface CalmSessionRecordBase {
  id: string;
  kind: CalmSessionKind;
  /** ISO timestamp. */
  completedAt: string;
  /** Mindful minutes credited for the session (rounded up, minimum 1). */
  mindfulMinutes: number;
  mood?: PostSessionMood;
}
