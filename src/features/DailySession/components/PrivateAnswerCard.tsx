import { AppCard, AppIcon, AppPressable, AppText } from '@/components';

import { Lock } from 'lucide-react-native';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

interface PrivateAnswerCardProps {
  onPress?: () => void;
}

export function PrivateAnswerCard({ onPress }: PrivateAnswerCardProps) {
  const { t } = useTranslation();

  return (
    <AppCard
      decorated
      className="overflow-hidden rounded-[22px] border border-primary-v2/30 bg-background-v2 p-3.5"
    >
      <View
        pointerEvents="none"
        className="absolute inset-0 bg-primary-v2/10"
      />
      <AppPressable onPress={onPress} className="flex-row items-center">
        <View className="h-10 w-10 items-center justify-center rounded-[14px] bg-primary-v2/20">
          <AppIcon icon={Lock} size={22} className="text-link-v2" />
        </View>

        <View className="ml-3 flex-1">
          <AppText
            variant="sm"
            className="font-semibold leading-5 text-link-v2"
          >
            {t('app.locale.screen.misc.yourAnswerIsPrivate')}
          </AppText>

          <AppText variant="xs" className="mt-1 leading-4 text-text-muted-v2">
            {t('app.locale.screen.misc.onlyYouAndYourAiCoach')}
          </AppText>
        </View>
      </AppPressable>
    </AppCard>
  );
}
