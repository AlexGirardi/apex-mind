import type { LevelConfig } from '@/types';
import { LEVEL_TITLES } from './constants';

export function getXPForLevel(level: number): number {
  if (level <= 1) return 0;
  return Math.round(50 * Math.pow(level - 1, 1.8));
}

export function getLevelForXP(xp: number): {
  level: number;
  title: string;
  xpForCurrentLevel: number;
  xpForNextLevel: number;
  progress: number;
} {
  let level = 1;
  while (getXPForLevel(level + 1) <= xp) {
    level++;
    if (level >= 100) break;
  }

  const xpForCurrentLevel = getXPForLevel(level);
  const xpForNextLevel = getXPForLevel(level + 1);
  const progress =
    xpForNextLevel > xpForCurrentLevel
      ? (xp - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)
      : 1;

  return {
    level,
    title: getLevelTitle(level),
    xpForCurrentLevel,
    xpForNextLevel,
    progress: Math.min(Math.max(progress, 0), 1),
  };
}

export function getLevelTitle(level: number): string {
  for (const tier of LEVEL_TITLES) {
    if (level >= tier.min && level <= tier.max) return tier.title;
  }
  return 'Apex Mind';
}

export function generateLevelConfigs(maxLevel: number = 100): LevelConfig[] {
  return Array.from({ length: maxLevel }, (_, i) => ({
    level: i + 1,
    xpRequired: getXPForLevel(i + 1),
    title: getLevelTitle(i + 1),
  }));
}
