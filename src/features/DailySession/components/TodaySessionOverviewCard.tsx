import { AppCard, AppText } from '@/components';
import {
  selectActiveJourney,
  selectApplicationConfig,
} from '@/state/selectors';

import { View } from 'react-native';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

interface TodaySessionOverviewCardProps {
  title?: string;
  description?: string;
}

export function TodaySessionOverviewCard({
  title,
  description,
}: TodaySessionOverviewCardProps) {
  const { data: activeJourney } = useSelector(selectActiveJourney);
  const { data: applicationConfig } = useSelector(selectApplicationConfig);

  const { t } = useTranslation();

  const titleLabel =
    title || t('app.locale.screen.misc.stepTowardFeelingBetter');
  const descriptionLabel =
    description || t('app.locale.screen.misc.answerAFewMindfulQuestions');

  return (
    <AppCard
      decorated
      className="rounded-[24px] border border-border bg-card p-5"
    >
      <View className="relative">
        <AppText variant="sm" className="font-semibold text-primary">
          {t('app.locale.screen.misc.day')} {activeJourney?.currentDay ?? 1}{' '}
          {t('app.locale.screen.misc.of')} {applicationConfig?.totalProgramDays}
        </AppText>

        <AppText variant="xl" className="mt-1 font-semibold text-text">
          {titleLabel}
        </AppText>

        <AppText variant="md" className="mt-2 text-text">
          {descriptionLabel}
        </AppText>
      </View>
    </AppCard>
  );
}
