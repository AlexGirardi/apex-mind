import { useCallback } from 'react';
import { calculateSessionXP } from '@/lib/xp';
import { useProgressStore } from '@/stores';
import type { Difficulty } from '@/types';

export function useXP() {
  const xp = useProgressStore((s) => s.xp);
  const streak = useProgressStore((s) => s.streak.current);
  const addXP = useProgressStore((s) => s.addXP);

  const awardSessionXP = useCallback(
    (accuracy: number, problemCount: number, difficulty: Difficulty) => {
      const gain = calculateSessionXP(accuracy, problemCount, difficulty, streak);
      addXP(gain.amount);
      return gain;
    },
    [streak, addXP],
  );

  return { xp, awardSessionXP };
}
