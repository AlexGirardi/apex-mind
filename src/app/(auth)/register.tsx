import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Link, router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Button, Input } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { useAuthStore } from '@/stores';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const setUser = useAuthStore((s) => s.setUser);

  const handleRegister = () => {
    // TODO: Replace with Clerk registration
    setUser({
      id: 'demo-user',
      email,
      displayName: name,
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
      </View>

      <View style={styles.form}>
        <Text variant="h2">Create your account</Text>

        <Input
          label="Display Name"
          placeholder="Your name"
          value={name}
          onChangeText={setName}
        />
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
          placeholder="Choose a password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Button label="Create Account" onPress={handleRegister} fullWidth />
      </View>

      <View style={styles.footer}>
        <Text variant="caption" color={colors.text.tertiary}>
          Already have an account?{' '}
        </Text>
        <Link href="/(auth)/login">
          <Text variant="caption" color={colors.accent.red}>
            Sign In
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
  form: {
    gap: spacing[4],
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: spacing[6],
  },
});
