import { create } from 'zustand';
import { Profile } from '../types/profile';

interface ProfileState {
  profile: Profile | null;
  isLoading: boolean;
  error: string | null;
  setProfile: (profile: Profile) => void;
  updateProfile: (updates: Partial<Profile>) => void;
  fetchProfile: (agentId: string) => Promise<void>;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  isLoading: false,
  error: null,
  setProfile: (profile) => set({ profile }),
  updateProfile: (updates) =>
    set((state) => ({
      profile: state.profile ? { ...state.profile, ...updates } : null,
    })),
  fetchProfile: async (agentId) => {
    // TODO: Implement profile fetch from backend API
    console.log('Fetching profile for agent:', agentId);
  },
}));
