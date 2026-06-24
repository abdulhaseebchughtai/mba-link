import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Plugin } from '../../types';
import { colors, spacing, typography, radius } from '../../design';
import { PLUGIN_ICONS, WEBSITE_PLUGIN_COPY } from '../../constants/websiteContent';
import { AppCard } from './AppCard';
import { AppButton } from './AppButton';

interface PluginCardProps {
  plugin: Plugin;
  onPress: () => void;
  onDemo?: () => void;
  compact?: boolean;
}

export function PluginCard({ plugin, onPress, onDemo, compact }: PluginCardProps) {
  const iconName = PLUGIN_ICONS[plugin.id] ?? 'extension-puzzle-outline';
  const description = WEBSITE_PLUGIN_COPY[plugin.id] ?? plugin.shortDescription;

  if (compact) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
        <AppCard style={styles.compactCard}>
          <View style={styles.compactRow}>
            <View style={styles.compactIcon}>
              <Ionicons name={iconName} size={20} color={colors.primary} />
            </View>
            <Text style={styles.compactName} numberOfLines={1}>
              {plugin.name}
            </Text>
          </View>
          <Text style={styles.compactDesc} numberOfLines={2}>
            {description}
          </Text>
        </AppCard>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.featuredWrap}>
      <AppCard style={styles.featuredCard}>
        <View style={styles.featuredIcon}>
          <Ionicons name={iconName} size={28} color={colors.primary} />
        </View>
        <Text style={styles.featuredName} numberOfLines={1}>
          {plugin.name}
        </Text>
        <Text style={styles.featuredDesc} numberOfLines={3}>
          {description}
        </Text>
        {onDemo ? (
          <AppButton title="Demo" variant="outline" onPress={onDemo} style={styles.featuredBtn} />
        ) : null}
      </AppCard>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  compactCard: { marginBottom: spacing.md },
  compactRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm, gap: spacing.sm },
  compactIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    backgroundColor: `${colors.primary}10`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactName: { ...typography.section, color: colors.text, flex: 1 },
  compactDesc: { ...typography.caption, color: colors.textSecondary, lineHeight: 18 },
  featuredWrap: { width: 220, marginRight: spacing.md },
  featuredCard: { minHeight: 180 },
  featuredIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: `${colors.primary}10`,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  featuredName: { ...typography.section, color: colors.text, marginBottom: spacing.xs },
  featuredDesc: { ...typography.caption, color: colors.textSecondary, marginBottom: spacing.md, lineHeight: 18, flex: 1 },
  featuredBtn: { height: 40 },
});
