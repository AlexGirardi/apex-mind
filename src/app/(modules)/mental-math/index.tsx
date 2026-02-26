import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Button, Card } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { MATH_TIERS } from '@/lib/constants';
import type { MathTier } from '@/types';

export default function MentalMathHomeScreen() {
  const [selectedTier, setSelectedTier] = useState<MathTier>('tier1');

  return (
    <ScreenContainer>
      <Text variant="h1" style={styles.title}>
        Mental Math Blitz
      </Text>

      <View style={styles.tiers}>
        {MATH_TIERS.map((tier) => (
          <Card
            key={tier.id}
            variant={selectedTier === tier.id ? 'outlined' : 'default'}
            onPress={() => tier.unlockedByDefault && setSelectedTier(tier.id)}
            style={[
              selectedTier === tier.id ? styles.selected : undefined,
              !tier.unlockedByDefault ? styles.locked : undefined,
            ].filter(Boolean) as import('react-native').ViewStyle[]}
          >
            <View style={styles.tierRow}>
              <View>
                <Text variant="bodyMedium">{tier.name}</Text>
                <Text variant="caption" color={colors.text.secondary}>
                  {tier.description}
                </Text>
              </View>
              {!tier.unlockedByDefault && (
                <Text variant="caption" color={colors.text.tertiary}>
                  Locked
                </Text>
              )}
            </View>
          </Card>
        ))}
      </View>

      <Button
        label="Start Blitz"
        onPress={() => router.push('/(modules)/mental-math/blitz')}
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
  title: { marginBottom: spacing[6] },
  tiers: { gap: spacing[3], marginBottom: spacing[6] },
  tierRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  selected: { borderColor: colors.accent.red },
  locked: { opacity: 0.5 },
});
