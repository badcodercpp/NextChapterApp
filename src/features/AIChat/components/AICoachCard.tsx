import { AppCard, AppIcon, AppPressable, AppText } from '@/components';
import { Bot, Sparkles } from 'lucide-react-native';
import { selectApplicationConfig, selectMe } from '@/state/selectors';

import { View } from 'react-native';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

interface AICoachCardProps {
  name?: string;
  description?: string;
  onPress?: () => void;
  isOnline?: boolean;
  responseTime?: string;
}

export function AICoachCard({
  name,
  description,
  onPress,
  isOnline = true,
  responseTime = '< 5s',
}: AICoachCardProps) {
  const { data: me } = useSelector(selectMe);
  const { data: applicationConfig } = useSelector(selectApplicationConfig);
  const displayName = name ?? me?.displayName;

  const { t } = useTranslation();

  const descriptionLabel =
    description || t('app.locale.screen.misc.asCoachMessage');

  const card = (
    <AppCard
      decorated
      className="rounded-3xl border border-primary/40 bg-surface p-4 shadow-none"
    >
      <View className="flex-row items-center gap-3">
        <View className="h-10 w-10 items-center justify-center rounded-full bg-primary">
          <AppIcon icon={Sparkles} size={21} className="text-on-primary-v2" />
        </View>
        <AppText variant="xl" className="flex-1 font-semibold text-text">
          {t('app.locale.screen.misc.hi')}
          {displayName ? ` ${displayName}` : ''} 👋
        </AppText>
      </View>
      <View className="mt-3 flex-row items-center gap-3">
        <AppText variant="md" className="flex-1 leading-6 text-text-secondary">
          {applicationConfig?.aiCoachMessage ?? descriptionLabel}
        </AppText>
        <View
          accessible={false}
          className="h-20 w-20 items-center justify-center rounded-3xl border border-primary/30 bg-primary/15"
        >
          <AppIcon
            icon={Bot}
            size={60}
            strokeWidth={1.4}
            className="text-link-v2"
          />
          <View className="mt-1 h-1.5 w-6 rounded-full bg-primary" />
        </View>
      </View>
      <View className="mt-4 flex-row flex-wrap items-center gap-2">
        {isOnline && (
          <View className="flex-row items-center gap-2 rounded-full border border-success-v2/30 bg-success-v2/10 px-3 py-1.5">
            <View className="h-1.5 w-1.5 rounded-full bg-success-v2" />
            <AppText variant="xs" className="font-semibold text-success-v2">
              {t('app.locale.screen.misc.online')}
            </AppText>
          </View>
        )}
        <AppText variant="xs" className="text-text-secondary">
          {t('app.locale.screen.misc.avgResponse')} {responseTime}
        </AppText>
      </View>
    </AppCard>
  );

  return onPress ? (
    <AppPressable accessibilityRole="button" onPress={onPress}>
      {card}
    </AppPressable>
  ) : (
    card
  );
}
