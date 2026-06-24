import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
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
      activeOpacity={0.75}
      style={[styles.row, !isLast && styles.rowBorder]}
    >
      <LinearGradient colors={[`${colors.primary}16`, `${colors.secondary}10`]} style={styles.iconWrap}>
        <Ionicons name={iconName} size={22} color={colors.primary} />
      </LinearGradient>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {plugin.name}
        </Text>
        <Text style={styles.desc} numberOfLines={2}>
          {description}
        </Text>
        <Text style={styles.category}>{plugin.category}</Text>
      </View>
      <View style={styles.chevronCircle}>
        <Ionicons name="chevron-forward" size={16} color={colors.secondary} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    minHeight: 80,
    gap: spacing.md,
  },
  rowBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.borderLight },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: { flex: 1 },
  title: { ...typography.section, color: colors.text, marginBottom: 2 },
  desc: { ...typography.caption, color: colors.textSecondary, lineHeight: 18 },
  category: { ...typography.overline, color: colors.secondary, marginTop: 4, fontSize: 10 },
  chevronCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: `${colors.secondary}10`,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
