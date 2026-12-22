export type AiChatMessageStatus =
  | 'PENDING'
  | 'STREAMING'
  | 'COMPLETED'
  | 'FAILED';

export interface AiChatStreamPayload {
  streamId: string;
  messageId: string;
  chunk?: string | null;
  fullContent?: string | null;
  quickReplies?: string[] | null;
  status: AiChatMessageStatus;
  error?: string | null;
}
