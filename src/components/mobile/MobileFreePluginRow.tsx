import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Plugin } from '../../types';
import { colors, spacing, radius, typography } from '../../design';
import {
  FREE_PLUGIN_COPY,
  FREE_PLUGIN_DISPLAY_NAMES,
  FREE_PLUGIN_ICONS,
} from '../../constants/freePluginsContent';

interface MobileFreePluginRowProps {
  plugin: Plugin;
  onPress: () => void;
  isLast?: boolean;
}

export function MobileFreePluginRow({ plugin, onPress, isLast }: MobileFreePluginRowProps) {
  const iconName = FREE_PLUGIN_ICONS[plugin.id] ?? 'cube-outline';
  const description = FREE_PLUGIN_COPY[plugin.id] ?? plugin.shortDescription;
  const displayName = FREE_PLUGIN_DISPLAY_NAMES[plugin.id] ?? plugin.name;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      style={[styles.row, !isLast && styles.rowBorder]}
    >
      <View style={styles.iconWrap}>
        <View style={styles.freeRibbon}>
          <Text style={styles.freeLabel}>FREE</Text>
        </View>
        <LinearGradient colors={[colors.buttonBlue, colors.secondary]} style={styles.iconBox}>
          <Ionicons name={iconName} size={22} color="#fff" />
        </LinearGradient>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{displayName}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {description}
        </Text>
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
  iconWrap: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center' },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  freeRibbon: {
    position: 'absolute',
    top: -2,
    left: -6,
    zIndex: 2,
    backgroundColor: colors.accentPink,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
    transform: [{ rotate: '-12deg' }],
  },
  freeLabel: { fontSize: 8, fontWeight: '800', color: '#fff', letterSpacing: 0.3 },
  content: { flex: 1 },
  title: { ...typography.section, color: colors.text, marginBottom: 2 },
  description: { ...typography.caption, color: colors.textSecondary, lineHeight: 18 },
  chevronCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: `${colors.secondary}10`,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
