import { AppIcon, AppText } from '@/components';
import { Pressable, View } from 'react-native';

import React from 'react';
import { Search } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';

interface JournalHeaderProps {
  onSearchPress?: () => void;
  enableSearch?: boolean;
  title?: string;
  description?: string;
}

export function JournalHeader({
  onSearchPress,
  enableSearch = false,
  title,
  description,
}: JournalHeaderProps) {
  const { t } = useTranslation();

  return (
    <View className="bg-background">
      <View className="flex-row items-center justify-between">
        {/* Title */}
        <View className="flex-1">
          <AppText className="text-2xl text-primary">
            {title ?? t('app.locale.screen.misc.journal')}
          </AppText>

          <AppText className="text-sm text-text-secondary">
            {description ?? t('app.locale.screen.misc.yourSafeSpace')}
          </AppText>
        </View>

        {/* Actions */}
        {enableSearch && (
          <View className="ml-4 flex-row gap-4">
            <Pressable
              onPress={onSearchPress}
              className="items-center justify-center "
            >
              <AppIcon icon={Search} size={28} />
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}
