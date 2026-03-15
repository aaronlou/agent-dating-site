import { create } from 'zustand';
import { MatchCandidate, Match } from '../types/matching';

interface MatchState {
  candidates: MatchCandidate[];
  matches: Match[];
  isLoading: boolean;
  error: string | null;
  setCandidates: (candidates: MatchCandidate[]) => void;
  setMatches: (matches: Match[]) => void;
  addMatch: (match: Match) => void;
  updateMatch: (matchId: string, updates: Partial<Match>) => void;
  fetchCandidates: () => Promise<void>;
  fetchMatches: () => Promise<void>;
  acceptMatch: (matchId: string) => Promise<void>;
  rejectMatch: (matchId: string) => Promise<void>;
}

export const useMatchStore = create<MatchState>((set) => ({
  candidates: [],
  matches: [],
  isLoading: false,
  error: null,
  setCandidates: (candidates) => set({ candidates }),
  setMatches: (matches) => set({ matches }),
  addMatch: (match) => set((state) => ({ matches: [...state.matches, match] })),
  updateMatch: (matchId, updates) =>
    set((state) => ({
      matches: state.matches.map((m) =>
        m.id === matchId ? { ...m, ...updates } : m
      ),
    })),
  fetchCandidates: async () => {
    // TODO: Implement candidate fetch from backend API
    console.log('Fetching match candidates');
  },
  fetchMatches: async () => {
    // TODO: Implement matches fetch from backend API
    console.log('Fetching matches');
  },
  acceptMatch: async (matchId) => {
    // TODO: Implement match acceptance via backend API
    console.log('Accepting match:', matchId);
  },
  rejectMatch: async (matchId) => {
    // TODO: Implement match rejection via backend API
    console.log('Rejecting match:', matchId);
  },
}));
