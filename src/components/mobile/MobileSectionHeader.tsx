import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography, gradients, shadows } from '../../design';

interface MobileSectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function MobileSectionHeader({ title, subtitle, actionLabel, onAction }: MobileSectionHeaderProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.accentBar} />
      <View style={styles.content}>
        <View style={styles.textCol}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        {actionLabel && onAction ? (
          <TouchableOpacity onPress={onAction} hitSlop={8} style={styles.actionBtn}>
            <Text style={styles.action}>{actionLabel}</Text>
            <Ionicons name="arrow-forward" size={14} color={colors.secondary} />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  accentBar: {
    width: 4,
    borderRadius: 2,
    backgroundColor: colors.secondary,
    minHeight: 36,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  textCol: { flex: 1 },
  title: { ...typography.h3, color: colors.text },
  subtitle: { ...typography.caption, color: colors.textSecondary, marginTop: 4, lineHeight: 18 },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    backgroundColor: `${colors.secondary}10`,
    borderRadius: radius.full,
  },
  action: { ...typography.label, color: colors.secondary },
});
