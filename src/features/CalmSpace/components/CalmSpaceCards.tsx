import { AppCard, AppIcon, AppPressable, AppText } from '@/components';
import { Clock3, Flower2, Play } from 'lucide-react-native';

import { AppPatternArtwork } from '@/components/foundation/AppCard/AppCard';
import { BreathingOrbIcon } from './BreathingOrbIcon';
import React from 'react';
import { View } from 'react-native';
import { useCalmPalette } from '../hooks/useCalmPalette';
import { useTranslation } from 'react-i18next';

interface CalmSpaceCardProps {
  title: string;
  subtitle: string;
  duration: string;
  actionLabel: string;
  artwork: 'rings' | 'waves' | 'bubbles' | 'sparkles';
  icon: React.ReactNode;
  onPress?: () => void;
}

function CalmSpaceCard({
  title,
  subtitle,
  duration,
  actionLabel,
  artwork,
  icon,
  onPress,
}: CalmSpaceCardProps) {
  const palette = useCalmPalette();
  return (
    <AppPressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${actionLabel}`}
      className="w-[48%]"
      onPress={onPress}
    >
      <AppCard
        lockExempt
        className="flex-1 overflow-hidden rounded-[24px] border border-primary-v2/30 bg-background-v2 p-3.5"
      >
        <View
          pointerEvents="none"
          className="absolute inset-0 bg-primary-v2/5"
        />
        <AppPatternArtwork variant={artwork} className="h-2/3 w-2/3" />

        <View className="h-11 w-11 items-center justify-center rounded-[14px] bg-primary-v2/15">
          {icon}
        </View>

        <View className="mt-3 flex-1">
          <AppText
            variant="md"
            className="font-semibold text-text-v2"
            numberOfLines={1}
          >
            {title}
          </AppText>
          <AppText
            variant="xs"
            className="mt-1 leading-5 text-text-muted-v2"
            numberOfLines={2}
          >
            {subtitle}
          </AppText>
          <View className="mt-2 flex-row items-center">
            <AppIcon icon={Clock3} size={13} className="text-text-muted-v2" />
            <AppText variant="xs" className="ml-1 text-text-muted-v2">
              {duration}
            </AppText>
          </View>
        </View>

        <View className="mt-4 flex-row items-center justify-between rounded-[14px] border border-primary-v2/25 bg-primary-v2/15 px-2.5 py-2.5">
          <AppText
            variant="xs"
            className="flex-1 font-semibold text-link-v2"
            numberOfLines={1}
          >
            {actionLabel}
          </AppText>
          <View className="ml-1 h-6 w-6 items-center justify-center rounded-full bg-primary-v2">
            <AppIcon
              icon={Play}
              size={12}
              className="text-on-primary-v2"
              fill={palette.onPrimary}
            />
          </View>
        </View>
      </AppCard>
    </AppPressable>
  );
}

interface CalmSpaceCardsProps {
  onOpenMeditation?: () => void;
  onOpenBreathing?: () => void;
}

export function CalmSpaceCards({
  onOpenMeditation,
  onOpenBreathing,
}: CalmSpaceCardsProps) {
  const { t } = useTranslation();

  return (
    <View>
      <AppText variant="lg" className="mb-3 font-semibold text-text-v2">
        {t('app.locale.calm.home.sectionTitle')}
      </AppText>
      <View className="flex-row items-stretch justify-between">
        <CalmSpaceCard
          title={t('app.locale.calm.home.meditation.title')}
          subtitle={t('app.locale.calm.home.meditation.subtitle')}
          duration={t('app.locale.calm.home.meditation.duration')}
          actionLabel={t('app.locale.calm.home.meditation.action')}
          artwork="rings"
          icon={<AppIcon icon={Flower2} size={24} className="text-link-v2" />}
          onPress={onOpenMeditation}
        />
        <CalmSpaceCard
          title={t('app.locale.calm.home.breathing.title')}
          subtitle={t('app.locale.calm.home.breathing.subtitle')}
          duration={t('app.locale.calm.home.breathing.duration')}
          actionLabel={t('app.locale.calm.home.breathing.action')}
          artwork="waves"
          icon={<BreathingOrbIcon size={34} />}
          onPress={onOpenBreathing}
        />
      </View>
    </View>
  );
}
