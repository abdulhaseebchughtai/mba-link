import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { colors, spacing, radius, typography, shadows } from '../../design';

interface DemoTextAreaProps extends TextInputProps {
  label: string;
  required?: boolean;
  hint?: string;
}

export function DemoTextArea({ label, required, hint, style, onFocus, onBlur, ...props }: DemoTextAreaProps) {
  const [focused, setFocused] = useState(false);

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
        placeholderTextColor={colors.textMuted}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        style={[styles.input, focused && styles.inputFocused, style]}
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
    minHeight: 128,
    borderWidth: 1.5,
    borderColor: colors.borderLight,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
    ...shadows.sm,
  },
  inputFocused: { borderColor: colors.secondary },
});
