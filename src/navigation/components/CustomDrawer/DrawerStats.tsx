import { AppIcon, AppText } from '@/components';
import { CalendarDays, Flame, Star } from 'lucide-react-native';
import { selectActiveJourney, selectMyRecovery } from '@/state/selectors';

import React from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

export function DrawerStats() {
  const { data: activeJourney } = useSelector(selectActiveJourney);
  const { data: myRecovery } = useSelector(selectMyRecovery);

  const { t } = useTranslation();

  const stats = [
    {
      id: 'days',
      icon: CalendarDays,
      value: activeJourney?.currentDay ?? 1,
      label: t('app.locale.screen.recoveryStartsTodayScreen.daysCaps'),
    },
    {
      id: 'streak',
      icon: Flame,
      value: activeJourney?.currentDay ?? 1,
      label: t('app.locale.screen.misc.dayStreak'),
    },
    {
      id: 'recovery',
      icon: Star,
      value: myRecovery?.overallScore ?? 0,
      label: t('app.locale.screen.misc.recovery'),
    },
  ];

  return (
    <View className="mx-4 flex-row rounded-3xl border border-border bg-surface py-2">
      {stats.map((stat, index) => (
        <View
          key={stat.id}
          className={
            index > 0
              ? 'flex-1 items-center border-l border-border'
              : 'flex-1 items-center'
          }
        >
          <AppIcon icon={stat.icon} size={22} className="text-primary" />
          <AppText variant="xl" className="mt-1 font-bold text-text">
            {stat.value}
          </AppText>
          <AppText variant="xs" className="text-text-secondary">
            {stat.label}
          </AppText>
        </View>
      ))}
    </View>
  );
}
