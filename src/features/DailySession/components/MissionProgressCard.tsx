import { AppCard, AppIcon, AppPressable, AppText } from '@/components';
import { ChartNoAxesColumnIncreasing, ChevronRight } from 'lucide-react-native';

import React from 'react';
import { View } from 'react-native';
import { useMissionMetadata } from '@/features/CommonFeature/hooks/useMissionMetadata';
import { useTranslation } from 'react-i18next';

interface MissionProgressCardProps {
  onWhyPress?: () => void;
}

export function MissionProgressCard({ onWhyPress }: MissionProgressCardProps) {
  const { isMissionStarted, getMissionProgress } = useMissionMetadata();

  const { t } = useTranslation();

  const { progress, started, completed, total } = getMissionProgress();

  return (
    <AppCard
      decorated
      className="overflow-hidden rounded-[26px] border border-primary-v2/40 bg-background-v2 p-5"
    >
      <View
        pointerEvents="none"
        className="absolute inset-0 bg-primary-v2/10"
      />
      <View className="flex-row flex-wrap items-center justify-between gap-3">
        <View className="shrink">
          <AppPressable
            onPress={() => {}}
            className="flex-row items-center justify-between"
          >
            <AppIcon
              icon={ChartNoAxesColumnIncreasing}
              size={22}
              className="mr-2 text-link-v2"
            />
            <AppText variant="md" className="font-bold text-link-v2">
              {t('app.locale.screen.misc.yourProgress')}
            </AppText>
          </AppPressable>
          <AppText variant="lg" className="mt-2 font-bold text-text-v2">
            {started} / {total} {t('app.locale.screen.misc.started')}
          </AppText>
          {isMissionStarted && (
            <AppText variant="lg" className="mt-2 font-bold text-text-v2">
              {completed} / {total} {t('app.locale.screen.misc.completed')}
            </AppText>
          )}
        </View>
        <View>
          <AppPressable
            onPress={onWhyPress}
            className="flex-row items-center rounded-full border border-primary-v2/50 bg-primary-v2/10 px-3 py-2"
          >
            <AppText variant="sm" className="font-semibold text-link-v2">
              {t('app.locale.screen.misc.whyMission')}
            </AppText>

            <AppIcon
              icon={ChevronRight}
              size={18}
              className="ml-1 text-link-v2"
            />
          </AppPressable>
        </View>
      </View>

      <View className="mt-5 relative h-2.5 overflow-hidden rounded-full bg-primary-v2/25">
        <View
          className="absolute left-0 top-0 h-full rounded-full bg-primary-v2"
          style={{
            width: `${Math.max(progress * 100, 0)}%`,
          }}
        />
      </View>
    </AppCard>
  );
}
