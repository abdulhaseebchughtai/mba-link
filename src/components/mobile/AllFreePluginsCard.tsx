import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../design';

interface AllFreePluginsCardProps {
  pluginCount: number;
  onPress: () => void;
}

export function AllFreePluginsCard({ pluginCount, onPress }: AllFreePluginsCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.card}>
      <View style={styles.iconWrap}>
        <View style={styles.freeRibbon}>
          <Text style={styles.freeLabel}>FREE</Text>
        </View>
        <View style={styles.iconBox}>
          <Ionicons name="cube" size={26} color={colors.secondary} />
        </View>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>All free plugins</Text>
        <Text style={styles.description}>
          Explore all {pluginCount} free MBA plugins for PowerSchool SIS
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.secondary} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  iconWrap: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center' },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: `${colors.secondary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: `${colors.secondary}30`,
  },
  freeRibbon: {
    position: 'absolute',
    top: -2,
    left: -6,
    zIndex: 2,
    backgroundColor: colors.accentPink,
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 4,
    transform: [{ rotate: '-12deg' }],
  },
  freeLabel: { fontSize: 8, fontWeight: '800', color: '#fff', letterSpacing: 0.3 },
  content: { flex: 1 },
  title: { ...typography.section, color: colors.text, marginBottom: 2 },
  description: { ...typography.caption, color: colors.textSecondary, lineHeight: 18 },
});
