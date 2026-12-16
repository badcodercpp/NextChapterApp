import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import type {
  BreathingPattern,
  BreathingPreferences,
  BreathingSessionRecord,
} from '@/features/Breathing/types';

const MAX_HISTORY = 200;

export interface BreathingState {
  preferences: BreathingPreferences;
  customPattern: BreathingPattern;
  sessions: BreathingSessionRecord[];
}

const initialState: BreathingState = {
  preferences: {
    durationMinutes: 3,
    animationStyle: 'orb',
    voiceGuidance: true,
    hapticFeedback: true,
    ambientSound: false,
    includeHolds: true,
  },
  customPattern: {
    inhaleSeconds: 4,
    holdSeconds: 0,
    exhaleSeconds: 6,
    restSeconds: 0,
  },
  sessions: [],
};

const breathingSlice = createSlice({
  name: 'breathing',
  initialState,
  reducers: {
    updateBreathingPreferences: (
      state,
      action: PayloadAction<Partial<BreathingPreferences>>,
    ) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },

    setCustomBreathingPattern: (
      state,
      action: PayloadAction<BreathingPattern>,
    ) => {
      state.customPattern = action.payload;
    },

    recordBreathingSession: (
      state,
      action: PayloadAction<BreathingSessionRecord>,
    ) => {
      state.sessions = [action.payload, ...state.sessions].slice(
        0,
        MAX_HISTORY,
      );
    },

    setBreathingSessionMood: (
      state,
      action: PayloadAction<{
        sessionId: string;
        mood: BreathingSessionRecord['mood'];
      }>,
    ) => {
      const session = state.sessions.find(
        item => item.id === action.payload.sessionId,
      );
      if (session) {
        session.mood = action.payload.mood;
      }
    },
  },
});

export const {
  updateBreathingPreferences,
  setCustomBreathingPattern,
  recordBreathingSession,
  setBreathingSessionMood,
} = breathingSlice.actions;

export default breathingSlice;
