import React from 'react';
import { Text, StyleSheet, Switch, View } from 'react-native';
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

      <AppCard style={styles.row}>
        <Text style={styles.label}>Email Notifications</Text>
        <Switch value trackColor={{ true: colors.primary }} />
      </AppCard>

      <AppCard style={styles.row}>
        <Text style={styles.label}>Demo Reminders</Text>
        <Switch value trackColor={{ true: colors.primary }} />
      </AppCard>

      <Text style={styles.version}>MBA Link v1.0.0 · Prototype</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.md },
  label: { ...typography.body, color: colors.text, fontWeight: '500' },
  version: { ...typography.caption, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.xl },
});
