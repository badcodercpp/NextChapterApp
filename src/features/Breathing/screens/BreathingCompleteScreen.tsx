import { AppAuthenticatedLayout, AppButton } from '@/components';
import {
  Clock3,
  Flower2,
  Home,
  Repeat,
  Sparkles,
  Wind,
} from 'lucide-react-native';
import {
  CompletionSecondaryAction,
  CompletionHero,
  MoodCheckIn,
  SessionStatsCard,
} from '@/features/CalmSpace/components';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { formatClock, toMindfulMinutes } from '@/features/CalmSpace/constants';
import { useDispatch, useSelector } from 'react-redux';

import type { AppDispatch } from '@/state';
import { BreathingRoutes } from '../navigation/BreathingRoutes';
import type { BreathingStackParamList } from '../navigation/BreathingStackParamList';
import { HomeRoutes } from '@/features/home/navigation/HomeRoutes';
import { MeditationRoutes } from '@/features/Meditation/navigation/MeditationRoutes';
import type { PostSessionMood } from '@/features/CalmSpace/types';
import { TabRoutes } from '@/navigation/Tab/TabRoutes';
import { View } from 'react-native';
import { selectBreathingSessions } from '@/state/selectors';
import { setBreathingSessionMood } from '@/state/slices/local/breathing';
import { useTabNavigation } from '@/navigation/Tab/hooks/useTabNavigation';
import { useTranslation } from 'react-i18next';

type Props = NativeStackScreenProps<
  BreathingStackParamList,
  typeof BreathingRoutes.BreathingComplete
>;

export function BreathingCompleteScreen({ navigation, route }: Props) {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const tabNavigation = useTabNavigation();
  const { sessionId, config, elapsedSeconds, completedCycles, completed } =
    route.params;
  const sessions = useSelector(selectBreathingSessions);
  const [mood, setMood] = useState<PostSessionMood | undefined>(
    sessions.find(session => session.id === sessionId)?.mood,
  );

  const handleMood = (next: PostSessionMood) => {
    setMood(next);
    dispatch(setBreathingSessionMood({ sessionId, mood: next }));
  };

  const leaveTo = (navigate: () => void) => {
    navigation.popToTop();
    navigate();
  };

  const goHome = () =>
    leaveTo(() =>
      tabNavigation.navigate(TabRoutes.Home, { screen: HomeRoutes.Home }),
    );

  return (
    <AppAuthenticatedLayout keyboard={false} noBottomPadding>
      <View className="mt-2">
        <CompletionHero
          icon={Flower2}
          eyebrow={t(
            completed
              ? 'app.locale.breathing.complete.eyebrowCompleted'
              : 'app.locale.breathing.complete.eyebrowEnded',
          )}
          heading={t('app.locale.breathing.complete.heading')}
          subtitle={t('app.locale.breathing.complete.subtitle')}
        />
      </View>

      <View className="mt-3">
        <SessionStatsCard
          title={t(`app.locale.breathing.exercise.${config.exerciseId}.name`)}
          subtitle={`${t(
            'app.locale.breathing.complete.sessionDuration',
          )}: ${formatClock(elapsedSeconds)}`}
          stats={[
            {
              icon: Clock3,
              label: t('app.locale.calm.mindfulMinutes'),
              value: t('app.locale.calm.minutesShort', {
                count: toMindfulMinutes(elapsedSeconds),
              }),
            },
            {
              icon: Wind,
              label: t('app.locale.breathing.complete.cycles'),
              value: `${completedCycles}`,
            },
            {
              icon: Sparkles,
              label: t('app.locale.calm.sessionStatus'),
              value: t(
                completed
                  ? 'app.locale.calm.statusCompleted'
                  : 'app.locale.calm.statusEndedEarly',
              ),
            },
          ]}
        />
      </View>

      <View className="mt-3">
        <MoodCheckIn value={mood} onChange={handleMood} />
      </View>

      <View className="mb-4 mt-4 gap-2.5">
        <AppButton
          title={t('app.locale.calm.actions.breatheAgain')}
          size="lg"
          leftIcon={Repeat}
          className="rounded-full bg-primary-v2 py-3"
          onPress={() =>
            navigation.replace(BreathingRoutes.BreathingPlayer, { config })
          }
        />
        <AppButton
          title={t('app.locale.calm.actions.tryMeditation')}
          variant="outline"
          size="lg"
          leftIcon={Flower2}
          className="rounded-full border-primary-v2 py-3"
          onPress={() =>
            leaveTo(() =>
              tabNavigation.navigate(TabRoutes.MeditationTab, {
                screen: MeditationRoutes.MeditationLibrary,
              }),
            )
          }
        />
        <View className="flex-row gap-3">
          <CompletionSecondaryAction
            title={t('app.locale.calm.actions.returnHome')}
            icon={Home}
            onPress={goHome}
          />
          <CompletionSecondaryAction
            title={t('app.locale.calm.actions.finishForToday')}
            icon={Sparkles}
            onPress={goHome}
          />
        </View>
      </View>
    </AppAuthenticatedLayout>
  );
}
