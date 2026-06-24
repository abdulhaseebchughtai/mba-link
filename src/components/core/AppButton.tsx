import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius, typography } from '../../design';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';

interface AppButtonProps {
  title: string;
  onPress: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

export function AppButton({
  title,
  onPress,
  variant = 'primary',
  loading,
  disabled,
  fullWidth,
  style,
}: AppButtonProps) {
  const isDisabled = disabled || loading;

  const variantStyle = {
    primary: { bg: colors.primary, text: '#fff', border: colors.primary },
    secondary: { bg: colors.secondary, text: '#fff', border: colors.secondary },
    outline: { bg: colors.surface, text: colors.primary, border: colors.primary },
    ghost: { bg: 'transparent', text: colors.primary, border: 'transparent' },
  }[variant];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.85}
      style={[
        styles.base,
        { backgroundColor: variantStyle.bg, borderColor: variantStyle.border, opacity: isDisabled ? 0.5 : 1 },
        fullWidth && styles.fullWidth,
        style,
      ]}
      accessibilityRole="button"
    >
      {loading ? (
        <ActivityIndicator color={variantStyle.text} />
      ) : (
        <Text style={[styles.text, { color: variantStyle.text }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 48,
    paddingHorizontal: 20,
    borderRadius: radius.lg,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: { width: '100%' },
  text: { ...typography.label, fontSize: 15, fontWeight: '600' },
});
