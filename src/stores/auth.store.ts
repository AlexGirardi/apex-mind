import { create } from 'zustand';
import type { User, UserGoal } from '@/types';

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
  hasCompletedOnboarding: boolean;
  onboardingData: {
    selectedGoal: UserGoal | null;
    diagnosticScore: number | null;
    dailyGoalMinutes: number | null;
  };
  setUser: (user: User | null) => void;
  setAuthenticated: (value: boolean) => void;
  setOnboardingComplete: () => void;
  setOnboardingData: (data: Partial<AuthState['onboardingData']>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  isLoading: true,
  user: null,
  hasCompletedOnboarding: false,
  onboardingData: {
    selectedGoal: null,
    diagnosticScore: null,
    dailyGoalMinutes: null,
  },
  setUser: (user) => set({ user, isAuthenticated: !!user, isLoading: false }),
  setAuthenticated: (value) => set({ isAuthenticated: value, isLoading: false }),
  setOnboardingComplete: () => set({ hasCompletedOnboarding: true }),
  setOnboardingData: (data) =>
    set((state) => ({
      onboardingData: { ...state.onboardingData, ...data },
    })),
  logout: () =>
    set({
      isAuthenticated: false,
      user: null,
      hasCompletedOnboarding: false,
      onboardingData: { selectedGoal: null, diagnosticScore: null, dailyGoalMinutes: null },
    }),
}));
