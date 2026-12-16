import authtokenSlice from '@/state/slices/local/authtoken';
import breathingSlice from '@/state/slices/local/breathing';
import { combineSlices } from '@reduxjs/toolkit';
import editJournalTargetSlice from '@/state/slices/local/editJournalTarget';
import meditationSlice from '@/state/slices/local/meditation';
import preferencesSlice from '@/state/slices/local/preferences';

export const getCombinedSlices = () => {
  return combineSlices(
    // local state
    authtokenSlice,
    editJournalTargetSlice,
    preferencesSlice,
    meditationSlice,
    breathingSlice,
  );
};
