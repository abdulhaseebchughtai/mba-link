import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radius, typography, shadows } from '../../design';

type PluginFilter = 'premium' | 'free';

interface PluginFilterTabsProps {
  active: PluginFilter;
  onChange: (filter: PluginFilter) => void;
}

export function PluginFilterTabs({ active, onChange }: PluginFilterTabsProps) {
  return (
    <View style={[styles.wrap, shadows.sm]}>
      <Tab label="Premium" active={active === 'premium'} onPress={() => onChange('premium')} />
      <Tab
        label="Free"
        active={active === 'free'}
        onPress={() => onChange('free')}
        badge="FREE"
      />
    </View>
  );
}

function Tab({
  label,
  active,
  onPress,
  badge,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  badge?: string;
}) {
  const inner = (
    <>
      <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
      {badge && !active ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      ) : null}
    </>
  );

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.tabOuter}>
      {active ? (
        <LinearGradient colors={[`${colors.primary}18`, `${colors.secondary}12`]} style={styles.tabActive}>
          {inner}
        </LinearGradient>
      ) : (
        <View style={styles.tab}>{inner}</View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderLight,
    padding: 4,
    marginBottom: spacing.lg,
    gap: 4,
  },
  tabOuter: { flex: 1 },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: radius.lg,
    gap: 6,
  },
  tabActive: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: radius.lg,
    gap: 6,
  },
  tabText: { ...typography.label, color: colors.textMuted, fontSize: 14 },
  tabTextActive: { color: colors.primary, fontWeight: '700' },
  badge: {
    backgroundColor: colors.accentPink,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  badgeText: { fontSize: 8, fontWeight: '800', color: '#fff' },
});
