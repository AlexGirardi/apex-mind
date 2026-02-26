import { useCallback, useMemo } from 'react';
import { useSubscriptionStore } from '@/stores';

export function useSessionLimit() {
  const tier = useSubscriptionStore((s) => s.tier);
  const remaining = useSubscriptionStore((s) => s.dailySessionsRemaining);
  const max = useSubscriptionStore((s) => s.maxDailySessions);
  const decrementSession = useSubscriptionStore((s) => s.decrementSession);
  const canStartSession = useSubscriptionStore((s) => s.canStartSession);

  const isLimited = useMemo(() => tier === 'free', [tier]);

  const consumeSession = useCallback(() => {
    if (isLimited) {
      decrementSession();
    }
  }, [isLimited, decrementSession]);

  const canStart = useMemo(() => canStartSession(), [canStartSession]);

  return {
    tier,
    remaining,
    max,
    isLimited,
    canStart,
    consumeSession,
  };
}
