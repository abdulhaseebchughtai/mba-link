import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenContainer, AppHeader, AppCard } from '../../components/core';
import { ProfileStackParamList } from '../../navigation/types';
import { colors, spacing, typography } from '../../design';

export function SettingsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  return (
    <ScreenContainer>
      <AppHeader title="Settings" showBack onBack={() => navigation.goBack()} />

      <Text style={styles.groupLabel}>Notifications</Text>
      <AppCard style={styles.groupCard} elevated>
        <View style={styles.row}>
          <View style={styles.rowText}>
            <Text style={styles.label}>Email notifications</Text>
            <Text style={styles.hint}>Demo updates and plugin news</Text>
          </View>
          <Switch value trackColor={{ true: colors.primary, false: colors.border }} />
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <View style={styles.rowText}>
            <Text style={styles.label}>Demo reminders</Text>
            <Text style={styles.hint}>Before scheduled sessions</Text>
          </View>
          <Switch value trackColor={{ true: colors.primary, false: colors.border }} />
        </View>
      </AppCard>

      <Text style={styles.groupLabel}>About</Text>
      <AppCard style={styles.aboutCard} elevated>
        <Text style={styles.version}>MBA Link v1.0.0</Text>
        <Text style={styles.versionHint}>Prototype build · PowerSchool partner app</Text>
      </AppCard>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  groupLabel: {
    ...typography.overline,
    color: colors.textMuted,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
    marginLeft: 4,
  },
  groupCard: { marginBottom: spacing.lg, padding: 0, overflow: 'hidden' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  rowText: { flex: 1, paddingRight: spacing.md },
  label: { ...typography.body, color: colors.text, fontWeight: '500' },
  hint: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: colors.borderLight, marginHorizontal: spacing.md },
  aboutCard: { alignItems: 'center', paddingVertical: spacing.lg },
  version: { ...typography.section, color: colors.text },
  versionHint: { ...typography.caption, color: colors.textSecondary, marginTop: 4, textAlign: 'center' },
});
