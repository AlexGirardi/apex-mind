import { useCallback, useMemo } from 'react';
import { useProgressStore } from '@/stores';
import { STREAK_GRACE_HOURS } from '@/lib/constants';

export function useStreak() {
  const streak = useProgressStore((s) => s.streak);
  const updateStreak = useProgressStore((s) => s.updateStreak);

  const isActiveToday = useMemo(() => {
    if (!streak.lastActiveDate) return false;
    const today = new Date().toISOString().split('T')[0];
    return streak.lastActiveDate === today;
  }, [streak.lastActiveDate]);

  const isAtRisk = useMemo(() => {
    if (!streak.lastActiveDate || streak.current === 0) return false;
    const lastActive = new Date(streak.lastActiveDate);
    const now = new Date();
    const hoursSince = (now.getTime() - lastActive.getTime()) / (1000 * 60 * 60);
    return hoursSince > 24 && hoursSince < STREAK_GRACE_HOURS;
  }, [streak.lastActiveDate, streak.current]);

  const isExpired = useMemo(() => {
    if (!streak.lastActiveDate || streak.current === 0) return false;
    const lastActive = new Date(streak.lastActiveDate);
    const now = new Date();
    const hoursSince = (now.getTime() - lastActive.getTime()) / (1000 * 60 * 60);
    return hoursSince >= STREAK_GRACE_HOURS;
  }, [streak.lastActiveDate, streak.current]);

  const recordActivity = useCallback(() => {
    updateStreak();
  }, [updateStreak]);

  return {
    current: streak.current,
    longest: streak.longest,
    lastActiveDate: streak.lastActiveDate,
    isActiveToday,
    isAtRisk,
    isExpired,
    recordActivity,
  };
}
