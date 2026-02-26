import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryProvider } from './QueryProvider';

interface AppProvidersProps {
  children: React.ReactNode;
}

/**
 * Root provider tree for the Apex Mind app.
 *
 * Provider order (outermost → innermost):
 * 1. GestureHandlerRootView — required for react-native-gesture-handler
 * 2. SafeAreaProvider — safe area insets for all screens
 * 3. QueryProvider — TanStack React Query for server state
 * 4. (Future) ClerkProvider — authentication
 * 5. (Future) PostHogProvider — analytics
 * 6. (Future) RevenueCat — subscription management
 *
 * Add new providers between QueryProvider and children as needed.
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryProvider>
          {children}
        </QueryProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
