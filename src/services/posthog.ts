/**
 * PostHog Analytics Configuration
 *
 * Integration steps:
 * 1. Install: npx expo install posthog-react-native
 * 2. Set EXPO_PUBLIC_POSTHOG_KEY and EXPO_PUBLIC_POSTHOG_HOST in .env
 * 3. Wrap your app in PostHogProvider (see providers/AnalyticsProvider)
 */

export const posthogConfig = {
  apiKey: process.env.EXPO_PUBLIC_POSTHOG_KEY ?? '',
  host: process.env.EXPO_PUBLIC_POSTHOG_HOST ?? 'https://app.posthog.com',
};

if (!posthogConfig.apiKey && __DEV__) {
  console.warn(
    '[Apex Mind] EXPO_PUBLIC_POSTHOG_KEY is not set. Analytics will be disabled.',
  );
}

/**
 * Standard event names for consistent analytics tracking.
 */
export const AnalyticsEvents = {
  // Auth
  SIGNED_UP: 'signed_up',
  SIGNED_IN: 'signed_in',
  SIGNED_OUT: 'signed_out',

  // Onboarding
  ONBOARDING_GOAL_SELECTED: 'onboarding_goal_selected',
  ONBOARDING_DIAGNOSTIC_COMPLETED: 'onboarding_diagnostic_completed',
  ONBOARDING_DAILY_GOAL_SET: 'onboarding_daily_goal_set',
  ONBOARDING_COMPLETED: 'onboarding_completed',

  // Training
  SESSION_STARTED: 'session_started',
  SESSION_COMPLETED: 'session_completed',
  SESSION_ABANDONED: 'session_abandoned',
  PROBLEM_ANSWERED: 'problem_answered',

  // N-Back
  NBACK_SESSION_STARTED: 'nback_session_started',
  NBACK_SESSION_COMPLETED: 'nback_session_completed',
  NBACK_LEVEL_CHANGED: 'nback_level_changed',

  // Progress
  LEVEL_UP: 'level_up',
  ACHIEVEMENT_UNLOCKED: 'achievement_unlocked',
  STREAK_EXTENDED: 'streak_extended',
  STREAK_BROKEN: 'streak_broken',

  // Subscription
  PAYWALL_VIEWED: 'paywall_viewed',
  SUBSCRIPTION_STARTED: 'subscription_started',
  SUBSCRIPTION_CANCELLED: 'subscription_cancelled',

  // Navigation
  SCREEN_VIEWED: 'screen_viewed',
  MODULE_OPENED: 'module_opened',
} as const;

export type AnalyticsEvent = (typeof AnalyticsEvents)[keyof typeof AnalyticsEvents];
