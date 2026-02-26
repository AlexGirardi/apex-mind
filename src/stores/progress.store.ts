import { create } from 'zustand';
import type { ModuleType, UserModuleStats } from '@/types';
import { ELO_INITIAL } from '@/lib/constants';

interface ProgressState {
  xp: number;
  level: number;
  elo: Record<ModuleType, number>;
  streak: { current: number; longest: number; lastActiveDate: string | null };
  dailyProgress: { sessionsCompleted: number; minutesTrained: number; goalMinutes: number };
  moduleStats: Record<ModuleType, UserModuleStats>;
  addXP: (amount: number) => void;
  updateElo: (module: ModuleType, newRating: number) => void;
  updateStreak: () => void;
  recordDailyActivity: (minutes: number) => void;
}

const defaultModuleStats = (moduleType: ModuleType): UserModuleStats => ({
  moduleType,
  eloRating: ELO_INITIAL,
  problemsAttempted: 0,
  problemsCorrect: 0,
  totalTimeSpent: 0,
  bestStreak: 0,
  lastPlayedAt: null,
});

export const useProgressStore = create<ProgressState>((set) => ({
  xp: 0,
  level: 1,
  elo: {
    'quant-arena': ELO_INITIAL,
    'mental-math': ELO_INITIAL,
    'dual-n-back': ELO_INITIAL,
  },
  streak: { current: 0, longest: 0, lastActiveDate: null },
  dailyProgress: { sessionsCompleted: 0, minutesTrained: 0, goalMinutes: 15 },
  moduleStats: {
    'quant-arena': defaultModuleStats('quant-arena'),
    'mental-math': defaultModuleStats('mental-math'),
    'dual-n-back': defaultModuleStats('dual-n-back'),
  },
  addXP: (amount) =>
    set((state) => ({
      xp: state.xp + amount,
    })),
  updateElo: (module, newRating) =>
    set((state) => ({
      elo: { ...state.elo, [module]: newRating },
      moduleStats: {
        ...state.moduleStats,
        [module]: { ...state.moduleStats[module], eloRating: newRating },
      },
    })),
  updateStreak: () =>
    set((state) => {
      const today = new Date().toISOString().split('T')[0];
      if (state.streak.lastActiveDate === today) return state;
      const newCurrent = state.streak.current + 1;
      return {
        streak: {
          current: newCurrent,
          longest: Math.max(state.streak.longest, newCurrent),
          lastActiveDate: today,
        },
      };
    }),
  recordDailyActivity: (minutes) =>
    set((state) => ({
      dailyProgress: {
        ...state.dailyProgress,
        minutesTrained: state.dailyProgress.minutesTrained + minutes,
        sessionsCompleted: state.dailyProgress.sessionsCompleted + 1,
      },
    })),
}));
