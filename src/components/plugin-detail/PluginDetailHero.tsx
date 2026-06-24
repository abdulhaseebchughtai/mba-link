import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AppCard } from '../core/AppCard';
import { colors, spacing, typography, radius, shadows } from '../../design';
import { PluginDisplayInfo } from '../../utils/pluginDisplay';

interface PluginDetailHeroProps {
  displayInfo: PluginDisplayInfo;
  category: string;
  isFree: boolean;
}

export function PluginDetailHero({ displayInfo, category, isFree }: PluginDetailHeroProps) {
  return (
    <View style={[styles.wrap, shadows.md]}>
      <LinearGradient
        colors={[`${colors.primary}08`, colors.surface]}
        style={styles.hero}
      >
        {isFree ? (
          <LinearGradient colors={[colors.accentPink, `${colors.accentPink}CC`]} style={styles.freeBadge}>
            <Text style={styles.freeBadgeText}>FREE</Text>
          </LinearGradient>
        ) : null}
        <LinearGradient colors={[`${colors.primary}18`, `${colors.secondary}10`]} style={styles.iconWrap}>
          <Ionicons name={displayInfo.iconName} size={36} color={colors.primary} />
        </LinearGradient>
        <Text style={styles.category}>{category}</Text>
        <Text style={styles.description}>{displayInfo.description}</Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.md, borderRadius: radius.xxl, overflow: 'hidden' },
  hero: {
    padding: spacing.lg,
    borderRadius: radius.xxl,
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
  },
  freeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.sm,
    marginBottom: spacing.sm,
  },
  freeBadgeText: { ...typography.label, color: '#fff', fontSize: 11, letterSpacing: 0.5 },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  category: {
    ...typography.overline,
    color: colors.secondary,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  description: { ...typography.body, color: colors.textSecondary, lineHeight: 24 },
});
