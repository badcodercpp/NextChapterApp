import {
  SendAiChatMessageInput,
  useLazyLatestAiChatMessageQuery,
  useLazyMyAiChatConversationsQuery,
  usePrepareAiChatMessageMutation,
  useStartAiChatMessageMutation,
} from '@/__generated__/graphql';
import { useCallback, useEffect, useRef, useState } from 'react';

import { AiChatStreamPayload } from '@/api/graphql/types/ai-chat-stream.types';
import { MasterFormData } from '@/form/types';
import { getApiErrorMessage } from '@/utils';
import { showToast } from '@/components';
import { subscribeToAiChat } from '@/api/ai-chat-subscription';
import { useFormContext } from 'react-hook-form';

interface StreamedAiMessage {
  id: string;
  content: string;
  quickReplies: string[];
  status: 'PENDING' | 'STREAMING' | 'COMPLETED' | 'FAILED';
  error?: string;
}

interface PreparedChatMessage {
  id: string;
  role: string;
  content: string;
  createdAt: string;
}

export const useAIChatSendMessageBootstrap = () => {
  const { setValue } = useFormContext<MasterFormData>();

  const [isBootstrapPending, setIsBootstrapPending] = useState(false);

  const [preparedMessages, setPreparedMessages] = useState<
    PreparedChatMessage[]
  >([]);

  const [streamedMessage, setStreamedMessage] =
    useState<StreamedAiMessage | null>(null);

  const [triggerPrepareAiChatMessage] = usePrepareAiChatMessageMutation();

  const [triggerStartAiChatMessage] = useStartAiChatMessageMutation();

  const [triggerMyAiChatConversationsQuery] =
    useLazyMyAiChatConversationsQuery();

  const [triggerLatestAiChatMessageQuery] = useLazyLatestAiChatMessageQuery();

  const unsubscribeRef = useRef<(() => void) | null>(null);
  const startRequestedRef = useRef(false);

  const refreshChat = useCallback(async () => {
    await Promise.all([
      triggerLatestAiChatMessageQuery().unwrap(),
      triggerMyAiChatConversationsQuery().unwrap(),
    ]);
  }, [triggerLatestAiChatMessageQuery, triggerMyAiChatConversationsQuery]);

  const cleanupSubscription = useCallback(() => {
    unsubscribeRef.current?.();
    unsubscribeRef.current = null;
  }, []);

  useEffect(() => {
    return cleanupSubscription;
  }, [cleanupSubscription]);

  const handleStreamMessage = useCallback(
    (
      event: AiChatStreamPayload,
      messageId: string,
      startStream: () => Promise<void>,
    ) => {
      if (event.messageId !== messageId) {
        return;
      }

      switch (event.status) {
        case 'PENDING':
          startStream();
          break;

        case 'STREAMING':
          setStreamedMessage(previous => {
            if (!previous || previous.id !== messageId) {
              return previous;
            }

            return {
              ...previous,
              content: previous.content + (event.chunk ?? ''),
              status: 'STREAMING',
            };
          });
          break;

        case 'COMPLETED':
          setStreamedMessage(previous => {
            if (!previous || previous.id !== messageId) {
              return previous;
            }

            return {
              ...previous,
              content: event.fullContent ?? previous.content,
              quickReplies: event.quickReplies ?? [],
              status: 'COMPLETED',
            };
          });

          cleanupSubscription();
          setIsBootstrapPending(false);

          refreshChat().catch(error => {
            console.error('AI chat refresh failed:', error);
          });
          break;

        case 'FAILED':
          setStreamedMessage(previous => {
            if (!previous || previous.id !== messageId) {
              return previous;
            }

            return {
              ...previous,
              content: event.fullContent ?? previous.content,
              status: 'FAILED',
              error: event.error ?? 'Unable to generate a response.',
            };
          });

          cleanupSubscription();
          setIsBootstrapPending(false);

          showToast(event.error ?? 'Unable to generate a response.', 'error');
          break;
      }
    },
    [cleanupSubscription, refreshChat],
  );

  const sendAiChatMessage = useCallback(
    async (input: SendAiChatMessageInput) => {
      if (isBootstrapPending) {
        return;
      }

      setIsBootstrapPending(true);
      startRequestedRef.current = false;

      try {
        const prepared = await triggerPrepareAiChatMessage({
          input,
        }).unwrap();

        const { streamId, userMessage, aiMessage } =
          prepared.prepareAiChatMessage;

        // Keep both prepared messages available to the chat component.
        setPreparedMessages([
          {
            id: userMessage.id,
            role: userMessage.role,
            content: userMessage.content,
            createdAt:
              userMessage.createdAt?.toString() ?? new Date().toISOString(),
          },
          {
            id: aiMessage.id,
            role: aiMessage.role,
            content: aiMessage.content,
            createdAt:
              aiMessage.createdAt?.toString() ?? new Date().toISOString(),
          },
        ]);

        setStreamedMessage({
          id: aiMessage.id,
          content: '',
          quickReplies: [],
          status: 'PENDING',
        });

        setValue('aiChat.message', '');

        cleanupSubscription();

        const startStream = async () => {
          if (startRequestedRef.current) {
            return;
          }

          startRequestedRef.current = true;

          try {
            const started = await triggerStartAiChatMessage({
              messageId: aiMessage.id,
              streamId,
            }).unwrap();

            if (!started) {
              throw new Error('Unable to start AI response.');
            }
          } catch (error) {
            setStreamedMessage(previous =>
              previous?.id === aiMessage.id
                ? {
                    ...previous,
                    status: 'FAILED',
                    error: getApiErrorMessage(error),
                  }
                : previous,
            );

            cleanupSubscription();
            setIsBootstrapPending(false);

            showToast(getApiErrorMessage(error), 'error');
          }
        };

        unsubscribeRef.current = subscribeToAiChat(
          streamId,
          event => {
            handleStreamMessage(event, aiMessage.id, startStream);
          },
          error => {
            console.error('AI chat subscription error:', error);

            setStreamedMessage(previous =>
              previous?.id === aiMessage.id
                ? {
                    ...previous,
                    status: 'FAILED',
                    error: 'Connection to AI chat was lost.',
                  }
                : previous,
            );

            cleanupSubscription();
            setIsBootstrapPending(false);

            showToast('Connection to AI chat was lost.', 'error');
          },
        );
      } catch (error) {
        console.error('AI chat preparation failed:', error);

        cleanupSubscription();
        setIsBootstrapPending(false);

        showToast(getApiErrorMessage(error), 'error');
      }
    },
    [
      cleanupSubscription,
      handleStreamMessage,
      isBootstrapPending,
      setValue,
      triggerPrepareAiChatMessage,
      triggerStartAiChatMessage,
    ],
  );

  return {
    isBootstrapPending,
    preparedMessages,
    streamedMessage,
    sendAiChatMessage,
  };
};
