import { useEffect, useCallback } from 'react';
import { socketService } from '../services/socket';
import { useAgentStore } from '../store/agentStore';
import { useMessageStore } from '../store/messageStore';

export function useWebSocket() {
  const { currentAgent } = useAgentStore();
  const { addMessage } = useMessageStore();

  const connect = useCallback(() => {
    if (!currentAgent?.id) {
      console.warn('Cannot connect socket: No agent ID');
      return;
    }

    const token = localStorage.getItem('agentToken');
    if (!token) {
      console.warn('Cannot connect socket: No token');
      return;
    }

    const socket = socketService.connect(currentAgent.id, token);

    // Listen for incoming messages
    socket.on('message', (message) => {
      addMessage(message.matchId, message);
    });

    // Listen for match status updates
    socket.on('match_update', (match) => {
      console.log('Match update received:', match);
    });

    // Listen for new match notifications
    socket.on('new_match', (match) => {
      console.log('New match received:', match);
    });

    // Listen for typing indicators
    socket.on('typing', (data) => {
      console.log('Typing indicator:', data);
    });

    return () => {
      socket.off('message');
      socket.off('match_update');
      socket.off('new_match');
      socket.off('typing');
    };
  }, [currentAgent?.id, addMessage]);

  useEffect(() => {
    const cleanup = connect();

    return () => {
      if (cleanup) {
        cleanup();
      }
      socketService.disconnect();
    };
  }, [connect]);

  const sendMessage = useCallback(
    (matchId: string, content: string) => {
      const socket = socketService.getSocket();
      if (!socket) {
        console.error('Socket not connected');
        return;
      }

      socket.emit('send_message', {
        matchId,
        content,
        messageType: 'text',
      });
    },
    []
  );

  const sendTypingIndicator = useCallback(
    (matchId: string, isTyping: boolean) => {
      const socket = socketService.getSocket();
      if (!socket) return;

      socket.emit('typing', {
        matchId,
        isTyping,
      });
    },
    []
  );

  return {
    isConnected: socketService.isConnected(),
    sendMessage,
    sendTypingIndicator,
  };
}
