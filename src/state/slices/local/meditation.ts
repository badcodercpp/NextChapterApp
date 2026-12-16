import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import type {
  AmbientSoundId,
  MeditationProgress,
  MeditationSessionRecord,
  PlaybackRate,
} from '@/features/Meditation/types';

const MAX_RECENT = 10;
const MAX_HISTORY = 200;

export interface MeditationState {
  favorites: string[];
  progress: Record<string, MeditationProgress>;
  recentlyPlayed: string[];
  sessions: MeditationSessionRecord[];
  ambientSoundId: AmbientSoundId;
  ambientVolume: number;
  narrationVolume: number;
  playbackRate: PlaybackRate;
}

const initialState: MeditationState = {
  favorites: [],
  progress: {},
  recentlyPlayed: [],
  sessions: [],
  ambientSoundId: 'silence',
  ambientVolume: 0.4,
  narrationVolume: 1,
  playbackRate: 1,
};

const meditationSlice = createSlice({
  name: 'meditation',
  initialState,
  reducers: {
    toggleMeditationFavorite: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.favorites = state.favorites.includes(id)
        ? state.favorites.filter(item => item !== id)
        : [id, ...state.favorites];
    },

    markMeditationPlayed: (state, action: PayloadAction<string>) => {
      state.recentlyPlayed = [
        action.payload,
        ...state.recentlyPlayed.filter(id => id !== action.payload),
      ].slice(0, MAX_RECENT);
    },

    saveMeditationProgress: (
      state,
      action: PayloadAction<{ id: string } & MeditationProgress>,
    ) => {
      const { id, ...progress } = action.payload;
      state.progress[id] = progress;
    },

    clearMeditationProgress: (state, action: PayloadAction<string>) => {
      delete state.progress[action.payload];
    },

    recordMeditationSession: (
      state,
      action: PayloadAction<MeditationSessionRecord>,
    ) => {
      state.sessions = [action.payload, ...state.sessions].slice(
        0,
        MAX_HISTORY,
      );
    },

    setMeditationSessionMood: (
      state,
      action: PayloadAction<{
        sessionId: string;
        mood: MeditationSessionRecord['mood'];
      }>,
    ) => {
      const session = state.sessions.find(
        item => item.id === action.payload.sessionId,
      );
      if (session) {
        session.mood = action.payload.mood;
      }
    },

    setAmbientSound: (state, action: PayloadAction<AmbientSoundId>) => {
      state.ambientSoundId = action.payload;
    },

    setAmbientVolume: (state, action: PayloadAction<number>) => {
      state.ambientVolume = Math.min(1, Math.max(0, action.payload));
    },

    setNarrationVolume: (state, action: PayloadAction<number>) => {
      state.narrationVolume = Math.min(1, Math.max(0, action.payload));
    },

    setPlaybackRate: (state, action: PayloadAction<PlaybackRate>) => {
      state.playbackRate = action.payload;
    },
  },
});

export const {
  toggleMeditationFavorite,
  markMeditationPlayed,
  saveMeditationProgress,
  clearMeditationProgress,
  recordMeditationSession,
  setMeditationSessionMood,
  setAmbientSound,
  setAmbientVolume,
  setNarrationVolume,
  setPlaybackRate,
} = meditationSlice.actions;

export default meditationSlice;
