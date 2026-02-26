import type { ModuleType } from './module.types';
import type { SubscriptionTier } from './subscription.types';

export interface User {
  id: string;
  email: string;
  displayName: string;
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile extends User {
  level: number;
  xp: number;
  elo: Record<ModuleType, number>;
  streakCurrent: number;
  streakLongest: number;
  totalSessionsCompleted: number;
  totalMinutesTrained: number;
  tier: SubscriptionTier;
}

export interface UserPreferences {
  dailyGoalMinutes: number;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  notificationsEnabled: boolean;
  reminderTime: string;
}

export type UserGoal = 'quant_interview' | 'stem_career' | 'self_improvement' | 'curious';
