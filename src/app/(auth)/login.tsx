import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Link, router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Button, Input } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { useAuthStore } from '@/stores';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const setUser = useAuthStore((s) => s.setUser);

  const handleLogin = () => {
    // TODO: Replace with Clerk auth
    setUser({
      id: 'demo-user',
      email,
      displayName: 'Demo User',
      avatarUrl: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    router.replace('/(onboarding)/goal');
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text variant="h1" color={colors.accent.red}>
          APEX MIND
        </Text>
        <Text variant="body" color={colors.text.secondary} style={styles.subtitle}>
          Train your mind. Beat the market.
        </Text>
      </View>

      <View style={styles.form}>
        <Text variant="h2">Welcome back</Text>

        <Input
          label="Email"
          placeholder="you@example.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Input
          label="Password"
          placeholder="Your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Button label="Sign In" onPress={handleLogin} fullWidth />
        <Button label="Forgot password?" onPress={() => {}} variant="ghost" />

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text variant="caption" color={colors.text.tertiary}>
            or continue with
          </Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.oauthRow}>
          <Button label="Google" onPress={() => {}} variant="secondary" />
          <Button label="Apple" onPress={() => {}} variant="secondary" />
        </View>
      </View>

      <View style={styles.footer}>
        <Text variant="caption" color={colors.text.tertiary}>
          Don't have an account?{' '}
        </Text>
        <Link href="/(auth)/register">
          <Text variant="caption" color={colors.accent.red}>
            Register
          </Text>
        </Link>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: spacing[8],
  },
  subtitle: {
    marginTop: spacing[2],
  },
  form: {
    gap: spacing[4],
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    paddingVertical: spacing[2],
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border.subtle,
  },
  oauthRow: {
    flexDirection: 'row',
    gap: spacing[3],
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: spacing[6],
  },
});
