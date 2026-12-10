import { StyleSheet, View } from 'react-native';

import { AppConfirmModal } from '@/components';
import { DrawerActions } from '@react-navigation/native';
import { DrawerContentComponentProps } from '@react-navigation/drawer';
import { DrawerFooter } from './DrawerFooter';
import { DrawerHeader } from './DrawerHeader';
import { DrawerItem } from './DrawerItem';
import { DrawerPremiumCard } from './DrawerPremiumCard';
import { DrawerRoutes } from '@/navigation/Drawer/DrawerRoutes';
import { DrawerStats } from './DrawerStats';
import LinearGradient from 'react-native-linear-gradient';
import React from 'react';
import { getSettingsMenu } from './constants';
import { rateKhudSeDirectly } from '@/services/review/app-review.service';
import { styles } from './styles';
import { useCSSVariable } from 'uniwind';
import { useOptimisticLogout } from '@/features/Profile/hooks/useOptimisticLogout';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

export function CustomDrawerComponent({
  navigation,
  state,
}: DrawerContentComponentProps) {
  const insets = useSafeAreaInsets();
  const [confirmLogout, setConfirmLogout] = React.useState(false);
  const { t } = useTranslation();
  const { logoutCurrentDevice, logoutAllDevices } = useOptimisticLogout();
  const primary = useCSSVariable('--color-primary');
  const primaryHex =
    typeof primary === 'string' && /^#[0-9a-f]{6}$/i.test(primary)
      ? primary
      : '#7c3aed';
  // A faint primary glow at the top of the themed background (8-digit hex alpha).
  const gradientColors = [
    `${primaryHex}26`,
    `${primaryHex}0d`,
    `${primaryHex}00`,
  ];

  const currentRoute = state.routeNames[state.index];

  const navigate = (route: string) => {
    navigation.navigate(route as never);

    navigation.dispatch(DrawerActions.closeDrawer());
  };

  return (
    <View className="flex-1 bg-background">
      <LinearGradient
        colors={gradientColors}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={[
          styles.container,
          {
            paddingTop: Math.max(insets.top - 8, 0),
            paddingBottom: Math.max(insets.bottom * 0.5, 8),
            marginBottom: Math.max(insets.bottom * 0.5, 8),
          },
        ]}
      >
        <DrawerHeader />

        <DrawerStats />

        <View style={styles.menu}>
          {getSettingsMenu().map(item => (
            <DrawerItem
              key={item.id}
              item={item}
              focused={currentRoute === item.route}
              onPress={() => {
                if (item.route === DrawerRoutes.RateUs) {
                  rateKhudSeDirectly();
                  return;
                }
                navigate(item.route);
              }}
            />
          ))}
        </View>

        <DrawerPremiumCard onPress={() => navigate(DrawerRoutes.Premium)} />

        <View style={styles.spacer} />

        <DrawerFooter onLogout={() => setConfirmLogout(true)} />
      </View>

      <AppConfirmModal
        visible={confirmLogout}
        title={t('app.locale.screen.misc.pleaseSelectLogOut')}
        message={t('app.locale.screen.misc.pleaseSelectLogOut.message')}
        confirmText={t('app.locale.screen.misc.currentDevice')}
        cancelText={t('app.locale.screen.misc.allDevices')}
        onCancel={logoutAllDevices}
        onConfirm={logoutCurrentDevice}
        onBackdropPress={() => setConfirmLogout(false)}
      />
    </View>
  );
}

export const CustomDrawer = (props: DrawerContentComponentProps) => (
  <CustomDrawerComponent {...props} />
);
