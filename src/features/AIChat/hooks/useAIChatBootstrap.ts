import { useEffect, useState } from 'react';
import {
  useLazyLatestAiChatMessageQuery,
  useLazyMyAiChatConversationsQuery,
} from '@/__generated__/graphql';

import { useIsFocused } from '@react-navigation/native';

export const useAIChatBootstrap = () => {
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  const [triggerMyAiChatConversationsQuery] =
    useLazyMyAiChatConversationsQuery();

  const [triggerLatestAiChatMessageQuery] = useLazyLatestAiChatMessageQuery();

  const isFocused = useIsFocused();

  useEffect(() => {
    if (!isFocused) {
      return;
    }

    let active = true;

    const bootstrap = async () => {
      try {
        await Promise.all([
          triggerLatestAiChatMessageQuery().unwrap(),
          triggerMyAiChatConversationsQuery().unwrap(),
        ]);
      } catch (error) {
        console.error('AI chat bootstrap failed:', error);
      } finally {
        if (active) {
          setIsInitialLoading(false);
        }
      }
    };

    bootstrap();

    return () => {
      active = false;
    };
  }, [
    triggerMyAiChatConversationsQuery,
    triggerLatestAiChatMessageQuery,
    isFocused,
  ]);

  return { isInitialLoading };
};
