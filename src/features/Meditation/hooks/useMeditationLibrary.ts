import { MEDITATIONS, getMeditationById } from '../data';
import type {
  Meditation,
  MeditationCategory,
  MeditationDurationFilter,
  MeditationProgress,
} from '../types';
import {
  selectMeditationFavorites,
  selectMeditationProgressMap,
  selectRecentlyPlayedMeditations,
} from '@/state/selectors';
import { useCallback, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import type { AppDispatch } from '@/state';
import { toggleMeditationFavorite } from '@/state/slices/local/meditation';

const matchesDuration = (
  meditation: Meditation,
  filter: MeditationDurationFilter,
) => {
  switch (filter) {
    case 'short':
      return meditation.durationMinutes <= 5;
    case 'medium':
      return meditation.durationMinutes > 5 && meditation.durationMinutes <= 10;
    case 'long':
      return meditation.durationMinutes > 10;
    default:
      return true;
  }
};

export function useMeditationFavorites() {
  const dispatch = useDispatch<AppDispatch>();
  const favorites = useSelector(selectMeditationFavorites);
  const isFavorite = useCallback(
    (id: string) => favorites.includes(id),
    [favorites],
  );
  const toggleFavorite = useCallback(
    (id: string) => dispatch(toggleMeditationFavorite(id)),
    [dispatch],
  );
  return { favorites, isFavorite, toggleFavorite };
}

export function useMeditationProgress() {
  const progressMap = useSelector(selectMeditationProgressMap);
  const getProgress = useCallback(
    (id: string): MeditationProgress | undefined => progressMap[id],
    [progressMap],
  );
  const getProgressRatio = useCallback(
    (id: string) => {
      const progress = progressMap[id];
      if (!progress || progress.durationSeconds <= 0) {
        return 0;
      }
      return Math.min(1, progress.positionSeconds / progress.durationSeconds);
    },
    [progressMap],
  );
  return { progressMap, getProgress, getProgressRatio };
}

export function useMeditationLibrary() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<MeditationCategory | 'all'>('all');
  const [duration, setDuration] = useState<MeditationDurationFilter>('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const { favorites } = useMeditationFavorites();
  const recentlyPlayedIds = useSelector(selectRecentlyPlayedMeditations);

  const normalizedQuery = query.trim().toLowerCase();

  const results = useMemo(
    () =>
      MEDITATIONS.filter(meditation => {
        if (category !== 'all' && meditation.category !== category) {
          return false;
        }
        if (!matchesDuration(meditation, duration)) {
          return false;
        }
        if (favoritesOnly && !favorites.includes(meditation.id)) {
          return false;
        }
        if (!normalizedQuery) {
          return true;
        }
        return (
          meditation.title.toLowerCase().includes(normalizedQuery) ||
          meditation.description.toLowerCase().includes(normalizedQuery)
        );
      }),
    [category, duration, favoritesOnly, favorites, normalizedQuery],
  );

  const recentlyPlayed = useMemo(
    () =>
      recentlyPlayedIds
        .map(getMeditationById)
        .filter((item): item is Meditation => !!item),
    [recentlyPlayedIds],
  );

  const featured = useMemo(
    () => MEDITATIONS.find(item => item.featured) ?? MEDITATIONS[0],
    [],
  );

  const isFiltering =
    !!normalizedQuery ||
    category !== 'all' ||
    duration !== 'all' ||
    favoritesOnly;

  const resetFilters = useCallback(() => {
    setQuery('');
    setCategory('all');
    setDuration('all');
    setFavoritesOnly(false);
  }, []);

  return {
    query,
    setQuery,
    category,
    setCategory,
    duration,
    setDuration,
    favoritesOnly,
    setFavoritesOnly,
    results,
    recentlyPlayed,
    featured,
    isFiltering,
    resetFilters,
  };
}
