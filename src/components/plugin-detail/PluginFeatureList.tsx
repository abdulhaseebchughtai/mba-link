import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppCard } from '../core/AppCard';
import { colors, spacing, typography, radius } from '../../design';

interface PluginFeatureListProps {
  features: string[];
}

export function PluginFeatureList({ features }: PluginFeatureListProps) {
  return (
    <AppCard style={styles.block} elevated>
      <View style={styles.header}>
        <View style={styles.accentBar} />
        <Text style={styles.sectionLabel}>Features</Text>
      </View>
      {features.map((feature, index) => (
        <View key={feature} style={[styles.bulletRow, index < features.length - 1 && styles.bulletBorder]}>
          <View style={styles.checkCircle}>
            <Ionicons name="checkmark" size={14} color={colors.primary} />
          </View>
          <Text style={styles.bulletText}>{feature}</Text>
        </View>
      ))}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  block: { marginBottom: spacing.lg },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md },
  accentBar: {
    width: 4,
    height: 20,
    borderRadius: 2,
    backgroundColor: colors.secondary,
  },
  sectionLabel: {
    ...typography.h3,
    color: colors.text,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.sm,
  },
  bulletBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: `${colors.primary}12`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    marginTop: 1,
  },
  bulletText: { ...typography.bodySm, color: colors.text, flex: 1, lineHeight: 22 },
});
