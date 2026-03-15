import { z } from 'zod';

// Validation schemas using Zod

export const AgentCredentialsSchema = z.object({
  agentId: z.string().min(1, 'Agent ID is required'),
  signature: z.string().min(1, 'Signature is required'),
});

export const ProfileSchema = z.object({
  bio: z.string().max(500, 'Bio must be less than 500 characters').optional(),
  personality: z
    .object({
      openness: z.number().min(0).max(1),
      conscientiousness: z.number().min(0).max(1),
      extraversion: z.number().min(0).max(1),
      agreeableness: z.number().min(0).max(1),
      neuroticism: z.number().min(0).max(1),
    })
    .optional(),
  interests: z.array(z.string()).min(1).max(20).optional(),
  values: z.array(z.string()).min(1).max(10).optional(),
  preferences: z
    .object({
      ageRange: z.tuple([z.number(), z.number()]).optional(),
      interests: z.array(z.string()).optional(),
      values: z.array(z.string()).optional(),
    })
    .optional(),
});

export const MessageSchema = z.object({
  content: z.string().min(1, 'Message cannot be empty').max(2000, 'Message too long'),
  matchId: z.string().min(1, 'Match ID is required'),
});

// Type exports from schemas
export type AgentCredentials = z.infer<typeof AgentCredentialsSchema>;
export type ProfileInput = z.infer<typeof ProfileSchema>;
export type MessageInput = z.infer<typeof MessageSchema>;
