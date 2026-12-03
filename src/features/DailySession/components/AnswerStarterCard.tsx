import { AppCard, AppIcon, AppPressable, AppText } from '@/components';

import { Lightbulb } from 'lucide-react-native';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

interface AnswerStarterCardProps {
  options?: string[];
  onSelect?: (option: string) => void;
}

export function AnswerStarterCard({
  options,
  onSelect,
}: AnswerStarterCardProps) {
  const { t } = useTranslation();

  const defaultOptions = [
    t('app.locale.screen.misc.aSpecificMemory'),
    t('app.locale.screen.misc.aConversation'),
    t('app.locale.screen.misc.aPerson'),
    t('app.locale.screen.misc.aMomentInTime'),
  ];

  const targetOptions = options || defaultOptions;

  return (
    <AppCard className="overflow-hidden rounded-[22px] border border-primary-v2/30 bg-background-v2 p-3.5">
      <View
        pointerEvents="none"
        className="absolute inset-0 bg-primary-v2/10"
      />
      <View className="flex-row items-center">
        <View className="h-9 w-9 items-center justify-center rounded-xl bg-primary-v2/20">
          <AppIcon icon={Lightbulb} size={22} className="text-link-v2" />
        </View>

        <View className="ml-3 flex-1 border-l border-primary-v2/30 pl-3">
          <AppText variant="md" className="font-semibold text-text-v2">
            {t('app.locale.screen.misc.notSureWhereToStart')}
          </AppText>

          <AppText variant="xs" className="mt-1 leading-4 text-text-muted-v2">
            {t('app.locale.screen.misc.thoughtsToHelpYouReflect')}
          </AppText>
        </View>
      </View>

      <View className="mt-3 flex-row flex-wrap gap-2">
        {targetOptions.map(option => (
          <AppPressable
            key={option}
            onPress={() => onSelect?.(option)}
            className="rounded-full border border-primary-v2/30 bg-primary-v2/10 px-3 py-2"
          >
            <AppText variant="sm" className="font-medium text-link-v2">
              {option}
            </AppText>
          </AppPressable>
        ))}
      </View>
    </AppCard>
  );
}
