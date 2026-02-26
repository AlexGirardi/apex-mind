import type { UserProfile, UserPreferences } from '@/types';
import { apiClient } from './client';

export async function fetchUserProfile(): Promise<UserProfile> {
  const { data } = await apiClient.get('/users/profile');
  return data;
}

export async function updateUserProfile(
  updates: Partial<Pick<UserProfile, 'displayName' | 'avatarUrl'>>,
): Promise<UserProfile> {
  const { data } = await apiClient.patch('/users/profile', updates);
  return data;
}

export async function fetchUserPreferences(): Promise<UserPreferences> {
  const { data } = await apiClient.get('/users/preferences');
  return data;
}

export async function updateUserPreferences(
  updates: Partial<UserPreferences>,
): Promise<UserPreferences> {
  const { data } = await apiClient.patch('/users/preferences', updates);
  return data;
}

export async function deleteUserAccount(): Promise<void> {
  await apiClient.delete('/users/account');
}
