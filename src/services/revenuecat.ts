/**
 * RevenueCat In-App Purchases Configuration
 *
 * Integration steps:
 * 1. Install: npx expo install react-native-purchases
 * 2. Set EXPO_PUBLIC_REVENUECAT_IOS_KEY and EXPO_PUBLIC_REVENUECAT_ANDROID_KEY in .env
 * 3. Call initializeRevenueCat() in your root layout after auth is ready
 */

import { Platform } from 'react-native';

export const revenueCatConfig = {
  iosKey: process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY ?? '',
  androidKey: process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY ?? '',
};

export function getRevenueCatApiKey(): string {
  const key =
    Platform.OS === 'ios'
      ? revenueCatConfig.iosKey
      : revenueCatConfig.androidKey;

  if (!key && __DEV__) {
    console.warn(
      `[Apex Mind] RevenueCat ${Platform.OS} API key is not set. Subscriptions will not function.`,
    );
  }

  return key;
}

/**
 * Initialize RevenueCat.
 * Call this once after the user is authenticated.
 *
 * Usage:
 * ```ts
 * import Purchases from 'react-native-purchases';
 * import { initializeRevenueCat } from '@/services/revenuecat';
 *
 * await initializeRevenueCat(userId);
 * ```
 */
export async function initializeRevenueCat(userId?: string): Promise<void> {
  const apiKey = getRevenueCatApiKey();
  if (!apiKey) return;

  try {
    // Dynamic import so the app doesn't crash if the package isn't installed yet
    const Purchases = (await import('react-native-purchases')).default;

    Purchases.configure({ apiKey });

    if (userId) {
      await Purchases.logIn(userId);
    }
  } catch (error) {
    if (__DEV__) {
      console.warn('[Apex Mind] RevenueCat initialization failed:', error);
    }
  }
}

export const ENTITLEMENT_IDS = {
  pro: 'pro_access',
  elite: 'elite_access',
} as const;

export const OFFERING_IDS = {
  default: 'default',
} as const;
