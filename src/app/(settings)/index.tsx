import React from 'react';
import { View, StyleSheet, Switch } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Card, Button } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { useSettingsStore } from '@/stores';

export default function SettingsScreen() {
  const {
    soundEnabled,
    hapticsEnabled,
    notificationsEnabled,
    toggleSound,
    toggleHaptics,
    toggleNotifications,
  } = useSettingsStore();

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text variant="h1">Settings</Text>
        <Button label="Done" onPress={() => router.back()} variant="ghost" size="sm" />
      </View>

      <Text variant="bodyMedium" color={colors.text.secondary} style={styles.sectionTitle}>
        Training
      </Text>
      <Card style={styles.section}>
        <SettingRow label="Sound Effects" value={soundEnabled} onToggle={toggleSound} />
        <SettingRow label="Haptic Feedback" value={hapticsEnabled} onToggle={toggleHaptics} />
      </Card>

      <Text variant="bodyMedium" color={colors.text.secondary} style={styles.sectionTitle}>
        Notifications
      </Text>
      <Card style={styles.section}>
        <SettingRow label="Daily Reminder" value={notificationsEnabled} onToggle={toggleNotifications} />
      </Card>

      <Text variant="bodyMedium" color={colors.text.secondary} style={styles.sectionTitle}>
        About
      </Text>
      <Card>
        <Text variant="body" color={colors.text.secondary}>
          Apex Mind v1.0.0
        </Text>
      </Card>
    </ScreenContainer>
  );
}

function SettingRow({
  label,
  value,
  onToggle,
}: {
  label: string;
  value: boolean;
  onToggle: () => void;
}) {
  return (
    <View style={settingStyles.row}>
      <Text variant="body">{label}</Text>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: colors.bg.tertiary, true: colors.accent.redMuted }}
        thumbColor={value ? colors.accent.red : colors.text.tertiary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[6],
  },
  sectionTitle: { marginBottom: spacing[2], marginTop: spacing[4] },
  section: { gap: spacing[1] },
});

const settingStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing[2],
  },
});
