import { AppIcon, AppPressable, AppText } from '@/components';
import { ArrowRight, Pencil } from 'lucide-react-native';

import { ProfileNavigationProp } from '@/features/Profile/navigation/types';
import { View } from 'react-native';
import { cn } from '@/utils';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

interface ProfileCompletionActionsProps {
  disabled?: boolean;
}

export function ProfileCompletionActions({
  disabled = false,
}: ProfileCompletionActionsProps) {
  const navigation = useNavigation<ProfileNavigationProp>();

  const { t } = useTranslation();

  return (
    <View className="w-full">
      {/* Go To Dashboard */}
      <AppPressable
        onPress={() => {
          navigation.replace('ProfileScreen');
        }}
        disabled={disabled}
        className={cn(
          'min-h-14 w-full flex-row items-center justify-center py-3',
          'rounded-[22px]',
          'bg-primary-v2',
          disabled && 'opacity-50',
        )}
        accessibilityRole="button"
        accessibilityLabel="Go to Dashboard"
      >
        <AppText variant="lg" className="font-semibold text-on-primary-v2">
          {t('app.locale.screen.misc.goToProfileNow')}
        </AppText>

        <AppIcon
          icon={ArrowRight}
          size={24}
          className="ml-4 text-on-primary-v2"
          strokeWidth={2.5}
        />
      </AppPressable>

      {/* Edit Profile */}
      <AppPressable
        onPress={() => {
          navigation.replace('EditProfileScreen');
        }}
        disabled={disabled}
        className={cn(
          'mt-4 min-h-14 w-full flex-row items-center justify-center py-3',
          'rounded-[22px]',
          'border border-border-v2 bg-surface-v2/40',
          disabled && 'opacity-50',
        )}
        accessibilityRole="button"
        accessibilityLabel="Edit Profile Again"
      >
        <AppIcon
          icon={Pencil}
          size={24}
          className="mr-3 text-text-muted-v2"
          strokeWidth={2.4}
        />

        <AppText variant="md" className="font-semibold text-text-muted-v2">
          {t('app.locale.screen.misc.editProfileAgain')}
        </AppText>
      </AppPressable>
    </View>
  );
}
