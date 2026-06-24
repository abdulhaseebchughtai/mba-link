import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppCard } from '../core/AppCard';
import { colors, spacing, typography, radius } from '../../design';
import { PluginDisplayInfo } from '../../utils/pluginDisplay';

interface PluginDetailHeroProps {
  displayInfo: PluginDisplayInfo;
  category: string;
  isFree: boolean;
}

export function PluginDetailHero({ displayInfo, category, isFree }: PluginDetailHeroProps) {
  return (
    <AppCard style={styles.hero} elevated>
      {isFree ? (
        <View style={styles.freeBadge}>
          <Text style={styles.freeBadgeText}>FREE</Text>
        </View>
      ) : null}
      <View style={styles.iconWrap}>
        <Ionicons name={displayInfo.iconName} size={32} color={colors.primary} />
      </View>
      <Text style={styles.category}>{category}</Text>
      <Text style={styles.description}>{displayInfo.description}</Text>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  hero: { marginBottom: spacing.md, overflow: 'hidden' },
  freeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.accentPink,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.sm,
    marginBottom: spacing.sm,
  },
  freeBadgeText: { ...typography.label, color: '#fff', fontSize: 11, letterSpacing: 0.5 },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    backgroundColor: `${colors.primary}10`,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  category: {
    ...typography.overline,
    color: colors.primary,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  description: { ...typography.body, color: colors.textSecondary, lineHeight: 22 },
});
