import { useCallback, useState } from 'react';

import { ActiveDailySessionQuery } from '@/__generated__/graphql';
import { TabRoutes } from '@/navigation/Tab/TabRoutes';
import { selectActiveDailySession } from '@/state/selectors';
import { useActiveSessionStepNavigation } from '@/features/DailySession/hooks/useActiveSessionStepNavigation';
import { useCardAccess } from '@/components/foundation/AppCard/CardAccess';
import { useHomeBootstrapQueries } from './useHomeBootstrapQueries';
import { useSelector } from 'react-redux';
import { useTabNavigation } from '@/navigation/Tab/hooks/useTabNavigation';
import { useUserAccess } from '@/hooks';

export const useStartDailySession = () => {
  const [dailySessionMetadataProcessing, setDailySessionMetadataProcessing] =
    useState<boolean>();

  const { triggerLazyActiveDailySessionQuery } = useHomeBootstrapQueries();

  const {
    data: activeDailySession,
    loading: activeDailySessionLoading,
    isError: activeDailySessionLoadingError,
  } = useSelector(selectActiveDailySession);

  const { canProceed } = useUserAccess();
  const cardAccess = useCardAccess();

  const { getNextStepScreenName } = useActiveSessionStepNavigation();

  const navigation = useTabNavigation();

  const startNewOrResumeCurrentDailySession = useCallback(async () => {
    try {
      if (cardAccess?.locked) {
        cardAccess.openPremium();
        return;
      }
      if (!canProceed()) {
        return;
      }
      if (activeDailySessionLoading) {
        return;
      }
      const nextStepScreenName = getNextStepScreenName();

      setDailySessionMetadataProcessing(true);

      let localDailySessionData: ActiveDailySessionQuery['activeDailySession'] =
        activeDailySession ?? null;

      if (activeDailySessionLoadingError) {
        let localDailySessionApiResp =
          await triggerLazyActiveDailySessionQuery().unwrap();
        localDailySessionData = localDailySessionApiResp.activeDailySession;
      }

      console.log('localDailySessionData', localDailySessionData);

      if (!localDailySessionData) {
        //   await triggerAdvanceJourneyDayMutation().unwrap();
        //   await triggerStartDailySessionMutation().unwrap();
        //   await triggerLazyActiveDailySessionQuery().unwrap();
      }

      // session created or resumed successfully now can safely navigate

      // navigation.navigate(TabRoutes.DailySessionTab, {
      //   screen: nextStepScreenName,
      // });

      // using reset to avoid going back to home screen on back press from daily session
      navigation.reset({
        index: 0,
        routes: [
          {
            name: TabRoutes.DailySessionTab,
            state: {
              index: 0,
              routes: [
                {
                  name: nextStepScreenName,
                },
              ],
            },
          },
        ],
      });
    } catch (error) {
      console.log(error);
    } finally {
      setDailySessionMetadataProcessing(false);
    }
  }, [
    activeDailySession,
    activeDailySessionLoading,
    activeDailySessionLoadingError,
    cardAccess,
    canProceed,
    getNextStepScreenName,
    navigation,
    triggerLazyActiveDailySessionQuery,
  ]);

  return {
    startNewOrResumeCurrentDailySession,
    dailySessionMetadataProcessing,
  };
};
