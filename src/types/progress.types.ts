import type { ModuleType } from './module.types';

export interface XPGain {
  amount: number;
  source: 'session' | 'streak' | 'achievement' | 'challenge' | 'bonus';
  description: string;
}

export interface LevelConfig {
  level: number;
  xpRequired: number;
  title: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'streak' | 'accuracy' | 'speed' | 'volume' | 'special';
  requirement: AchievementRequirement;
  xpReward: number;
}

export interface AchievementRequirement {
  type: 'streak_days' | 'total_sessions' | 'perfect_score' | 'elo_reached' | 'level_reached' | 'problems_solved';
  value: number;
  moduleType?: ModuleType;
}

export interface UserAchievement {
  achievementId: string;
  unlockedAt: string;
}

export interface UserModuleStats {
  moduleType: ModuleType;
  eloRating: number;
  problemsAttempted: number;
  problemsCorrect: number;
  totalTimeSpent: number;
  bestStreak: number;
  lastPlayedAt: string | null;
}
