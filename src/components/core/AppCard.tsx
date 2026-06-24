import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { colors, radius, spacing, shadows } from '../../design';

interface AppCardProps extends ViewProps {
  children: React.ReactNode;
  padding?: keyof typeof paddingMap;
  elevated?: boolean;
}

const paddingMap = {
  none: 0,
  sm: spacing.sm,
  md: spacing.md,
  lg: spacing.lg,
} as const;

export function AppCard({ children, padding = 'md', elevated, style, ...props }: AppCardProps) {
  return (
    <View
      style={[
        styles.card,
        elevated ? shadows.md : shadows.sm,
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
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
