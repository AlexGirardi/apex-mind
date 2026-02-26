/**
 * Clerk Authentication Configuration
 *
 * This module exports the Clerk publishable key and
 * provides a ready-made config for ClerkProvider.
 *
 * Integration steps:
 * 1. Install: npx expo install @clerk/clerk-expo
 * 2. Set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in .env
 * 3. Wrap your app root in <ClerkProvider publishableKey={clerkPublishableKey}>
 */

export const clerkPublishableKey =
  process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY ?? '';

if (!clerkPublishableKey && __DEV__) {
  console.warn(
    '[Apex Mind] EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY is not set. Auth will not function.',
  );
}

/**
 * Token cache for Clerk using SecureStore.
 * Pass this as `tokenCache` prop to ClerkProvider.
 */
export const clerkTokenCache = {
  async getToken(key: string): Promise<string | null> {
    try {
      const { secureStorage } = await import('./storage');
      return secureStorage.get(key);
    } catch {
      return null;
    }
  },
  async saveToken(key: string, value: string): Promise<void> {
    try {
      const { secureStorage } = await import('./storage');
      await secureStorage.set(key, value);
    } catch {
      // Silently fail in non-secure environments
    }
  },
};
