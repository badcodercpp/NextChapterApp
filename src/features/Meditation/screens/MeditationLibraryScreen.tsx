import {
  AppAuthenticatedLayout,
  AppButton,
  AppIcon,
  AppSearchBar,
  AppText,
} from '@/components';
import {
  FeaturedMeditationCard,
  MeditationCard,
  MeditationCategoryFilters,
  MeditationDurationFilters,
  RecentlyPlayedRow,
} from '../components';
import {
  useMeditationAccess,
  useMeditationFavorites,
  useMeditationLibrary,
  useMeditationProgress,
} from '../hooks';

import type { Meditation } from '../types';
import type { MeditationNavigationProp } from '../navigation/MeditationStackParamList';
import { MeditationRoutes } from '../navigation/MeditationRoutes';
import React from 'react';
import { Search } from 'lucide-react-native';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

export function MeditationLibraryScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<MeditationNavigationProp>();
  const library = useMeditationLibrary();
  const { isFavorite, toggleFavorite } = useMeditationFavorites();
  const { getProgressRatio } = useMeditationProgress();
  const { isLocked, requestAccess } = useMeditationAccess();

  const openDetails = (meditation: Meditation) =>
    navigation.navigate(MeditationRoutes.MeditationDetails, {
      meditationId: meditation.id,
    });

  const play = (meditation: Meditation) => {
    if (isLocked(meditation)) {
      requestAccess();
      return;
    }
    navigation.navigate(MeditationRoutes.MeditationPlayer, {
      meditationId: meditation.id,
    });
  };

  return (
    <AppAuthenticatedLayout keyboard={false} noBottomPadding>
      <View className="mt-4">
        <FeaturedMeditationCard
          meditation={library.featured}
          favorite={isFavorite(library.featured.id)}
          onPress={() => openDetails(library.featured)}
          onPlay={() => play(library.featured)}
          onToggleFavorite={() => toggleFavorite(library.featured.id)}
        />
      </View>

      <View className="mt-5">
        <AppSearchBar
          variant="v2"
          value={library.query}
          onChangeText={library.setQuery}
          placeholder={t('app.locale.meditation.searchPlaceholder')}
          accessibilityLabel={t('app.locale.meditation.searchPlaceholder')}
        />
      </View>

      <View className="mt-4 -mr-4">
        <MeditationCategoryFilters
          value={library.category}
          onChange={library.setCategory}
        />
      </View>

      <View className="mt-3">
        <MeditationDurationFilters
          value={library.duration}
          onChange={library.setDuration}
          favoritesOnly={library.favoritesOnly}
          onToggleFavorites={() =>
            library.setFavoritesOnly(!library.favoritesOnly)
          }
        />
      </View>

      {!library.isFiltering && library.recentlyPlayed.length > 0 && (
        <View className="mt-5 -mr-4">
          <RecentlyPlayedRow
            meditations={library.recentlyPlayed}
            getProgress={getProgressRatio}
            onPress={openDetails}
          />
        </View>
      )}

      <View className="mt-5 flex-row items-end justify-between">
        <AppText variant="lg" className="font-semibold text-text-v2">
          {t(
            library.isFiltering
              ? 'app.locale.meditation.results'
              : 'app.locale.meditation.allMeditations',
          )}
        </AppText>
        <AppText variant="xs" className="text-text-muted-v2">
          {t('app.locale.meditation.resultCount', {
            count: library.results.length,
          })}
        </AppText>
      </View>

      <View className="mt-3 gap-3">
        {library.results.map(meditation => (
          <MeditationCard
            key={meditation.id}
            meditation={meditation}
            favorite={isFavorite(meditation.id)}
            progress={getProgressRatio(meditation.id)}
            locked={isLocked(meditation)}
            onPress={() => openDetails(meditation)}
            onPlay={() => play(meditation)}
            onToggleFavorite={() => toggleFavorite(meditation.id)}
          />
        ))}
        {library.results.length === 0 && (
          <View className="items-center rounded-[24px] border border-dashed border-primary-v2/30 px-6 py-10">
            <View className="h-14 w-14 items-center justify-center rounded-full bg-primary-v2/15">
              <AppIcon icon={Search} size={24} className="text-link-v2" />
            </View>
            <AppText
              variant="md"
              className="mt-4 text-center font-semibold text-text-v2"
            >
              {t('app.locale.meditation.empty.title')}
            </AppText>
            <AppText
              variant="sm"
              className="mt-1 text-center leading-5 text-text-muted-v2"
            >
              {t('app.locale.meditation.empty.description')}
            </AppText>
            <AppButton
              title={t('app.locale.meditation.empty.reset')}
              variant="outline"
              size="sm"
              fullWidth={false}
              className="mt-5 rounded-full border-primary-v2 px-5"
              onPress={library.resetFilters}
            />
          </View>
        )}
      </View>
    </AppAuthenticatedLayout>
  );
}
