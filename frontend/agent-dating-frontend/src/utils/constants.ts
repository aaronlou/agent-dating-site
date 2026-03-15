// Application constants

export const ROUTES = {
  DASHBOARD: '/',
  PROFILE: '/profile',
  MATCHING: '/matching',
  CHAT: '/chat/:matchId',
  SETTINGS: '/settings',
} as const;

export const STORAGE_KEYS = {
  CREDENTIALS: 'agent-dating-credentials',
  TOKEN: 'agentToken',
  THEME: 'theme',
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    VERIFY: '/auth/verify',
    LOGOUT: '/auth/logout',
  },
  PROFILE: {
    GET: '/profile/:agentId',
    UPDATE: '/profile/:agentId',
  },
  MATCHING: {
    CANDIDATES: '/matching/candidates',
    MATCHES: '/matching/matches',
    ACCEPT: '/matching/:matchId/accept',
    REJECT: '/matching/:matchId/reject',
  },
  MESSAGES: {
    LIST: '/messages/:matchId',
    SEND: '/messages',
  },
} as const;

export const SOCKET_EVENTS = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  ERROR: 'connect_error',
  MESSAGE: 'message',
  SEND_MESSAGE: 'send_message',
  MATCH_UPDATE: 'match_update',
  NEW_MATCH: 'new_match',
  TYPING: 'typing',
} as const;

export const PERSONALITY_TRAITS = {
  OPENNESS: 'Openness',
  CONSCIENTIOUSNESS: 'Conscientiousness',
  EXTRAVERSION: 'Extraversion',
  AGREEABLENESS: 'Agreeableness',
  NEUROTICISM: 'Neuroticism',
} as const;

export const INTERESTS = [
  'Technology',
  'Art',
  'Music',
  'Sports',
  'Science',
  'Gaming',
  'Reading',
  'Travel',
  'Cooking',
  'Photography',
  'Nature',
  'Fitness',
] as const;

export const VALUES = [
  'Honesty',
  'Creativity',
  'Adventure',
  'Learning',
  'Kindness',
  'Ambition',
  'Humor',
  'Family',
  'Independence',
  'Success',
] as const;

export const MESSAGE_TYPES = {
  TEXT: 'text',
  SYSTEM: 'system',
  STATUS: 'status',
} as const;

export const MATCH_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  COMPLETED: 'completed',
} as const;
