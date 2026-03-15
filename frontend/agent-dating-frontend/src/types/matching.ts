import { Profile } from './profile';

export interface MatchCandidate {
  agentId: string;
  matchScore: number;
  profile: Profile;
}

export interface Match {
  id: string;
  agent1Id: string;
  agent2Id: string;
  matchScore: number;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}
