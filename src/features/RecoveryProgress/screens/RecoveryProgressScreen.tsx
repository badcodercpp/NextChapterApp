import { AppAuthenticatedLayout, AppLoadingModal } from '@/components';
import {
  JourneySummaryCard,
  RecoveryProgressCard,
  RecoveryScoreChart,
} from '../components';
import React, { useCallback } from 'react';

import { ProgressInsights } from '../components/ProgressInsights';
import { RecoveryProgressShareButton } from '@/features/RecoveryProgress/components/RecoveryProgressShareButton';
import { View } from 'react-native';
import ViewShot from 'react-native-view-shot';
import { useScreenHeader } from '@/navigation/hooks';
import { useShareViewAsPdf } from '../hooks/useShareViewAsPdf';
import { useTranslation } from 'react-i18next';

export function RecoveryProgressScreen() {
  const { t } = useTranslation();
  const { viewShotRef, isGenerating, handleSharePress } = useShareViewAsPdf({
    fileName: 'Recovery_Progress_1024',
    paperSize: 'A4',
    shareTitle: t('app.locale.modal.shareRecoveryProgressPdf'),
  });

  const headerRight = useCallback(
    () => <RecoveryProgressShareButton handleSharePress={handleSharePress} />,
    [handleSharePress],
  );

  useScreenHeader({ headerRight });

  return (
    <AppAuthenticatedLayout noBottomPadding>
      <ViewShot
        ref={viewShotRef as any}
        options={{ format: 'png', quality: 1.0 }}
      >
        <View collapsable={false}>
          <View className="mt-4">
            <RecoveryProgressCard />
          </View>
          <View className="mt-4">
            <JourneySummaryCard />
          </View>
          <View className="mt-4">
            <RecoveryScoreChart />
          </View>
          <ProgressInsights />
        </View>
      </ViewShot>
      <AppLoadingModal
        visible={isGenerating}
        message={t(
          'app.locale.modal.pleaseWaitGeneratingRecoveryProgressReport',
        )}
      />
    </AppAuthenticatedLayout>
  );
}
