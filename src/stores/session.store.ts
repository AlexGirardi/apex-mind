import { create } from 'zustand';
import type { ModuleType, Difficulty, Problem, UserAnswer, SessionResult } from '@/types';
import type { NBackMode, NBackTrial, NBackResponse } from '@/types';

interface SessionState {
  activeModule: ModuleType | null;
  difficulty: Difficulty;
  problems: Problem[];
  currentProblemIndex: number;
  answers: UserAnswer[];
  startedAt: number | null;
  elapsedSeconds: number;
  isPaused: boolean;
  // N-Back specific
  nBackLevel: number;
  nBackMode: NBackMode;
  nBackTrials: NBackTrial[];
  nBackResponses: NBackResponse[];
  // Actions
  startSession: (module: ModuleType, difficulty: Difficulty, problems: Problem[]) => void;
  submitAnswer: (answer: UserAnswer) => void;
  nextProblem: () => void;
  endSession: () => void;
  // N-Back actions
  startNBackSession: (level: number, mode: NBackMode, trials: NBackTrial[]) => void;
  recordNBackResponse: (response: NBackResponse) => void;
  reset: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  activeModule: null,
  difficulty: 'easy',
  problems: [],
  currentProblemIndex: 0,
  answers: [],
  startedAt: null,
  elapsedSeconds: 0,
  isPaused: false,
  nBackLevel: 2,
  nBackMode: 'dual',
  nBackTrials: [],
  nBackResponses: [],
  startSession: (module, difficulty, problems) =>
    set({
      activeModule: module,
      difficulty,
      problems,
      currentProblemIndex: 0,
      answers: [],
      startedAt: Date.now(),
      elapsedSeconds: 0,
      isPaused: false,
    }),
  submitAnswer: (answer) =>
    set((state) => ({ answers: [...state.answers, answer] })),
  nextProblem: () =>
    set((state) => ({ currentProblemIndex: state.currentProblemIndex + 1 })),
  endSession: () =>
    set({ isPaused: true }),
  startNBackSession: (level, mode, trials) =>
    set({
      activeModule: 'dual-n-back',
      nBackLevel: level,
      nBackMode: mode,
      nBackTrials: trials,
      nBackResponses: [],
      startedAt: Date.now(),
    }),
  recordNBackResponse: (response) =>
    set((state) => ({ nBackResponses: [...state.nBackResponses, response] })),
  reset: () =>
    set({
      activeModule: null,
      problems: [],
      currentProblemIndex: 0,
      answers: [],
      startedAt: null,
      elapsedSeconds: 0,
      isPaused: false,
      nBackTrials: [],
      nBackResponses: [],
    }),
}));
