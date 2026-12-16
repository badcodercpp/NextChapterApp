import { AppAuthenticatedLayout, AppButton } from '@/components';
import {
  CircleCheck,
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
import { useDispatch, useSelector } from 'react-redux';

import type { AppDispatch } from '@/state';
import { BreathingRoutes } from '@/features/Breathing/navigation/BreathingRoutes';
import { HomeRoutes } from '@/features/home/navigation/HomeRoutes';
import type { MeditationStackParamList } from '../navigation/MeditationStackParamList';
import { MeditationRoutes } from '../navigation/MeditationRoutes';
import type { PostSessionMood } from '@/features/CalmSpace/types';
import { TabRoutes } from '@/navigation/Tab/TabRoutes';
import { View } from 'react-native';
import { getMeditationById } from '../data';
import { selectMeditationSessions } from '@/state/selectors';
import { setMeditationSessionMood } from '@/state/slices/local/meditation';
import { toMindfulMinutes } from '@/features/CalmSpace/constants';
import { useTabNavigation } from '@/navigation/Tab/hooks/useTabNavigation';
import { useTranslation } from 'react-i18next';

type Props = NativeStackScreenProps<
  MeditationStackParamList,
  typeof MeditationRoutes.MeditationComplete
>;

export function MeditationCompleteScreen({ navigation, route }: Props) {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const tabNavigation = useTabNavigation();
  const { sessionId, meditationId, listenedSeconds, completed } = route.params;
  const meditation = getMeditationById(meditationId);
  const sessions = useSelector(selectMeditationSessions);
  const [mood, setMood] = useState<PostSessionMood | undefined>(
    sessions.find(session => session.id === sessionId)?.mood,
  );

  const handleMood = (next: PostSessionMood) => {
    setMood(next);
    dispatch(setMeditationSessionMood({ sessionId, mood: next }));
  };

  const leaveTo = (navigate: () => void) => {
    // Reset this stack so reopening the tab lands on the library, not here.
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
              ? 'app.locale.meditation.complete.eyebrowCompleted'
              : 'app.locale.meditation.complete.eyebrowEnded',
          )}
          heading={t('app.locale.meditation.complete.heading')}
          subtitle={t('app.locale.meditation.complete.subtitle')}
        />
      </View>

      <View className="mt-3">
        <SessionStatsCard
          title={meditation?.title ?? ''}
          stats={[
            {
              icon: Clock3,
              label: t('app.locale.calm.mindfulMinutes'),
              value: t('app.locale.calm.minutesShort', {
                count: toMindfulMinutes(listenedSeconds),
              }),
            },
            {
              icon: CircleCheck,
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
          title={t('app.locale.calm.actions.tryBreathing')}
          size="lg"
          leftIcon={Wind}
          className="rounded-full bg-primary-v2 py-3"
          onPress={() =>
            leaveTo(() =>
              tabNavigation.navigate(TabRoutes.BreathingTab, {
                screen: BreathingRoutes.BreathingLibrary,
              }),
            )
          }
        />
        <AppButton
          title={t('app.locale.calm.actions.meditateAgain')}
          variant="outline"
          size="lg"
          leftIcon={Repeat}
          className="rounded-full border-primary-v2 py-3"
          onPress={() =>
            navigation.replace(MeditationRoutes.MeditationPlayer, {
              meditationId,
            })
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
