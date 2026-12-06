import { RouteProp, useRoute } from '@react-navigation/native';

import { AppDispatch } from '@/state';
import { LandingStackParamList } from '@/features/Landing/navigation/LandingStackParamList';
import { setAuthTokens } from '@/state/slices/local/authtoken';
import { showToast } from '@/components';
import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';

type RecoveryStartsTodayProp = RouteProp<
  LandingStackParamList,
  'RecoveryStartsToday'
>;

export const useRecoveryStartsToday = () => {
  const dispatch = useDispatch<AppDispatch>();
  const route = useRoute<RecoveryStartsTodayProp>();
  const { t } = useTranslation();
  const { accessToken, refreshToken } = route.params ?? {};

  const submitRecoveryStartsToday = useCallback(() => {
    // no navigation from here root stack navigator handle this
    // navigation.navigate('Home');
    if (!(accessToken && refreshToken)) {
      showToast(t('app.locale.toast.pleaseLoginToContinue'), 'error');
    }
    dispatch(
      setAuthTokens({
        accessToken: accessToken ?? '',
        refreshToken: refreshToken ?? '',
        authStatus: 'authenticated',
      }),
    );
  }, [accessToken, dispatch, refreshToken, t]);

  return {
    submitRecoveryStartsToday,
  };
};
