import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius, typography } from '../../design';

type PluginFilter = 'premium' | 'free';

interface PluginFilterTabsProps {
  active: PluginFilter;
  onChange: (filter: PluginFilter) => void;
}

export function PluginFilterTabs({ active, onChange }: PluginFilterTabsProps) {
  return (
    <View style={styles.wrap}>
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
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.tab, active && styles.tabActive]}
    >
      <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
      {badge && !active ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 4,
    marginBottom: spacing.lg,
    gap: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: radius.md,
    gap: 6,
  },
  tabActive: { backgroundColor: `${colors.primary}12` },
  tabText: { ...typography.label, color: colors.textSecondary, fontSize: 14 },
  tabTextActive: { color: colors.primary, fontWeight: '700' },
  badge: {
    backgroundColor: colors.accentPink,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  badgeText: { fontSize: 8, fontWeight: '800', color: '#fff' },
});
