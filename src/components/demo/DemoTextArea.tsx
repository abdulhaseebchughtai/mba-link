import React from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { colors, spacing, radius, typography } from '../../design';

interface DemoTextAreaProps extends TextInputProps {
  label: string;
  required?: boolean;
  hint?: string;
}

export function DemoTextArea({ label, required, hint, style, ...props }: DemoTextAreaProps) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>
        {label}
        {required ? <Text style={styles.required}> *</Text> : null}
      </Text>
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
      <TextInput
        multiline
        textAlignVertical="top"
        placeholderTextColor={colors.textSecondary}
        style={[styles.input, style]}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.md },
  label: { ...typography.section, color: colors.text, marginBottom: spacing.xs },
  required: { color: colors.accentPink, fontStyle: 'italic', fontWeight: '400', fontSize: 14 },
  hint: { ...typography.caption, color: colors.textSecondary, lineHeight: 18, marginBottom: spacing.sm },
  input: {
    minHeight: 120,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
});
