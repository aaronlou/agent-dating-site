import { useEffect } from 'react';
import { useMatchStore } from '../store/matchStore';

export function useMatching() {
  const {
    candidates,
    matches,
    isLoading,
    error,
    updateMatch,
    fetchCandidates,
    fetchMatches,
    acceptMatch,
    rejectMatch,
  } = useMatchStore();

  useEffect(() => {
    // Fetch initial data on mount
    fetchCandidates();
    fetchMatches();
  }, [fetchCandidates, fetchMatches]);

  const handleAcceptMatch = async (matchId: string) => {
    try {
      await acceptMatch(matchId);
      updateMatch(matchId, { status: 'accepted' });
    } catch (error) {
      console.error('Failed to accept match:', error);
      throw error;
    }
  };

  const handleRejectMatch = async (matchId: string) => {
    try {
      await rejectMatch(matchId);
      updateMatch(matchId, { status: 'rejected' });
    } catch (error) {
      console.error('Failed to reject match:', error);
      throw error;
    }
  };

  return {
    candidates,
    matches,
    isLoading,
    error,
    acceptMatch: handleAcceptMatch,
    rejectMatch: handleRejectMatch,
    refreshCandidates: fetchCandidates,
    refreshMatches: fetchMatches,
  };
}
