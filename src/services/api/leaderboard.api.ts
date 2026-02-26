import type { ModuleType } from '@/types';
import { apiClient } from './client';

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  avatarUrl: string | null;
  elo: number;
  eloDelta: number;
}

export async function fetchLeaderboard(params?: {
  module?: ModuleType;
  timeFrame?: 'daily' | 'weekly' | 'allTime';
  limit?: number;
}): Promise<LeaderboardEntry[]> {
  const { data } = await apiClient.get('/leaderboard', { params });
  return data;
}
