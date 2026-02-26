import type { Difficulty, XPGain } from '@/types';

const BASE_XP: Record<Difficulty, number> = {
  easy: 10,
  medium: 20,
  hard: 35,
};

export function getAccuracyMultiplier(accuracy: number): number {
  if (accuracy >= 1.0) return 1.5;
  if (accuracy >= 0.9) return 1.2;
  if (accuracy >= 0.7) return 1.0;
  return 0.8;
}

export function getStreakMultiplier(streakDays: number): number {
  const bonus = Math.min(streakDays * 0.1, 0.5);
  return 1 + bonus;
}

export function calculateSessionXP(
  accuracy: number,
  problemCount: number,
  difficulty: Difficulty,
  streakDays: number = 0,
): XPGain {
  const basePerProblem = BASE_XP[difficulty];
  const accuracyMult = getAccuracyMultiplier(accuracy);
  const streakMult = getStreakMultiplier(streakDays);

  const amount = Math.round(basePerProblem * problemCount * accuracyMult * streakMult);

  return {
    amount,
    source: 'session',
    description: `${problemCount} ${difficulty} problems (${Math.round(accuracy * 100)}% accuracy)`,
  };
}
