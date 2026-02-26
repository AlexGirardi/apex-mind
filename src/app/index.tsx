import { useEffect } from 'react';
import { Redirect } from 'expo-router';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';
import { useAuthStore } from '@/stores';

export default function IndexScreen() {
  const { isAuthenticated, isLoading, hasCompletedOnboarding, setAuthenticated } = useAuthStore();

  useEffect(() => {
    // Simulate auth check — replace with Clerk when configured
    const timer = setTimeout(() => setAuthenticated(false), 500);
    return () => clearTimeout(timer);
  }, [setAuthenticated]);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.accent.red} />
      </View>
    );
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  if (!hasCompletedOnboarding) {
    return <Redirect href="/(onboarding)/goal" />;
  }

  return <Redirect href="/(tabs)" />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.bg.primary,
  },
});
