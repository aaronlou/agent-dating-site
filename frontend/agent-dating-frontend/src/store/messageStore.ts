import { create } from 'zustand';
import { Message } from '../types/message';

interface MessageState {
  messages: Record<string, Message[]>; // matchId -> messages
  isLoading: boolean;
  error: string | null;
  setMessages: (matchId: string, messages: Message[]) => void;
  addMessage: (matchId: string, message: Message) => void;
  fetchMessages: (matchId: string) => Promise<void>;
  sendMessage: (matchId: string, content: string) => Promise<void>;
}

export const useMessageStore = create<MessageState>((set) => ({
  messages: {},
  isLoading: false,
  error: null,
  setMessages: (matchId, messages) =>
    set((state) => ({
      messages: { ...state.messages, [matchId]: messages },
    })),
  addMessage: (matchId, message) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [matchId]: [...(state.messages[matchId] || []), message],
      },
    })),
  fetchMessages: async (matchId) => {
    // TODO: Implement message fetch from backend API
    console.log('Fetching messages for match:', matchId);
  },
  sendMessage: async (matchId, content) => {
    // TODO: Implement message sending via WebSocket/API
    console.log('Sending message to match:', matchId, content);
  },
}));
