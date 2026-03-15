export interface Message {
  id: string;
  matchId: string;
  senderId: string;
  receiverId: string;
  content: string;
  messageType: 'text' | 'system' | 'status';
  metadata?: Record<string, any>;
  createdAt: Date;
}
