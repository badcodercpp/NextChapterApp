import type { AudioSource } from '@/services/audio';
import type { CalmSessionRecordBase } from '@/features/CalmSpace/types';

export const MEDITATION_CATEGORIES = [
  'heartbreak',
  'lettingGo',
  'selfLove',
  'stressRelief',
  'overthinking',
  'loneliness',
  'sleep',
  'innerPeace',
  'morningMindfulness',
] as const;

export type MeditationCategory = (typeof MEDITATION_CATEGORIES)[number];

export type MeditationDurationFilter = 'all' | 'short' | 'medium' | 'long';

/** Generative artwork variants rendered with SVG so every card looks distinct. */
export type MeditationArtworkStyle =
  | 'dawn'
  | 'dusk'
  | 'ocean'
  | 'moon'
  | 'bloom'
  | 'horizon'
  | 'mist'
  | 'ember';

export interface MeditationNarrator {
  id: string;
  name: string;
  tagline: string;
}

export interface MeditationAudio {
  source: AudioSource;
  /**
   * True when the bundled audio is a development placeholder rather than the
   * real narration. The UI surfaces this honestly instead of pretending.
   */
  placeholder: boolean;
}

export interface Meditation {
  id: string;
  title: string;
  description: string;
  whatToExpect: string[];
  /** Catalog length in minutes (what the real narration will be). */
  durationMinutes: number;
  category: MeditationCategory;
  narratorId: string;
  artwork: MeditationArtworkStyle;
  premium: boolean;
  featured?: boolean;
  audio: MeditationAudio;
}

export interface MeditationProgress {
  positionSeconds: number;
  durationSeconds: number;
  updatedAt: string;
}

export interface MeditationSessionRecord extends CalmSessionRecordBase {
  kind: 'meditation';
  meditationId: string;
  title: string;
  completed: boolean;
}

export type AmbientSoundId =
  | 'silence'
  | 'gentleRain'
  | 'oceanWaves'
  | 'forest'
  | 'flowingRiver'
  | 'nightRain'
  | 'softWind';

export interface AmbientSound {
  id: AmbientSoundId;
  /** `null` for silence or sounds whose asset is not available yet. */
  source: AudioSource | null;
}

export const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5] as const;
export type PlaybackRate = (typeof PLAYBACK_RATES)[number];
