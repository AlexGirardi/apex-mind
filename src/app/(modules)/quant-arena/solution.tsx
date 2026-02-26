import React from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Button, Card } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function SolutionScreen() {
  return (
    <ScreenContainer>
      <View style={styles.resultBanner}>
        <Text variant="h2" color={colors.semantic.correct}>
          Correct!
        </Text>
        <Text variant="mono" color={colors.semantic.xp}>
          +20 XP
        </Text>
      </View>

      <Card style={styles.card}>
        <Text variant="bodyMedium" style={styles.label}>Your Answer</Text>
        <Text variant="mono">$4.25</Text>
      </Card>

      <Card style={styles.card}>
        <Text variant="bodyMedium" style={styles.label}>Explanation</Text>
        <Text variant="body" color={colors.text.secondary}>
          With a 6-sided die, the expected value of a single roll is 3.5. The optimal
          strategy is to re-roll if the result is 3 or less (since 3.5 - 1 = 2.5 &gt; values 1-3).
          Expected value = (3/6)(3.5 - 1) + (1/6)(4 + 5 + 6) = 4.25.
        </Text>
      </Card>

      <View style={styles.actions}>
        <Button
          label="Next Problem"
          onPress={() => router.push('/(modules)/quant-arena/problem')}
          fullWidth
        />
        <Button
          label="End Session"
          onPress={() => router.push('/(modules)/quant-arena/summary')}
          variant="ghost"
          fullWidth
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  resultBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[6],
  },
  card: { marginBottom: spacing[4] },
  label: { marginBottom: spacing[2] },
  actions: { gap: spacing[2], marginTop: spacing[4] },
});
