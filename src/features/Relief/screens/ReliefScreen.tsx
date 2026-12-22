import {
  AppAuthenticatedLayout,
  AppIcon,
  AppPatternArtwork,
  AppPressable,
} from '@/components';
import { ChevronRight, Flower2 } from 'lucide-react-native';

import { AppText } from '@/components/foundation/AppText';
import { BreathingOrbIcon } from '@/features/CalmSpace';
import { BreathingRoutes } from '@/features/Breathing';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { DrawerParamList } from '@/navigation/Drawer/DrawerParamList';
import { DrawerRoutes } from '@/navigation/Drawer/DrawerRoutes';
import { MeditationRoutes } from '@/features/Meditation';
import React from 'react';
import { TabRoutes } from '@/navigation/Tab/TabRoutes';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

export const ReliefScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>();

  const rows = [
    {
      key: 'meditation',
      title: t('app.locale.calm.home.meditation.title'),
      icon: Flower2,
      artwork: 'grid' as const,
      accessibilityLabel: 'meditation',
      onPress: () =>
        navigation.navigate(DrawerRoutes.Tabs, {
          screen: TabRoutes.MeditationTab,
          params: {
            screen: MeditationRoutes.MeditationLibrary,
            returnTo: 'relief',
          },
        }),
    },
    {
      key: 'breathing',
      title: t('app.locale.calm.home.breathing.title'),
      // eslint-disable-next-line react/no-unstable-nested-components
      icon: () => <BreathingOrbIcon size={34} />,
      artwork: 'bubbles' as const,
      accessibilityLabel: 'breathing',
      onPress: () =>
        navigation.navigate(DrawerRoutes.Tabs, {
          screen: TabRoutes.BreathingTab,
          params: {
            screen: BreathingRoutes.BreathingLibrary,
            returnTo: 'relief',
          },
        }),
    },
  ];

  return (
    <AppAuthenticatedLayout
      noBottomPadding
      backgroundClassName="bg-background-v2"
    >
      <View className="gap-3 mt-4">
        {rows.map(row => (
          <AppPressable
            key={row.key}
            accessibilityRole="button"
            accessibilityLabel={row.accessibilityLabel}
            className="flex-row items-center overflow-hidden rounded-[20px] border border-primary-v2/20 bg-surface-v2 px-4 py-4"
            onPress={row.onPress}
          >
            <AppPatternArtwork variant={row.artwork} className="w-2/5" />
            <View className="mr-4 h-12 w-12 items-center justify-center rounded-2xl bg-primary-v2/15">
              <AppIcon icon={row.icon} size={22} className="text-link-v2" />
            </View>
            <View className="flex-1">
              <AppText variant="lg" className="font-semibold text-text-v2">
                {row.title}
              </AppText>
            </View>
            <View className="h-9 w-9 items-center justify-center rounded-full bg-primary-v2/10">
              <AppIcon icon={ChevronRight} size={20} className="text-text-v2" />
            </View>
          </AppPressable>
        ))}
      </View>
    </AppAuthenticatedLayout>
  );
};
