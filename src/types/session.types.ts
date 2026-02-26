import type { ModuleType, Difficulty } from './module.types';

export interface SessionConfig {
  moduleType: ModuleType;
  difficulty: Difficulty;
  problemCount: number;
  timeLimit: number | null;
}

export interface UserAnswer {
  problemId: string;
  answer: string;
  isCorrect: boolean;
  timeSpent: number;
  submittedAt: string;
}

export interface SessionResult {
  id: string;
  moduleType: ModuleType;
  difficulty: Difficulty;
  startedAt: string;
  completedAt: string;
  totalTime: number;
  problemCount: number;
  correctCount: number;
  accuracy: number;
  xpEarned: number;
  eloDelta: number;
  newElo: number;
  streakMaintained: boolean;
  answers: UserAnswer[];
}

export interface SessionSummary {
  id: string;
  moduleType: ModuleType;
  completedAt: string;
  accuracy: number;
  xpEarned: number;
  eloDelta: number;
  totalTime: number;
}
