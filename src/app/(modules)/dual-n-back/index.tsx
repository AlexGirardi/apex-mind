import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Button, Card, Chip } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import type { NBackMode } from '@/types';

export default function DualNBackHomeScreen() {
  const [mode, setMode] = useState<NBackMode>('dual');
  const [nLevel] = useState(2);

  return (
    <ScreenContainer>
      <Text variant="h1" style={styles.title}>
        Dual N-Back
      </Text>

      <View style={styles.levelDisplay}>
        <Text variant="caption" color={colors.text.secondary}>
          Current Level
        </Text>
        <Text variant="stat" color={colors.accent.red}>
          N = {nLevel}
        </Text>
      </View>

      <Text variant="bodyMedium" style={styles.sectionTitle}>
        Mode
      </Text>
      <View style={styles.chips}>
        {(['visual', 'auditory', 'dual'] as NBackMode[]).map((m) => (
          <Chip key={m} label={m.charAt(0).toUpperCase() + m.slice(1)} selected={mode === m} onPress={() => setMode(m)} />
        ))}
      </View>

      <Card style={styles.infoCard}>
        <Text variant="body" color={colors.text.secondary}>
          Match the position{mode !== 'visual' ? ' and sound' : ''} from {nLevel} steps ago.
          Each session is 20 trials. Level adjusts based on your accuracy.
        </Text>
      </Card>

      <Button
        label="Start Session"
        onPress={() => router.push('/(modules)/dual-n-back/game')}
        fullWidth
        size="lg"
      />
      <Button
        label="Back to Training"
        onPress={() => router.back()}
        variant="ghost"
        fullWidth
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { marginBottom: spacing[4] },
  levelDisplay: { alignItems: 'center', marginBottom: spacing[6] },
  sectionTitle: { marginBottom: spacing[2] },
  chips: { flexDirection: 'row', gap: spacing[2], marginBottom: spacing[6] },
  infoCard: { marginBottom: spacing[6] },
});
