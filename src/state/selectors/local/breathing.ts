import { RootState } from '../../../state';
import { createSelector } from '@reduxjs/toolkit';

const selectBreathing = (state: RootState) => state.app.breathing;

export const selectBreathingPreferences = createSelector(
  [selectBreathing],
  data => data.preferences,
);

export const selectCustomBreathingPattern = createSelector(
  [selectBreathing],
  data => data.customPattern,
);

export const selectBreathingSessions = createSelector(
  [selectBreathing],
  data => data.sessions,
);
