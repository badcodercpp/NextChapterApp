import { useCallback, useEffect, useState } from 'react';

import Clipboard from '@react-native-clipboard/clipboard';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ReferToFriendStackParamList } from '../navigation/types';
import { Share } from 'react-native';
import { getApiErrorMessage } from '@/utils';
import { selectMyReferral } from '@/state/selectors';
import { showToast } from '@/components';
import { useCSSVariable } from 'uniwind';
import { useLazyMyReferralQuery } from '@/__generated__/graphql';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

export const useReferToFriend = () => {
  const [isPending, setIsPending] = useState<boolean>(false);

  const [triggerLazyMyReferralQuery] = useLazyMyReferralQuery();
  const { t } = useTranslation();

  const navigation =
    useNavigation<NativeStackNavigationProp<ReferToFriendStackParamList>>();
  const { data: myReferral } = useSelector(selectMyReferral);
  const primary = useCSSVariable('--color-primary-v2');
  const secondary = useCSSVariable('--color-secondary');
  const heroColors = [
    typeof primary === 'string' ? primary : '#7c3aed',
    typeof secondary === 'string' ? secondary : '#5b21b6',
  ];
  const referralLink = myReferral?.inviteLink ?? '';
  const referralCode = myReferral?.code ?? '';

  const rewardDays = myReferral?.rewardDays ?? 1;
  const rewardText =
    rewardDays === 1
      ? 'a free daily session'
      : `${rewardDays} free daily sessions`;

  const handleInvite = async () => {
    try {
      await Share.share({
        message: `Join me on KhudSe and let's support each other's wellness journey. Sign up with my code ${referralCode} — once you complete your first daily session, we both earn ${rewardText}: ${referralLink}`,
      });
    } catch {
      showToast(t('app.locale.toast.unableToOpenShareSheet'), 'error');
    }
  };

  const fetchMyReferral = useCallback(async () => {
    try {
      setIsPending(true);
      await triggerLazyMyReferralQuery().unwrap();
    } catch (error) {
      console.log('error', error);
      showToast(getApiErrorMessage(error), 'error');
    } finally {
      setIsPending(false);
    }
  }, [triggerLazyMyReferralQuery]);

  const copyToClipboard = useCallback(
    (message: string) => {
      try {
        Clipboard.setString(message);
        showToast(
          `${t('app.locale.toast.copiedToClipboardSuccessfully')} - ${message}`,
          'success',
        );
      } catch (error) {
        console.log('error', error);
      }
    },
    [t],
  );

  useEffect(() => {
    fetchMyReferral();
  }, [fetchMyReferral]);

  return {
    isPending,
    fetchMyReferral,
    navigation,
    heroColors,
    handleInvite,
    referralLink,
    referralCode,
    copyToClipboard,
    myReferral,
    rewardText,
  };
};
