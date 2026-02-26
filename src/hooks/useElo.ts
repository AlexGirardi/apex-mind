import { useCallback } from 'react';
import { calculateNewElo } from '@/lib/elo';
import { useProgressStore } from '@/stores';
import type { ModuleType } from '@/types';

export function useElo(moduleType: ModuleType) {
  const elo = useProgressStore((s) => s.elo[moduleType]);
  const updateElo = useProgressStore((s) => s.updateElo);

  const processResult = useCallback(
    (problemElo: number, isCorrect: boolean, gamesPlayed: number = 0) => {
      const newElo = calculateNewElo(elo, problemElo, isCorrect, gamesPlayed);
      updateElo(moduleType, newElo);
      return { newElo, delta: newElo - elo };
    },
    [elo, moduleType, updateElo],
  );

  return { elo, processResult };
}
