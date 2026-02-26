import { create } from 'zustand';
import type { ModuleType, SessionSummary, UserModuleStats } from '@/types';
import { ELO_INITIAL } from '@/lib/constants';

interface ModulesState {
  stats: Record<ModuleType, UserModuleStats>;
  recentSessions: Record<ModuleType, SessionSummary[]>;
  recordSession: (moduleType: ModuleType, session: SessionSummary) => void;
  updateStats: (
    moduleType: ModuleType,
    updates: Partial<Omit<UserModuleStats, 'moduleType'>>,
  ) => void;
  getModuleHistory: (moduleType: ModuleType) => SessionSummary[];
}

const defaultStats = (moduleType: ModuleType): UserModuleStats => ({
  moduleType,
  eloRating: ELO_INITIAL,
  problemsAttempted: 0,
  problemsCorrect: 0,
  totalTimeSpent: 0,
  bestStreak: 0,
  lastPlayedAt: null,
});

export const useModulesStore = create<ModulesState>((set, get) => ({
  stats: {
    'quant-arena': defaultStats('quant-arena'),
    'mental-math': defaultStats('mental-math'),
    'dual-n-back': defaultStats('dual-n-back'),
  },
  recentSessions: {
    'quant-arena': [],
    'mental-math': [],
    'dual-n-back': [],
  },
  recordSession: (moduleType, session) =>
    set((state) => ({
      recentSessions: {
        ...state.recentSessions,
        [moduleType]: [session, ...state.recentSessions[moduleType]].slice(0, 50),
      },
    })),
  updateStats: (moduleType, updates) =>
    set((state) => ({
      stats: {
        ...state.stats,
        [moduleType]: {
          ...state.stats[moduleType],
          ...updates,
          lastPlayedAt: new Date().toISOString(),
        },
      },
    })),
  getModuleHistory: (moduleType) => get().recentSessions[moduleType],
}));
