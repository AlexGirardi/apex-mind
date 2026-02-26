import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components/layout';
import { Text, Card, Button, Badge } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { SUBSCRIPTION_TIERS } from '@/lib/constants';
import { useSubscriptionStore } from '@/stores';

export default function SubscriptionScreen() {
  const currentTier = useSubscriptionStore((s) => s.tier);

  return (
    <ScreenContainer>
      <Text variant="h1" style={styles.title}>
        Subscription
      </Text>

      <View style={styles.tiers}>
        {SUBSCRIPTION_TIERS.map((tier) => (
          <Card
            key={tier.id}
            style={[styles.tierCard, currentTier === tier.id ? styles.currentTier : undefined].filter(Boolean) as import('react-native').ViewStyle[]}
          >
            <View style={styles.tierHeader}>
              <Text variant="h3">{tier.name}</Text>
              {currentTier === tier.id && (
                <Badge label="Current" color={colors.semantic.correct} backgroundColor={colors.semantic.correctMuted} />
              )}
            </View>

            {tier.monthlyPrice && (
              <Text variant="mono" color={colors.accent.red}>
                ${tier.monthlyPrice}/mo
              </Text>
            )}

            <View style={styles.features}>
              {tier.features.map((feature) => (
                <Text key={feature} variant="caption" color={colors.text.secondary}>
                  {feature}
                </Text>
              ))}
            </View>

            {currentTier !== tier.id && tier.monthlyPrice && (
              <Button label="Upgrade" onPress={() => {}} fullWidth size="sm" />
            )}
          </Card>
        ))}
      </View>

      <Button label="Restore Purchases" onPress={() => {}} variant="ghost" fullWidth />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { marginBottom: spacing[6] },
  tiers: { gap: spacing[4], marginBottom: spacing[6] },
  tierCard: { gap: spacing[2] },
  currentTier: { borderColor: colors.accent.red, borderWidth: 2 },
  tierHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  features: { gap: spacing[1] },
});
