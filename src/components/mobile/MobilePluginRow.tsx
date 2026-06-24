import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Plugin } from '../../types';
import { colors, spacing, radius, typography } from '../../design';
import { PLUGIN_ICONS, WEBSITE_PLUGIN_COPY } from '../../constants/websiteContent';

interface MobilePluginRowProps {
  plugin: Plugin;
  onPress: () => void;
  isLast?: boolean;
}

export function MobilePluginRow({ plugin, onPress, isLast }: MobilePluginRowProps) {
  const iconName = PLUGIN_ICONS[plugin.id] ?? 'extension-puzzle-outline';
  const description = WEBSITE_PLUGIN_COPY[plugin.id] ?? plugin.shortDescription;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[styles.row, !isLast && styles.rowBorder]}
    >
      <View style={styles.iconWrap}>
        <Ionicons name={iconName} size={22} color={colors.primary} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {plugin.name}
        </Text>
        <Text style={styles.desc} numberOfLines={2}>
          {description}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    minHeight: 72,
    gap: spacing.md,
  },
  rowBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: `${colors.primary}10`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flex: 1 },
  title: { ...typography.section, color: colors.text, marginBottom: 2 },
  desc: { ...typography.caption, color: colors.textSecondary, lineHeight: 18 },
});
