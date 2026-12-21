import { AiChatStreamPayload } from './graphql/types/ai-chat-stream.types';
import { wsClient } from './wsClient';

interface AiChatStreamResult {
  aiChatStream: AiChatStreamPayload;
}

interface AiChatStreamVariables {
  streamId: string;
}

const AI_CHAT_STREAM_SUBSCRIPTION = `
  subscription AiChatStream($streamId: String!) {
    aiChatStream(streamId: $streamId) {
      streamId
      messageId
      chunk
      fullContent
      quickReplies
      status
      error
    }
  }
`;

export function subscribeToAiChat(
  streamId: string,
  onMessage: (payload: AiChatStreamPayload) => void,
  onError?: (error: unknown) => void,
): () => void {
  return wsClient.subscribe<AiChatStreamResult, AiChatStreamVariables>(
    {
      query: AI_CHAT_STREAM_SUBSCRIPTION,
      variables: { streamId },
    },
    {
      next: result => {
        const payload = result.data?.aiChatStream;

        if (payload) {
          onMessage(payload);
        }

        if (result.errors?.length) {
          onError?.(result.errors);
        }
      },

      error: onError ?? (() => undefined),

      complete: () => undefined,
    },
  );
}
