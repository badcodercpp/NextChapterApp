import { AITypingIndicator, AppContentLoader } from '@/components';
import { FlatList, View } from 'react-native';
import { useCallback, useEffect, useMemo, useRef } from 'react';

import { AIChatMessage } from './AIChatMessage';
import { AICoachCard } from './AICoachCard';
import { AiChatRole } from '@/__generated__/graphql';
import { ChatDateDivider } from './ChatDateDivider';
import { formatDistanceToNowStrict } from 'date-fns';
import { selectMyAiChatConversations } from '@/state/selectors';
import { useSelector } from 'react-redux';

interface ChatMessage {
  id: string;
  role: string;
  content: string;
  createdAt: string;
  status?: string;
  quickReplies?: string[];
}

interface AIChatComponentProps {
  isBootstrapPending?: boolean;
  preparedMessages?: ChatMessage[];
  streamedMessage?: {
    id: string;
    content: string;
    status: string;
    quickReplies: string[];
    error?: string;
  } | null;
}

export function AIChatComponent({
  isBootstrapPending,
  preparedMessages = [],
  streamedMessage,
}: AIChatComponentProps) {
  const flatListRef = useRef<FlatList>(null);

  const { data: myAiChatConversations, loading } = useSelector(
    selectMyAiChatConversations,
  );

  const messageHistory = useMemo(() => {
    const persistedMessages = myAiChatConversations?.[0]?.messages ?? [];

    const messages = new Map<string, ChatMessage>();

    persistedMessages.forEach(message => {
      messages.set(message.id, {
        id: message.id,
        role: message.role,
        content: message.content,
        createdAt: message.createdAt?.toString() ?? new Date().toISOString(),
      });
    });

    preparedMessages.forEach(message => {
      messages.set(message.id, message);
    });

    if (streamedMessage) {
      const existing = messages.get(streamedMessage.id);

      if (existing) {
        messages.set(streamedMessage.id, {
          ...existing,
          content: streamedMessage.content,
          status: streamedMessage.status,
          quickReplies: streamedMessage.quickReplies,
        });
      }
    }

    return Array.from(messages.values()).map(message => ({
      ...message,
      createdAt: formatDistanceToNowStrict(message.createdAt, {
        addSuffix: true,
      }),
    }));
  }, [myAiChatConversations, preparedMessages, streamedMessage]);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        flatListRef.current?.scrollToEnd({
          animated: true,
        });
      });
    });
  }, []);

  useEffect(() => {
    if (messageHistory.length) {
      scrollToBottom();
    }
  }, [messageHistory.length, streamedMessage?.content, scrollToBottom]);

  return (
    <View className="flex-1">
      {loading && !messageHistory.length ? (
        <AppContentLoader />
      ) : (
        <FlatList
          ref={flatListRef}
          data={messageHistory}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={
            <View>
              <AICoachCard />
              <ChatDateDivider />
            </View>
          }
          renderItem={({ item }) => {
            const isEmptyAssistant =
              item.role !== AiChatRole.User && !item.content.trim();

            if (isEmptyAssistant && isBootstrapPending) {
              return <AITypingIndicator />;
            }

            return <AIChatMessage message={item} />;
          }}
        />
      )}
    </View>
  );
}
