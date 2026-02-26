import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';
import { spacing, radii } from '@/theme/spacing';

interface NBackGridProps {
  activePosition: number | null; // 0-8
  highlightColor?: string;
}

export function NBackGrid({
  activePosition,
  highlightColor = colors.semantic.info,
}: NBackGridProps) {
  return (
    <View style={styles.grid}>
      {Array.from({ length: 9 }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.cell,
            activePosition === i && { backgroundColor: highlightColor },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    width: 240,
    height: 240,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[2],
    alignSelf: 'center',
  },
  cell: {
    width: 72,
    height: 72,
    backgroundColor: colors.bg.tertiary,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
});
