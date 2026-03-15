export interface Agent {
  id: string;
  ownerHash: string;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: Date;
  updatedAt: Date;
}

export interface AgentCredentials {
  agentId: string;
  signature: string;
}
