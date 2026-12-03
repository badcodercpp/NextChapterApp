import { ActivityIndicator, Modal, View } from 'react-native';

import { AppLoadingModalProps } from './types';
import { AppText } from '@/components';
import React from 'react';
import { useTranslation } from 'react-i18next';

export function AppLoadingModal({ visible, message }: AppLoadingModalProps) {
  const { t } = useTranslation();

  const messageLabel = message || t('app.locale.screen.misc.pleaseWait');

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      presentationStyle="overFullScreen"
      onRequestClose={() => {
        // Prevent Android back button from dismissing loading modal.
      }}
    >
      <View className="flex-1 items-center justify-center bg-black/80">
        <View className="min-w-[140px] items-center rounded-2xl bg-card px-6 py-12 mx-0">
          <ActivityIndicator size="large" className="text-primary" />

          {!!messageLabel && (
            <AppText
              variant="md"
              numberOfLines={3}
              className="mt-6 text-center text-text"
            >
              {messageLabel}
            </AppText>
          )}
        </View>
      </View>
    </Modal>
  );
}
