export { apiClient } from './client';
export { loginWithCredentials, registerUser, refreshAuthToken, getCurrentUser, logoutUser } from './auth.api';
export type { LoginPayload, RegisterPayload, AuthResponse } from './auth.api';
export { fetchUserProfile, updateUserProfile, fetchUserPreferences, updateUserPreferences, deleteUserAccount } from './users.api';
export { fetchProblems, fetchDailyChallenge } from './problems.api';
export { createSession, completeSession, fetchSessionHistory } from './sessions.api';
export { fetchLeaderboard } from './leaderboard.api';
export type { LeaderboardEntry } from './leaderboard.api';
