import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, radius, typography, shadows } from '../../design';

interface ChoiceChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  horizontal?: boolean;
}

export function ChoiceChip({ label, selected, onPress, horizontal }: ChoiceChipProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.chip,
        horizontal && styles.chipHorizontal,
        selected && styles.chipSelected,
        selected && shadows.sm,
      ]}
    >
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 12,
    paddingHorizontal: spacing.md,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.borderLight,
    backgroundColor: colors.surface,
    marginBottom: spacing.sm,
  },
  chipHorizontal: {
    marginBottom: 0,
    marginRight: spacing.sm,
  },
  chipSelected: {
    borderColor: colors.secondary,
    backgroundColor: `${colors.secondary}10`,
  },
  label: { ...typography.bodySm, color: colors.text },
  labelSelected: { color: colors.primary, fontWeight: '600' },
});
