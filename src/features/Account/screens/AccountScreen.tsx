import {
  AppAuthenticatedLayout,
  AppIcon,
  AppPatternArtwork,
  AppPressable,
} from '@/components';
import {
  ChevronRight,
  FileText,
  HeartHandshake,
  SettingsIcon,
  ShieldCheck,
  User,
} from 'lucide-react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';

import { AppText } from '@/components/foundation/AppText';
import { DrawerParamList } from '@/navigation/Drawer/DrawerParamList';
import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

export const AccountScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp<DrawerParamList>>();

  const rows = [
    {
      key: 'profile',
      title: t('app.locale.settingMenu.profile'),
      icon: User,
      artwork: 'grid' as const,
      accessibilityLabel: 'profile',
      onPress: () => navigation.navigate('Profile'),
    },
    {
      key: 'settings',
      title: t('app.locale.settingMenu.settings'),
      icon: SettingsIcon,
      artwork: 'bubbles' as const,
      accessibilityLabel: 'settings',
      onPress: () => navigation.navigate('Settings'),
    },
    {
      key: 'about',
      title: t('app.locale.settingMenu.about'),
      icon: HeartHandshake,
      artwork: 'bubbles' as const,
      accessibilityLabel: 'about',
      onPress: () => navigation.navigate('About'),
    },
    {
      key: 'PrivacyPolicy',
      title: t('app.locale.settingMenu.privacyPolicy'),
      icon: ShieldCheck,
      artwork: 'bubbles' as const,
      accessibilityLabel: 'privacyPolicy',
      onPress: () =>
        navigation.navigate('AppWebView', {
          type: 'privacy',
        }),
    },
    {
      key: 'TermsOfService',
      title: t('app.locale.settingMenu.termsOfService'),
      icon: FileText,
      artwork: 'bubbles' as const,
      accessibilityLabel: 'termsOfService',
      onPress: () =>
        navigation.navigate('AppWebView', {
          type: 'terms',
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
