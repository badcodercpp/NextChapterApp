import { AppCard, AppIcon, AppPressable, AppText } from '@/components';
import {
  BookOpen,
  CheckCircle,
  ChevronRight,
  Heart,
  MessageCircle,
} from 'lucide-react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import {
  selectActiveJourney,
  selectApplicationConfig,
} from '@/state/selectors';
import {
  useDailySessionHistoryQuery,
  useMyJournalEntriesQuery,
} from '@/__generated__/graphql';

import { View } from 'react-native';
import { cn } from '@/utils';
import { getProgressStats } from '../utils/progressStats';
import { useCardAccess } from '@/components/foundation/AppCard/CardAccess';
import { useResolveClassNames } from 'uniwind';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

type JourneyStat = {
  id: string;
  value: number | string;
  label: string;
  icon: typeof MessageCircle;
  iconColorClassName: string;
  iconBackgroundClassName: string;
};

interface JourneySummaryCardProps {
  totalDays?: number;

  onPress?: () => void;
  className?: string;
}

export function JourneySummaryCard({
  onPress,
  className,
}: JourneySummaryCardProps) {
  const { data: applicationConfig } = useSelector(selectApplicationConfig);
  const { data: activeJourney } = useSelector(selectActiveJourney);
  const { data: history, isError: historyError } =
    useDailySessionHistoryQuery();
  const { data: journal, isError: journalError } = useMyJournalEntriesQuery();
  const { backgroundColor: background } =
    useResolveClassNames('bg-background-v2');
  const { backgroundColor: accent } = useResolveClassNames('bg-primary-v2');

  const { t } = useTranslation();

  const access = useCardAccess();

  const JOURNEY_STATS = (
    daysActive: number | string,
    tasksCompleted: number | string,
    journalEntries: number | string,
    reflections: number | string,
  ): JourneyStat[] => [
    {
      id: 'days-active',
      value: daysActive,
      label: t('app.locale.screen.misc.daysActive'),
      icon: MessageCircle,
      iconColorClassName: 'text-link-v2',
      iconBackgroundClassName: 'bg-primary-v2/15',
    },
    {
      id: 'tasks-completed',
      value: tasksCompleted,
      label: t('app.locale.screen.recoveryInsights.missionsCompleted', {
        defaultValue: 'Missions completed',
      }),
      icon: CheckCircle,
      iconColorClassName: 'text-link-v2',
      iconBackgroundClassName: 'bg-primary-v2/15',
    },
    {
      id: 'journal-entries',
      value: journalEntries,
      label: t('app.locale.screen.misc.journalEntries'),
      icon: BookOpen,
      iconColorClassName: 'text-link-v2',
      iconBackgroundClassName: 'bg-primary-v2/15',
    },
    {
      id: 'reflections',
      value: reflections,
      label: t('app.locale.screen.misc.reflections'),
      icon: Heart,
      iconColorClassName: 'text-link-v2',
      iconBackgroundClassName: 'bg-primary-v2/15',
    },
  ];

  const progress =
    history && !historyError
      ? getProgressStats(history.dailySessionHistory, 7)
      : undefined;
  const stats = JOURNEY_STATS(
    progress?.daysActive ?? '-',
    progress?.missions ?? '-',
    journal && !journalError ? journal.myJournalEntries.length : '-',
    progress?.reflections ?? '-',
  );

  const content = (
    <>
      <View pointerEvents="none" className="absolute inset-0">
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient
              id="journeySummaryBackground"
              x1="0"
              y1="0"
              x2="1"
              y2="1"
            >
              <Stop offset="0" stopColor={accent} stopOpacity={0.2} />
              <Stop offset="0.5" stopColor={background} stopOpacity={0.1} />
              <Stop offset="1" stopColor={accent} stopOpacity={0.12} />
            </LinearGradient>
          </Defs>
          <Rect
            width="100%"
            height="100%"
            fill="url(#journeySummaryBackground)"
          />
        </Svg>
      </View>
      <View
        pointerEvents="none"
        className="absolute -right-20 -top-28 h-56 w-56 rounded-full bg-primary-v2/10"
      />
      <View
        pointerEvents="none"
        className="absolute -bottom-32 -left-20 h-48 w-64 rounded-full bg-primary-v2/5"
      />
      {/* Header */}
      <View className="mb-4">
        <AppText variant="lg" className="font-bold text-text-v2">
          {t('app.locale.screen.misc.yourJourneySummary')}
        </AppText>

        <View className="mt-1 flex-row items-center">
          <AppText variant="sm" className="font-medium text-link-v2">
            {t('app.locale.screen.misc.day')} {activeJourney?.currentDay}{' '}
            {t('app.locale.screen.misc.of')}{' '}
            {applicationConfig?.totalProgramDays}
          </AppText>

          {onPress && (
            <AppIcon
              icon={ChevronRight}
              size={24}
              className="ml-1 text-link-v2"
              strokeWidth={2.8}
            />
          )}
        </View>
      </View>

      {/* Stats */}
      <View className="flex-row flex-wrap justify-between gap-y-3">
        {stats.map(stat => (
          <View
            key={stat.id}
            className="w-[48%] flex-row items-center rounded-[20px] border border-primary-v2/20 bg-background-v2/60 p-3"
          >
            {/* Icon */}
            <View
              className={cn(
                'h-10 w-10 shrink-0 items-center justify-center rounded-[14px]',
                stat.iconBackgroundClassName,
              )}
            >
              <AppIcon
                icon={stat.icon}
                size={22}
                className={stat.iconColorClassName}
                strokeWidth={2.4}
              />
            </View>

            {/* Value */}
            <View className="ml-3 flex-1">
              <AppText variant="xl" className="font-bold text-text-v2">
                {stat.value}
              </AppText>

              {/* Label */}
              <AppText
                variant="xs"
                className="mt-1 leading-4 text-text-muted-v2"
              >
                {stat.label}
              </AppText>
            </View>
          </View>
        ))}
      </View>
      {(historyError || journalError) && (
        <AppText variant="xs" className="mt-3 text-error">
          {t('app.locale.screen.recoveryInsights.error', {
            defaultValue: 'Unable to load progress. Please try again later.',
          })}
        </AppText>
      )}
    </>
  );

  if (onPress) {
    return (
      <AppPressable
        accessible={!access?.locked}
        onPress={access?.locked ? access.openPremium : onPress}
        className={cn('w-full', className)}
      >
        <AppCard className="overflow-hidden rounded-[26px] border border-primary-v2/30 bg-background-v2 p-4">
          {content}
        </AppCard>
      </AppPressable>
    );
  }

  return (
    <AppCard
      className={cn(
        'w-full overflow-hidden rounded-[26px]',
        'border border-primary-v2/30',
        'bg-background-v2',
        'p-4',
        className,
      )}
      lockExempt
    >
      {content}
    </AppCard>
  );
}
