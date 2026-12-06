import {
  selectCanAccessDailySession,
  selectIsFreeTrialExpiredUser,
  selectIsFreeTrialUser,
  selectIsPremiumUser,
} from '@/state/selectors';

import { showToast } from '@/components';
import { useCallback } from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

export const useUserAccess = () => {
  const canAccessDailySession = useSelector(selectCanAccessDailySession);
  const isFreeTrialUser = useSelector(selectIsFreeTrialUser);
  const isPremiumUser = useSelector(selectIsPremiumUser);
  const isFreeTrialExpiredUser = useSelector(selectIsFreeTrialExpiredUser);
  const { t } = useTranslation();

  const canProceed = useCallback(() => {
    if (!canAccessDailySession) {
      if (isPremiumUser) {
        showToast(t('app.locale.toast.premiumPlanExpired'), 'error');
      } else if (isFreeTrialExpiredUser) {
        showToast(t('app.locale.toast.freeTrialExpired'), 'error');
      }
      return false;
    }
    return true;
  }, [canAccessDailySession, isFreeTrialExpiredUser, isPremiumUser, t]);

  return {
    canAccessDailySession,
    isFreeTrialUser,
    isPremiumUser,
    canProceed,
  };
};
