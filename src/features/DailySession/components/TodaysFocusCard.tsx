import {
  AppCard,
  AppExpandableText,
  AppIcon,
  AppPressable,
  AppText,
} from '@/components';
import { CircleHelp, Clock3, Sprout, Star } from 'lucide-react-native';
import { useCallback, useMemo } from 'react';

import { ConversationRole } from '@/__generated__/graphql';
import { View } from 'react-native';
import { selectTodayQuestion } from '@/state/selectors';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

interface TodaysFocusCardProps {
  title?: string;
  duration?: string;
  questionCount?: string;
  purpose?: string;
  outcome?: string;
  onWhyPress?: () => void;
}

export function TodaysFocusCard({
  duration,
  questionCount,
  purpose,
  outcome,
  onWhyPress,
}: TodaysFocusCardProps) {
  const { data: todayQuestion } = useSelector(selectTodayQuestion);

  const { t } = useTranslation();

  const durationLabel = duration || t('app.locale.screen.misc.nMin');
  const questionCountLabel =
    questionCount || t('app.locale.screen.misc.questionCount');
  const purposeLabel = purpose || t('app.locale.screen.misc.purposeLabel');
  const outcomeLabel = outcome || t('app.locale.screen.misc.clarity');

  const getTodayFocusContent = useCallback(() => {
    const lastItem = [...(todayQuestion?.conversation ?? [])]
      .reverse()
      .find(item => item.role === ConversationRole.Assistant);
    return lastItem?.insight ?? lastItem?.content ?? lastItem?.question ?? '';
  }, [todayQuestion]);

  const todayFocusContent = useMemo(() => {
    return getTodayFocusContent();
  }, [getTodayFocusContent]);

  return (
    <AppCard
      decorated
      className="overflow-hidden rounded-[24px] border border-border bg-card p-5"
    >
      {/* Header */}
      <View className="flex-row items-start">
        {/* Focus Icon */}
        <View className="h-12 w-12 items-center justify-center rounded-full bg-primary/20">
          <View className="h-8 w-8 items-center justify-center rounded-full border-2 border-primary">
            <View className="h-5 w-5 items-center justify-center rounded-full border-2 border-primary">
              <View className="h-2 w-2 rounded-full bg-primary" />
            </View>
          </View>
        </View>

        {/* Focus Content */}
        <View className="ml-4 flex-1">
          <AppText variant="lg" className="font-medium text-primary">
            {t('app.locale.screen.misc.todaysFocus')}
          </AppText>

          {/* <AppText variant="md" className="mt-1 text-text">
            {todayFocusContent}
          </AppText> */}
          <AppExpandableText
            text={
              todayFocusContent || t('app.locale.locked.todaysQuestion.desc')
            }
            variant="md"
            textClassName="font-semibold leading-6 text-text-v2"
            collapsedLines={3}
          />
        </View>

        {/* Why Focus */}
        <AppPressable
          onPress={onWhyPress}
          className="ml-3 flex-row items-start rounded-full"
        >
          <AppIcon icon={CircleHelp} size={28} className="text-primary" />
        </AppPressable>
      </View>

      {/* Stats */}
      <View className="mt-4 flex-row items-start justify-between">
        {/* Time */}
        <FocusStat
          icon={<AppIcon icon={Clock3} size={24} className="text-primary" />}
          iconClassName="border border-primary"
          label={t('app.locale.screen.misc.time')}
          value={durationLabel}
        />

        {/* Questions */}
        <FocusStat
          icon={
            <AppIcon icon={CircleHelp} size={24} className="text-primary" />
          }
          iconClassName="bg-primary/10"
          label={t('app.locale.screen.misc.questionsLabel')}
          value={questionCountLabel}
        />

        {/* Purpose */}
        <FocusStat
          icon={<AppIcon icon={Star} size={24} className="text-primary" />}
          iconClassName="bg-primary/10"
          label={t('app.locale.screen.misc.purpose')}
          value={purposeLabel}
        />

        {/* Outcome */}
        <FocusStat
          icon={<AppIcon icon={Sprout} size={24} className="text-primary" />}
          iconClassName="bg-primary/10"
          label={t('app.locale.screen.misc.outcome')}
          value={outcomeLabel}
        />
      </View>
    </AppCard>
  );
}

interface FocusStatProps {
  icon: React.ReactNode;
  iconClassName: string;
  label: string;
  value: string;
}

function FocusStat({ icon, label, value }: FocusStatProps) {
  return (
    <View className="flex-1 items-center">
      {icon}

      <AppText variant="sm" className="mt-2 text-center font-medium text-text">
        {label}
      </AppText>

      <AppText variant="xs" className="mt-1 text-center text-text-muted">
        {value}
      </AppText>
    </View>
  );
}
