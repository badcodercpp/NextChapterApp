import {
  AIChatComponent,
  ChatComposer,
  QuickReplies,
} from '@/features/AIChat/components';
import { AppAuthenticatedLayout, AppLoadingModal } from '@/components';

import React from 'react';
import { View } from 'react-native';
import { useAIChatBootstrap } from '@/features/AIChat/hooks/useAIChatBootstrap';
import { useAIChatSendMessageBootstrap } from '@/features/AIChat/hooks/useAIChatSendMessageBootstrap';
import { useTranslation } from 'react-i18next';

export function AIChatScreen() {
  const { isInitialLoading } = useAIChatBootstrap();

  const {
    sendAiChatMessage,
    isBootstrapPending,
    preparedMessages,
    streamedMessage,
  } = useAIChatSendMessageBootstrap();

  const { t } = useTranslation();

  return (
    <AppAuthenticatedLayout noBottomPadding withoutScrollView>
      <View className="mt-2 flex-1">
        <AIChatComponent
          streamedMessage={streamedMessage}
          preparedMessages={preparedMessages}
          isBootstrapPending={isBootstrapPending}
        />
      </View>

      <View className="mt-2">
        <QuickReplies
          onSend={sendAiChatMessage}
          isBootstrapPending={isBootstrapPending}
          streamedQuickReplies={streamedMessage?.quickReplies}
        />
      </View>

      <View className="mt-2">
        <ChatComposer
          onSend={sendAiChatMessage}
          isBootstrapPending={isBootstrapPending}
        />
      </View>

      <AppLoadingModal
        visible={isInitialLoading}
        message={t('app.locale.modal.pleaseWaitWhileAIReplies')}
      />
    </AppAuthenticatedLayout>
  );
}
