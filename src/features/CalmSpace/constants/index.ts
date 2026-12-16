import type { PostSessionMood } from '../types';

export const POST_SESSION_MOOD_EMOJI: Record<PostSessionMood, string> = {
  muchCalmer: '😌',
  aLittleBetter: '🙂',
  aboutTheSame: '😐',
  stillOverwhelmed: '😮‍💨',
  preferNotToAnswer: '🤍',
};

export const formatClock = (totalSeconds: number) => {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

export const toMindfulMinutes = (seconds: number) =>
  Math.max(1, Math.ceil(seconds / 60));

export const createSessionId = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
