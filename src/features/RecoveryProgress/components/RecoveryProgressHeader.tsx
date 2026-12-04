import { AppIcon, AppPressable, AppText } from '@/components';

import { Share2 } from 'lucide-react-native';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

interface RecoveryProgressHeaderProps {
  onSharePress?: () => void;
}

export function RecoveryProgressHeader({
  onSharePress,
}: RecoveryProgressHeaderProps) {
  const { t } = useTranslation();

  return (
    <View className="w-full">
      {/* Header */}
      <View className="flex-row items-start justify-between">
        <View className="flex-1 pr-4">
          <AppText variant="xl" className="font-bold text-primary">
            {t('app.locale.screen.misc.recoveryProgress')}
          </AppText>

          <AppText variant="sm" className="mt-1 text-text-muted">
            {t('app.locale.screen.misc.trackYourHealingJourney')}
          </AppText>
        </View>

        {/* Share */}
        {onSharePress && (
          <AppPressable
            onPress={onSharePress}
            className="
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              border
              border-primary/50
              bg-primary/[0.08]
            "
            accessibilityRole="button"
            accessibilityLabel="Share recovery progress"
          >
            <AppIcon
              icon={Share2}
              size={24}
              className="text-primary"
              strokeWidth={2.5}
            />
          </AppPressable>
        )}
      </View>
    </View>
  );
}
