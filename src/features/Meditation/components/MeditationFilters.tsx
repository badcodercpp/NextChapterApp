import { AppIcon, AppPressable, AppText } from '@/components';
import {
  MEDITATION_CATEGORIES,
  MeditationCategory,
  MeditationDurationFilter,
} from '../types';

import { Heart } from 'lucide-react-native';
import { MEDITATION_CATEGORY_ICONS } from '../data';
import React from 'react';
import { ScrollView } from 'react-native';
import { cn } from '@/utils';
import { useTranslation } from 'react-i18next';

interface FilterChipProps {
  label: string;
  selected: boolean;
  icon?: React.ComponentType<any>;
  onPress(): void;
}

export function FilterChip({
  label,
  selected,
  icon,
  onPress,
}: FilterChipProps) {
  return (
    <AppPressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      className={cn(
        'mr-2 flex-row items-center rounded-full border px-3.5 py-2',
        selected
          ? 'border-primary-v2 bg-primary-v2/20'
          : 'border-primary-v2/25 bg-background-v2',
      )}
    >
      {icon && (
        <AppIcon
          icon={icon}
          size={14}
          className={cn(
            'mr-1.5',
            selected ? 'text-link-v2' : 'text-text-muted-v2',
          )}
        />
      )}
      <AppText
        variant="sm"
        className={cn(
          'font-medium',
          selected ? 'text-link-v2' : 'text-text-v2',
        )}
      >
        {label}
      </AppText>
    </AppPressable>
  );
}

interface MeditationCategoryFiltersProps {
  value: MeditationCategory | 'all';
  onChange(value: MeditationCategory | 'all'): void;
}

export function MeditationCategoryFilters({
  value,
  onChange,
}: MeditationCategoryFiltersProps) {
  const { t } = useTranslation();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="pr-4"
    >
      <FilterChip
        label={t('app.locale.meditation.filter.all')}
        selected={value === 'all'}
        onPress={() => onChange('all')}
      />
      {MEDITATION_CATEGORIES.map(category => (
        <FilterChip
          key={category}
          label={t(`app.locale.meditation.category.${category}`)}
          icon={MEDITATION_CATEGORY_ICONS[category]}
          selected={value === category}
          onPress={() => onChange(category)}
        />
      ))}
    </ScrollView>
  );
}

const DURATION_FILTERS: MeditationDurationFilter[] = [
  'all',
  'short',
  'medium',
  'long',
];

interface MeditationDurationFiltersProps {
  value: MeditationDurationFilter;
  onChange(value: MeditationDurationFilter): void;
  favoritesOnly: boolean;
  onToggleFavorites(): void;
}

export function MeditationDurationFilters({
  value,
  onChange,
  favoritesOnly,
  onToggleFavorites,
}: MeditationDurationFiltersProps) {
  const { t } = useTranslation();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerClassName="pr-4"
    >
      {DURATION_FILTERS.map(filter => (
        <FilterChip
          key={filter}
          label={t(`app.locale.meditation.duration.${filter}`)}
          selected={value === filter}
          onPress={() => onChange(filter)}
        />
      ))}
      <FilterChip
        label={t('app.locale.meditation.filter.favorites')}
        icon={Heart}
        selected={favoritesOnly}
        onPress={onToggleFavorites}
      />
    </ScrollView>
  );
}
