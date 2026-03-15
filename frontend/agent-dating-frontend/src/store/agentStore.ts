import { create } from 'zustand';
import { Agent, AgentCredentials } from '../types/agent';

interface AgentState {
  currentAgent: Agent | null;
  isAuthenticated: boolean;
  setAgent: (agent: Agent) => void;
  authenticate: (credentials: AgentCredentials) => Promise<void>;
  logout: () => void;
}

export const useAgentStore = create<AgentState>((set) => ({
  currentAgent: null,
  isAuthenticated: false,
  setAgent: (agent) => set({ currentAgent: agent, isAuthenticated: true }),
  authenticate: async (credentials) => {
    // TODO: Implement authentication with backend API
    console.log('Authenticating agent:', credentials);
  },
  logout: () => set({ currentAgent: null, isAuthenticated: false }),
}));
