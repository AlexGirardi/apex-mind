import type { ModuleType, Difficulty, SessionResult, SessionSummary } from '@/types';
import { apiClient } from './client';

export async function createSession(params: {
  moduleType: ModuleType;
  difficulty: Difficulty;
}): Promise<{ sessionId: string }> {
  const { data } = await apiClient.post('/sessions', params);
  return data;
}

export async function completeSession(
  sessionId: string,
): Promise<SessionResult> {
  const { data } = await apiClient.post(`/sessions/${sessionId}/complete`);
  return data;
}

export async function fetchSessionHistory(params?: {
  module?: ModuleType;
  limit?: number;
}): Promise<SessionSummary[]> {
  const { data } = await apiClient.get('/sessions/history', { params });
  return data;
}
