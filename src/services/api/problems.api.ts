import type { Problem, ModuleType, Difficulty } from '@/types';
import { apiClient } from './client';

export async function fetchProblems(params: {
  module?: ModuleType;
  difficulty?: Difficulty;
  limit?: number;
}): Promise<Problem[]> {
  const { data } = await apiClient.get('/problems', { params });
  return data;
}

export async function fetchDailyChallenge(): Promise<Problem> {
  const { data } = await apiClient.get('/problems/daily');
  return data;
}
