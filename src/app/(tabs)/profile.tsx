import React from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Card, Button, ProgressBar } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { useProgressStore, useAuthStore } from '@/stores';
import { getLevelForXP } from '@/lib/levels';
import { formatXP } from '@/lib/formatters';

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const { xp, streak } = useProgressStore();
  const levelInfo = getLevelForXP(xp);

  return (
    <ScreenContainer>
      {/* Avatar & Name */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text variant="h2" color={colors.accent.red}>
            {(user?.displayName ?? 'U')[0].toUpperCase()}
          </Text>
        </View>
        <Text variant="h2">{user?.displayName ?? 'User'}</Text>
        <Text variant="body" color={colors.text.secondary}>
          Level {levelInfo.level} - {levelInfo.title}
        </Text>
      </View>

      {/* Level Progress */}
      <Card style={styles.section}>
        <View style={styles.levelRow}>
          <Text variant="bodyMedium">Level {levelInfo.level}</Text>
          <Text variant="mono" color={colors.text.secondary}>
            {formatXP(xp)}
          </Text>
        </View>
        <ProgressBar progress={levelInfo.progress} style={styles.bar} />
        <Text variant="caption" color={colors.text.tertiary}>
          {formatXP(levelInfo.xpForNextLevel - xp)} to next level
        </Text>
      </Card>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>Sessions</Text>
          <Text variant="monoLarge">0</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>Accuracy</Text>
          <Text variant="monoLarge">--%</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>Streak</Text>
          <Text variant="monoLarge">{streak.current}</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>Time</Text>
          <Text variant="monoLarge">0h</Text>
        </Card>
      </View>

      {/* Settings Links */}
      <View style={styles.settings}>
        <Card onPress={() => router.push('/(settings)/analytics' as any)}>
          <Text variant="bodyMedium">Analytics Dashboard</Text>
        </Card>
        <Card onPress={() => router.push('/(settings)/achievements' as any)}>
          <Text variant="bodyMedium">Achievements</Text>
        </Card>
        <Card onPress={() => router.push('/(settings)' as any)}>
          <Text variant="bodyMedium">Settings</Text>
        </Card>
        <Button
          label="Sign Out"
          variant="danger"
          onPress={() => {
            useAuthStore.getState().logout();
            router.replace('/');
          }}
          fullWidth
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    paddingBottom: spacing[6],
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.bg.tertiary,
    borderWidth: 3,
    borderColor: colors.accent.red,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing[3],
  },
  section: { marginBottom: spacing[4] },
  levelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing[2],
  },
  bar: { marginBottom: spacing[1] },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[3],
    marginBottom: spacing[6],
  },
  statCard: {
    width: '47%',
    alignItems: 'center',
  },
  settings: {
    gap: spacing[3],
  },
});
