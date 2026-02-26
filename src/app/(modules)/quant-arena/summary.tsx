import React from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Button, Card, ProgressBar } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function SessionSummaryScreen() {
  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text variant="h1">Session Complete</Text>
      </View>

      <View style={styles.bigStat}>
        <Text variant="stat" color={colors.semantic.correct}>
          85%
        </Text>
        <Text variant="body" color={colors.text.secondary}>
          Accuracy
        </Text>
      </View>

      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>Time</Text>
          <Text variant="mono">12:34</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>Correct</Text>
          <Text variant="mono">17/20</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>XP Earned</Text>
          <Text variant="mono" color={colors.semantic.xp}>+340</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>ELO</Text>
          <Text variant="mono" color={colors.semantic.correct}>+24</Text>
        </Card>
      </View>

      <Card style={styles.xpSection}>
        <Text variant="bodyMedium">XP Progress</Text>
        <ProgressBar progress={0.65} style={styles.bar} />
        <Text variant="caption" color={colors.text.tertiary}>
          350 XP to Level 3
        </Text>
      </Card>

      <View style={styles.actions}>
        <Button
          label="Back to Quant Arena"
          onPress={() => router.replace('/(modules)/quant-arena')}
          fullWidth
        />
        <Button
          label="Home"
          onPress={() => router.replace('/(tabs)')}
          variant="ghost"
          fullWidth
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', marginBottom: spacing[6] },
  bigStat: { alignItems: 'center', marginBottom: spacing[6] },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[3],
    marginBottom: spacing[6],
  },
  statCard: { width: '47%', alignItems: 'center' },
  xpSection: { marginBottom: spacing[6] },
  bar: { marginVertical: spacing[2] },
  actions: { gap: spacing[2] },
});
