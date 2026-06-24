import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppCard } from '../core/AppCard';
import { colors, spacing, typography } from '../../design';

interface PluginFeatureListProps {
  features: string[];
}

export function PluginFeatureList({ features }: PluginFeatureListProps) {
  return (
    <AppCard style={styles.block} elevated>
      <Text style={styles.sectionLabel}>Features</Text>
      {features.map((feature) => (
        <View key={feature} style={styles.bulletRow}>
          <Ionicons name="checkmark-circle" size={18} color={colors.primary} style={styles.checkIcon} />
          <Text style={styles.bulletText}>{feature}</Text>
        </View>
      ))}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  block: { marginBottom: spacing.lg },
  sectionLabel: {
    ...typography.label,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.sm },
  checkIcon: { marginRight: spacing.sm, marginTop: 2 },
  bulletText: { ...typography.bodySm, color: colors.text, flex: 1, lineHeight: 20 },
});
