import {
  AIChatComponent,
  ChatComposer,
  QuickReplies,
} from '@/features/AIChat/components';
import { AppAuthenticatedLayout, AppLoadingModal } from '@/components';

import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { useAIChatBootstrap } from '@/features/AIChat/hooks/useAIChatBootstrap';
import { useAIChatSendMessageBootstrap } from '@/features/AIChat/hooks/useAIChatSendMessageBootstrap';
import { useTranslation } from 'react-i18next';

export function AIChatScreen() {
  useAIChatBootstrap();

  const { sendAiChatMessage, isBootstrapPending } =
    useAIChatSendMessageBootstrap();
  const { t } = useTranslation();

  return (
    <AppAuthenticatedLayout noBottomPadding withoutScrollView>
      <KeyboardAvoidingView
        style={styles.container}
        behavior="padding"
        automaticOffset
        enabled={Platform.OS === 'android'}
      >
        <View className="mt-2 flex-1">
          <AIChatComponent />
        </View>

        <View className="mt-2">
          <QuickReplies
            onSend={sendAiChatMessage}
            isBootstrapPending={isBootstrapPending}
          />
        </View>
        <View className="mt-2">
          <ChatComposer
            onSend={sendAiChatMessage}
            isBootstrapPending={isBootstrapPending}
          />
        </View>
      </KeyboardAvoidingView>
      <AppLoadingModal
        visible={isBootstrapPending}
        message={t('app.locale.modal.pleaseWaitWhileAIReplies')}
      />
    </AppAuthenticatedLayout>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
