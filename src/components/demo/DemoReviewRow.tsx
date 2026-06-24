import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../design';

interface DemoReviewRowProps {
  label: string;
  value?: string;
  multiline?: boolean;
}

export function DemoReviewRow({ label, value, multiline }: DemoReviewRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, multiline && styles.multilineValue]} numberOfLines={multiline ? 4 : 1}>
        {value ?? '—'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  label: { ...typography.overline, color: colors.textMuted, textTransform: 'uppercase', marginBottom: 4 },
  value: { ...typography.bodySm, color: colors.text, fontWeight: '500' },
  multilineValue: { lineHeight: 20 },
});
