import {
  AchievementType,
  useDailySessionHistoryQuery,
  useMoodThisWeekQuery,
  useMyAchievementsQuery,
  useMyJournalEntriesQuery,
} from '@/__generated__/graphql';
import {
  AppIcon,
  AppMountainArtwork,
  AppPatternArtwork,
  AppPressable,
  AppText,
} from '@/components';
import { useFocusEffect } from '@react-navigation/native';
import { format } from 'date-fns';
import {
  Award,
  ChartNoAxesColumnIncreasing,
  CircleCheck,
  Flame,
  Heart,
  Lock,
  PenLine,
  Play,
  Target,
} from 'lucide-react-native';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';
import { getProgressStats } from '../utils/progressStats';

function MoodArtwork() {
  const primary = useCSSVariable('--color-primary-v2');
  const color = typeof primary === 'string' ? primary : '#7c3aed';

  return (
    <View
      pointerEvents="none"
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      className="absolute bottom-0 right-0 h-20 w-40"
    >
      <AppMountainArtwork variant="hills" className="w-full" />
      <Svg
        key={color}
        width={58}
        height={64}
        viewBox="0 0 58 64"
        style={styles.moodLeaves}
      >
        <Defs>
          <LinearGradient id="mood-leaf" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={color} stopOpacity={0.95} />
            <Stop offset="1" stopColor={color} stopOpacity={0.4} />
          </LinearGradient>
        </Defs>
        <Path
          d="M28 58 C28 44 26 33 19 26 M28 58 C27 39 32 26 40 18"
          fill="none"
          stroke={color}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        <Path
          d="M27 37 C13 37 7 28 7 18 C19 19 27 25 27 37 Z"
          fill="url(#mood-leaf)"
        />
        <Path
          d="M29 29 C29 14 38 7 51 6 C51 20 43 28 29 29 Z"
          fill="url(#mood-leaf)"
        />
      </Svg>
    </View>
  );
}

export function ProgressInsights() {
  const { t } = useTranslation();
  const [period, setPeriod] = useState<7 | 30>(7);
  const [showAllAchievements, setShowAllAchievements] = useState(false);
  const history = useDailySessionHistoryQuery();
  const achievements = useMyAchievementsQuery();
  const moods = useMoodThisWeekQuery();
  const journal = useMyJournalEntriesQuery();

  const refreshHistory = history.refetch;
  const refreshAchievements = achievements.refetch;
  const refreshMoods = moods.refetch;
  const refreshJournal = journal.refetch;
  useFocusEffect(
    useCallback(() => {
      refreshHistory();
      refreshAchievements();
      refreshMoods();
      refreshJournal();
    }, [refreshHistory, refreshAchievements, refreshMoods, refreshJournal]),
  );

  const stats = history.data
    ? getProgressStats(history.data.dailySessionHistory, period)
    : undefined;
  const earned = achievements.data?.myAchievements.filter(
    item => item.unlocked,
  );
  const achievementItems = achievements.data?.myAchievements;
  const visibleAchievements = showAllAchievements
    ? achievementItems
    : achievementItems?.slice(0, 7);
  const hasMoods = moods.data?.moodThisWeek.some(
    item => item.startMoods.length || item.endMoods.length,
  );
  const nextMilestone = achievements.data?.myAchievements.find(
    item => item.type === AchievementType.SessionCompletion && !item.unlocked,
  );
  const milestoneProgress =
    stats && nextMilestone && nextMilestone.threshold > 0
      ? Math.min(
          100,
          Math.max(
            0,
            (stats.completedSessions / nextMilestone.threshold) * 100,
          ),
        )
      : 0;
  const loading = t('app.locale.screen.recoveryInsights.loading', {
    defaultValue: 'Loading progress...',
  });
  const error = t('app.locale.screen.recoveryInsights.error', {
    defaultValue: 'Unable to load progress. Please try again later.',
  });

  return (
    <>
      <View className="mt-4 flex-row flex-wrap gap-3">
        <View
          className="overflow-hidden rounded-[24px] border border-primary-v2/30 bg-surface-v2 p-4"
          style={styles.streakCard}
        >
          <AppPatternArtwork
            variant="waves"
            icon={Flame}
            className="h-28 w-32"
            iconClassName="right-2 opacity-15"
          />
          <View className="flex-row items-center gap-2">
            <AppIcon icon={Flame} size={22} className="text-link-v2" />
            <AppText variant="md" className="flex-1 font-bold text-text-v2">
              {t('app.locale.screen.misc.dayStreak')}
            </AppText>
          </View>
          {history.isError ? (
            <AppText className="mt-3 text-error">{error}</AppText>
          ) : !stats ? (
            <ActivityIndicator className="mt-3" accessibilityLabel={loading} />
          ) : (
            <>
              <AppText variant="3xl" className="mt-3 font-bold text-text-v2">
                {stats.streak}
              </AppText>
              <AppText variant="xs" className="mt-1 text-text-muted-v2">
                {t('app.locale.screen.recoveryInsights.streakDescription', {
                  defaultValue:
                    'Consecutive days with a completed session, including today or yesterday.',
                })}
              </AppText>
            </>
          )}
        </View>

        <View
          className="overflow-hidden rounded-[24px] border border-primary-v2/30 bg-surface-v2 p-4"
          style={styles.summaryCard}
        >
          <AppPatternArtwork
            variant="grid"
            icon={ChartNoAxesColumnIncreasing}
            className="h-28 w-28"
            iconClassName="right-1 opacity-10"
          />
          <View className="flex-row items-center gap-2">
            <AppIcon
              icon={ChartNoAxesColumnIncreasing}
              size={22}
              className="text-link-v2"
            />
            <AppText variant="md" className="flex-1 font-bold text-text-v2">
              {t('app.locale.screen.recoveryInsights.summary', {
                defaultValue: 'Activity summary',
              })}
            </AppText>
          </View>
          <View className="mt-3 flex-row rounded-full border border-primary-v2/30 bg-background-v2/40">
            {([7, 30] as const).map(days => (
              <AppPressable
                key={days}
                accessibilityRole="button"
                accessibilityState={{ selected: period === days }}
                onPress={() => setPeriod(days)}
                className={`min-h-10 flex-1 items-center justify-center rounded-full px-1 py-1 ${
                  period === days ? 'bg-primary-v2' : ''
                }`}
              >
                <AppText
                  variant="xs"
                  className={
                    period === days ? 'text-on-primary-v2' : 'text-text-v2'
                  }
                >
                  {days === 7
                    ? t('app.locale.screen.recoveryInsights.last7Days', {
                        defaultValue: 'Last 7 days',
                      })
                    : t('app.locale.screen.recoveryInsights.last30Days', {
                        defaultValue: 'Last 30 days',
                      })}
                </AppText>
              </AppPressable>
            ))}
          </View>
          {history.isError ? (
            <AppText className="mt-3 text-error">{error}</AppText>
          ) : !stats ? (
            <ActivityIndicator className="mt-3" accessibilityLabel={loading} />
          ) : (
            <View className="mt-3 gap-2">
              {[
                {
                  icon: Play,
                  label: t('app.locale.screen.recoveryInsights.sessionsLabel', {
                    defaultValue: 'Completed sessions',
                  }),
                  value: stats.periodSessions,
                },
                {
                  icon: CircleCheck,
                  label: t('app.locale.screen.recoveryInsights.missionsLabel', {
                    defaultValue: 'Completed missions',
                  }),
                  value: stats.periodMissions,
                },
                {
                  icon: PenLine,
                  label: t(
                    'app.locale.screen.recoveryInsights.reflectionsLabel',
                    { defaultValue: 'Reflections in completed sessions' },
                  ),
                  value: stats.periodReflections,
                },
              ].map(item => (
                <View
                  key={item.label}
                  accessible
                  accessibilityLabel={`${item.label}: ${item.value}`}
                  className="flex-row items-center gap-2"
                >
                  <AppIcon
                    icon={item.icon}
                    size={16}
                    className="text-link-v2"
                  />
                  <AppText variant="xs" className="flex-1 text-text-v2">
                    {item.label}
                  </AppText>
                  <AppText variant="sm" className="font-semibold text-text-v2">
                    {item.value}
                  </AppText>
                </View>
              ))}
            </View>
          )}
        </View>
      </View>

      <View className="mt-4 overflow-hidden rounded-[24px] border border-primary-v2/30 bg-surface-v2 p-4">
        {moods.data && !moods.isError && !hasMoods && <MoodArtwork />}
        <View className="flex-row items-center gap-2">
          <AppIcon icon={Heart} size={22} className="text-link-v2" />
          <AppText variant="lg" className="font-bold text-text-v2">
            {t('app.locale.screen.misc.moodThisWeek')}
          </AppText>
        </View>
        {moods.isError ? (
          <AppText className="mt-3 text-error">{error}</AppText>
        ) : !moods.data ? (
          <ActivityIndicator className="mt-3" accessibilityLabel={loading} />
        ) : (
          <View className="mt-3 gap-2">
            {moods.data.moodThisWeek
              .filter(item => item.startMoods.length || item.endMoods.length)
              .map(item => {
                const date = new Date(String(item.date));
                return (
                  <View
                    key={String(item.date)}
                    className="flex-row justify-between"
                  >
                    <AppText className="text-text-v2">
                      {Number.isNaN(date.getTime())
                        ? '-'
                        : format(date, 'MMM d')}
                    </AppText>
                    <AppText className="text-text-muted-v2">
                      {t('app.locale.screen.misc.before')}:{' '}
                      {item.startMoods.length ? item.startMoodAverage : '-'} / 5
                      {'  '}
                      {t('app.locale.screen.misc.after')}:{' '}
                      {item.endMoods.length ? item.endMoodAverage : '-'} / 5
                    </AppText>
                  </View>
                );
              })}
            {!hasMoods && (
              <AppText className="max-w-[65%] text-text-muted-v2">
                {t('app.locale.screen.recoveryInsights.noMoods', {
                  defaultValue: 'No moods recorded this week.',
                })}
              </AppText>
            )}
          </View>
        )}
      </View>

      <View className="mt-4 overflow-hidden rounded-[24px] border border-primary-v2/30 bg-surface-v2 p-4">
        <View
          pointerEvents="none"
          accessible={false}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          className="absolute right-0 top-12 h-44 w-44"
        >
          <AppPatternArtwork
            variant="sparkles"
            icon={Award}
            className="w-full"
            iconClassName="right-3 opacity-10"
          />
        </View>
        <View className="flex-row flex-wrap items-center justify-between gap-2">
          <View className="flex-row items-center gap-2">
            <AppIcon icon={Award} size={22} className="text-link-v2" />
            <AppText variant="md" className="font-bold text-text-v2">
              {t('app.locale.screen.misc.achievements')}
            </AppText>
          </View>
          {!achievements.isError && achievementItems && earned && (
            <View className="rounded-full border border-primary-v2/40 bg-primary-v2/10 px-3 py-1">
              <AppText variant="xs" className="text-text-v2">
                {t('app.locale.screen.recoveryInsights.unlockedCount', {
                  defaultValue: '{{unlocked}} of {{total}} unlocked',
                  unlocked: earned.length,
                  total: achievementItems.length,
                })}
              </AppText>
            </View>
          )}
        </View>
        {achievements.isError ? (
          <AppText className="mt-3 text-error">{error}</AppText>
        ) : !achievementItems ? (
          <ActivityIndicator className="mt-3" accessibilityLabel={loading} />
        ) : achievementItems.length ? (
          <View className="mt-4">
            {visibleAchievements?.map((item, index) => {
              const status = item.unlocked
                ? t('app.locale.screen.recoveryInsights.unlocked', {
                    defaultValue: 'Unlocked',
                  })
                : t('app.locale.screen.recoveryInsights.locked', {
                    defaultValue: 'Locked',
                  });
              return (
                <View key={item.key} className="flex-row">
                  <View className="mr-3 w-7 items-center">
                    <View
                      className={`h-7 w-7 items-center justify-center rounded-full border border-primary-v2/30 ${
                        item.unlocked ? 'bg-primary-v2/25' : 'bg-primary-v2/10'
                      }`}
                    >
                      {item.unlocked ? (
                        <AppIcon
                          icon={CircleCheck}
                          size={16}
                          className="text-link-v2"
                        />
                      ) : (
                        <AppIcon
                          icon={Lock}
                          size={14}
                          className="text-link-v2"
                        />
                      )}
                    </View>
                    {index < visibleAchievements.length - 1 && (
                      <View className="w-px flex-1 bg-primary-v2/30" />
                    )}
                  </View>
                  <View
                    accessible
                    accessibilityLabel={`${item.title}, ${status}. ${item.description}`}
                    className="min-w-0 flex-1 pb-4"
                  >
                    <AppText
                      variant="sm"
                      className="font-semibold text-text-v2"
                    >
                      {item.title}
                    </AppText>
                    <AppText variant="xs" className="mt-0.5 text-text-muted-v2">
                      {item.description}
                    </AppText>
                  </View>
                </View>
              );
            })}
            {achievementItems.length > 7 && (
              <AppPressable
                accessibilityRole="button"
                accessibilityState={{ expanded: showAllAchievements }}
                onPress={() => setShowAllAchievements(previous => !previous)}
                className="min-h-11 items-center justify-center rounded-full border border-primary-v2/30 bg-primary-v2/10 px-4"
              >
                <AppText variant="sm" className="font-semibold text-link-v2">
                  {showAllAchievements
                    ? t('app.locale.screen.recoveryInsights.showFewer', {
                        defaultValue: 'Show fewer achievements',
                      })
                    : t('app.locale.screen.recoveryInsights.showAll', {
                        defaultValue: 'Show all achievements',
                      })}
                </AppText>
              </AppPressable>
            )}
          </View>
        ) : (
          <AppText className="mt-3 text-text-muted-v2">
            {t('app.locale.screen.recoveryInsights.noAchievements', {
              defaultValue: 'Your achievements will appear here.',
            })}
          </AppText>
        )}
      </View>

      <View className="mt-4 overflow-hidden rounded-[24px] border border-primary-v2/30 bg-surface-v2 p-4">
        <AppPatternArtwork
          variant="rings"
          icon={Target}
          className="h-36 w-40"
          iconClassName="right-3 opacity-10"
        />
        <View className="flex-row items-center gap-2">
          <AppIcon icon={Target} size={22} className="text-link-v2" />
          <AppText variant="md" className="font-bold text-text-v2">
            {t('app.locale.screen.recoveryInsights.nextMilestone', {
              defaultValue: 'Next session milestone',
            })}
          </AppText>
        </View>
        {history.isError || achievements.isError ? (
          <AppText className="mt-3 text-error">{error}</AppText>
        ) : !stats || !achievements.data ? (
          <ActivityIndicator className="mt-3" accessibilityLabel={loading} />
        ) : nextMilestone ? (
          <>
            <View className="mt-3 flex-row items-center justify-between gap-2">
              <AppText variant="lg" className="flex-1 font-bold text-text-v2">
                {nextMilestone.title}
              </AppText>
              <AppText variant="md" className="font-semibold text-link-v2">
                {Math.min(stats.completedSessions, nextMilestone.threshold)} /{' '}
                {nextMilestone.threshold}
              </AppText>
            </View>
            <AppText variant="sm" className="mt-1 text-text-muted-v2">
              {nextMilestone.description}
            </AppText>
            {nextMilestone.threshold > 0 && (
              <View
                accessibilityRole="progressbar"
                accessibilityLabel={nextMilestone.title}
                accessibilityValue={{
                  min: 0,
                  max: nextMilestone.threshold,
                  now: Math.min(
                    stats.completedSessions,
                    nextMilestone.threshold,
                  ),
                }}
                className="mt-3 h-2.5 overflow-hidden rounded-full bg-primary-v2/20"
              >
                <View
                  className="h-full rounded-full bg-primary-v2"
                  style={{ width: `${milestoneProgress}%` }}
                />
              </View>
            )}
          </>
        ) : (
          <AppText className="mt-3 text-text-muted-v2">
            {t('app.locale.screen.recoveryInsights.milestonesComplete', {
              defaultValue: 'All session milestones unlocked.',
            })}
          </AppText>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  moodLeaves: { position: 'absolute', right: 24, bottom: 4 },
  streakCard: { flexBasis: 140, flexGrow: 1 },
  summaryCard: { flexBasis: 190, flexGrow: 1.4 },
});
