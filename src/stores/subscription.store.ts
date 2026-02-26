import { create } from 'zustand';
import type { SubscriptionTier } from '@/types';
import { FREE_TIER_DAILY_SESSIONS } from '@/lib/constants';

interface SubscriptionState {
  tier: SubscriptionTier;
  dailySessionsRemaining: number;
  maxDailySessions: number;
  decrementSession: () => void;
  resetDailySessions: () => void;
  setTier: (tier: SubscriptionTier) => void;
  canStartSession: () => boolean;
}

export const useSubscriptionStore = create<SubscriptionState>((set, get) => ({
  tier: 'free',
  dailySessionsRemaining: FREE_TIER_DAILY_SESSIONS,
  maxDailySessions: FREE_TIER_DAILY_SESSIONS,
  decrementSession: () =>
    set((state) => ({
      dailySessionsRemaining: Math.max(0, state.dailySessionsRemaining - 1),
    })),
  resetDailySessions: () =>
    set((state) => ({
      dailySessionsRemaining:
        state.tier === 'free' ? FREE_TIER_DAILY_SESSIONS : Infinity,
    })),
  setTier: (tier) =>
    set({
      tier,
      dailySessionsRemaining: tier === 'free' ? FREE_TIER_DAILY_SESSIONS : Infinity,
      maxDailySessions: tier === 'free' ? FREE_TIER_DAILY_SESSIONS : Infinity,
    }),
  canStartSession: () => {
    const state = get();
    return state.tier !== 'free' || state.dailySessionsRemaining > 0;
  },
}));
