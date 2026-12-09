import { AppButton, AppConfirmModal } from '@/components';
import { ChevronRight, Play } from 'lucide-react-native';
import {
  DailySessionStep,
  RecoveryReasonCurrentFeeling,
} from '@/__generated__/graphql';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';

import { DailySessionStackParamList } from '@/features/DailySession/navigation';
import { useOptimisticSessionStepUpdate } from '../hooks/useOptimisticSessionStepUpdate';
import { useTranslation } from 'react-i18next';

interface StartSessionCardProps {
  onRemindLater?: () => void;
  currentMood: Array<RecoveryReasonCurrentFeeling | undefined>;
}

export function StartSessionCard({ currentMood }: StartSessionCardProps) {
  const [showProceedModal, setShowProceedModal] = useState<boolean>(false);
  const navigation =
    useNavigation<NavigationProp<DailySessionStackParamList>>();

  const { t } = useTranslation();

  const { updateDailySessionStep } = useOptimisticSessionStepUpdate();

  const continueSession = useCallback(() => {
    if (!currentMood || currentMood.length === 0) {
      setShowProceedModal(true);
    } else {
      updateDailySessionStep(DailySessionStep.Question);
      navigation.navigate('DailySessionQuestionStep');
    }
  }, [currentMood, navigation, updateDailySessionStep]);

  return (
    <>
      <AppButton
        title={t('app.locale.home.continueSession')}
        size="lg"
        leftIcon={Play}
        fullWidth
        className="mb-0"
        onPress={continueSession}
        rightIcon={ChevronRight}
      />
      <AppConfirmModal
        visible={showProceedModal}
        title={t('app.locale.screen.misc.areYouSureYouWantToProceed')}
        message={t('app.locale.screen.misc.proceedWithoutFeeling')}
        confirmText={t('app.locale.screen.misc.proceed')}
        cancelText={t('app.locale.screen.misc.stay')}
        onCancel={() => {
          setShowProceedModal(false);
        }}
        onConfirm={() => {
          setShowProceedModal(false);
          updateDailySessionStep(DailySessionStep.Question);
          navigation.navigate('DailySessionQuestionStep');
        }}
      />
    </>
  );
}
