import { ChevronRight, Info, LogOut } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { AppIcon } from '@/components';
import { AppText } from '@/components/foundation/AppText';
import DeviceInfo from 'react-native-device-info';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface Props {
  onLogout: () => void;
}

export function DrawerFooter({ onLogout }: Props) {
  const { t } = useTranslation();
  const version = DeviceInfo.getVersion();

  return (
    <View>
      <Pressable
        onPress={onLogout}
        accessibilityRole="button"
        accessibilityLabel="Log Out"
        className="mx-4 flex-row items-center rounded-2xl border border-border bg-surface p-2"
      >
        <View className="h-10 w-10 items-center justify-center rounded-xl bg-error/15">
          <AppIcon icon={LogOut} size={22} className="text-error" />
        </View>
        <AppText variant="lg" className="ml-3 flex-1">
          {t('app.locale.screen.misc.signOut')}
        </AppText>
        <View className="pr-1">
          <AppIcon icon={ChevronRight} size={18} className="text-text" />
        </View>
      </Pressable>

      <View className="mx-6 mt-3 flex-row items-center justify-center border-t border-border pt-3">
        <AppIcon icon={Info} size={16} className="text-text-secondary" />
        <AppText variant="sm" className="ml-2 text-text-secondary">
          Version {version}
        </AppText>
      </View>
    </View>
  );
}
