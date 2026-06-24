import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../design';

interface DemoRequiredLabelProps {
  label: string;
}

export function DemoRequiredLabel({ label }: DemoRequiredLabelProps) {
  return (
    <Text style={styles.fieldLabel}>
      {label}
      <Text style={styles.required}> (Required)</Text>
    </Text>
  );
}

const styles = StyleSheet.create({
  fieldLabel: { ...typography.section, color: colors.text, marginBottom: spacing.sm },
  required: { color: colors.accentPink, fontStyle: 'italic', fontWeight: '400', fontSize: 14 },
});
