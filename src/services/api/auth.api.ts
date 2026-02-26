import type { User } from '@/types';
import { apiClient } from './client';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  displayName: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export async function loginWithCredentials(payload: LoginPayload): Promise<AuthResponse> {
  const { data } = await apiClient.post('/auth/login', payload);
  return data;
}

export async function registerUser(payload: RegisterPayload): Promise<AuthResponse> {
  const { data } = await apiClient.post('/auth/register', payload);
  return data;
}

export async function refreshAuthToken(refreshToken: string): Promise<{ token: string }> {
  const { data } = await apiClient.post('/auth/refresh', { refreshToken });
  return data;
}

export async function getCurrentUser(): Promise<User> {
  const { data } = await apiClient.get('/auth/me');
  return data;
}

export async function logoutUser(): Promise<void> {
  await apiClient.post('/auth/logout');
}
