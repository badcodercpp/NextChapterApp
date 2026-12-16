import { RootState } from '../../../state';
import { createSelector } from '@reduxjs/toolkit';

const selectMeditation = (state: RootState) => state.app.meditation;

export const selectMeditationFavorites = createSelector(
  [selectMeditation],
  data => data.favorites,
);

export const selectMeditationProgressMap = createSelector(
  [selectMeditation],
  data => data.progress,
);

export const selectRecentlyPlayedMeditations = createSelector(
  [selectMeditation],
  data => data.recentlyPlayed,
);

export const selectMeditationSessions = createSelector(
  [selectMeditation],
  data => data.sessions,
);

export const selectAmbientSoundId = createSelector(
  [selectMeditation],
  data => data.ambientSoundId,
);

export const selectAmbientVolume = createSelector(
  [selectMeditation],
  data => data.ambientVolume,
);

export const selectNarrationVolume = createSelector(
  [selectMeditation],
  data => data.narrationVolume,
);

export const selectPlaybackRate = createSelector(
  [selectMeditation],
  data => data.playbackRate,
);
