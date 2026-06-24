import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography, shadows } from '../../design';

interface QuickAction {
  id: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  onPress: () => void;
}

interface MobileQuickActionsProps {
  actions: QuickAction[];
}

export function MobileQuickActions({ actions }: MobileQuickActionsProps) {
  return (
    <View style={styles.grid}>
      {actions.map((action) => (
        <TouchableOpacity
          key={action.id}
          style={[styles.tile, shadows.card]}
          onPress={action.onPress}
          activeOpacity={0.75}
        >
          <View style={[styles.iconCircle, { backgroundColor: `${action.color}14` }]}>
            <Ionicons name={action.icon} size={22} color={action.color} />
          </View>
          <Text style={styles.label} numberOfLines={2}>
            {action.label}
          </Text>
          <Ionicons name="chevron-forward" size={14} color={colors.textMuted} style={styles.chevron} />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  tile: {
    width: '48%',
    flexGrow: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: spacing.md,
    minHeight: 104,
    position: 'relative',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  label: { ...typography.label, color: colors.text, fontSize: 13, lineHeight: 18, paddingRight: spacing.md },
  chevron: { position: 'absolute', bottom: spacing.md, right: spacing.md },
});
