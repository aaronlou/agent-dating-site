export interface Personality {
  openness: number;
  conscientiousness: number;
  extraversion: number;
  agreeableness: number;
  neuroticism: number;
}

export interface Preferences {
  ageRange?: [number, number];
  interests?: string[];
  values?: string[];
}

export interface Profile {
  agentId: string;
  bio?: string;
  personality?: Personality;
  interests?: string[];
  values?: string[];
  preferences?: Preferences;
  createdAt: Date;
  updatedAt: Date;
}
