import { useEffect } from 'react';
import { useAgentStore } from '../store/agentStore';
import { storageService } from '../services/storage';
import { AgentCredentials } from '../types/agent';

export function useAgentAuth() {
  const { currentAgent, isAuthenticated, authenticate, logout } =
    useAgentStore();

  useEffect(() => {
    // Check for stored credentials on mount
    const storedCredentials = storageService.get<AgentCredentials>('credentials');
    if (storedCredentials) {
      authenticate(storedCredentials);
    }
  }, [authenticate]);

  const login = async (credentials: AgentCredentials) => {
    try {
      await authenticate(credentials);
      storageService.set('credentials', credentials);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const logoutUser = () => {
    logout();
    storageService.remove('credentials');
    storageService.remove('agentToken');
  };

  return {
    currentAgent,
    isAuthenticated,
    login,
    logout: logoutUser,
  };
}
