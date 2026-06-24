import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { colors, radius, typography, gradients } from '../../design';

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
    primary: { bg: colors.primary, text: '#fff', border: colors.primary, gradient: gradients.primary },
    secondary: { bg: colors.secondary, text: '#fff', border: colors.secondary, gradient: ['#2E86DE', '#5B9BD5'] as const },
    outline: { bg: colors.surface, text: colors.primary, border: colors.primary, gradient: null },
    ghost: { bg: 'transparent', text: colors.primary, border: 'transparent', gradient: null },
  }[variant];

  const handlePress = () => {
    if (!isDisabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onPress();
  };

  const content = loading ? (
    <ActivityIndicator color={variantStyle.text} />
  ) : (
    <Text style={[styles.text, { color: variantStyle.text }]}>{title}</Text>
  );

  const baseStyle = [
    styles.base,
    fullWidth && styles.fullWidth,
    { opacity: isDisabled ? 0.5 : 1 },
    style,
  ];

  if (variantStyle.gradient) {
    return (
      <TouchableOpacity
        onPress={handlePress}
        disabled={isDisabled}
        activeOpacity={0.88}
        style={[baseStyle, { overflow: 'hidden', borderWidth: 0 }]}
        accessibilityRole="button"
      >
        <LinearGradient
          colors={[...variantStyle.gradient]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientFill}
        >
          {content}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={isDisabled}
      activeOpacity={0.85}
      style={[
        baseStyle,
        { backgroundColor: variantStyle.bg, borderColor: variantStyle.border },
        variant !== 'ghost' && styles.bordered,
      ]}
      accessibilityRole="button"
    >
      {content}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 48,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bordered: { borderWidth: 1.5 },
  fullWidth: { width: '100%' },
  gradientFill: {
    flex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  text: { ...typography.label, fontSize: 15, fontWeight: '600' },
});
