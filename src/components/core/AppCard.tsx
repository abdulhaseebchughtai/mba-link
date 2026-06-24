import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { colors, radius, spacing, shadows } from '../../design';

interface AppCardProps extends ViewProps {
  children: React.ReactNode;
  padding?: keyof typeof paddingMap;
  elevated?: boolean;
  /** Softer border, no shadow — nested content */
  flat?: boolean;
}

const paddingMap = {
  none: 0,
  sm: spacing.sm,
  md: spacing.md,
  lg: spacing.lg,
} as const;

export function AppCard({ children, padding = 'md', elevated, flat, style, ...props }: AppCardProps) {
  return (
    <View
      style={[
        styles.card,
        flat && styles.flat,
        elevated ? shadows.md : flat ? null : shadows.card,
        { padding: paddingMap[padding] },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  flat: {
    borderColor: colors.border,
    shadowOpacity: 0,
    elevation: 0,
  },
});
