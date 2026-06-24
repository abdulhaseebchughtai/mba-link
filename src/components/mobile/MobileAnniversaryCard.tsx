import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../design';
import { AppCard } from '../core/AppCard';

export function MobileAnniversaryCard() {
  return (
    <AppCard style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconWrap}>
          <Ionicons name="bulb-outline" size={20} color={colors.primary} />
        </View>
        <View style={styles.textCol}>
          <Text style={styles.title}>Forty for 40</Text>
          <Text style={styles.desc} numberOfLines={3}>
            40 quick tips on getting the most from PowerSchool and MBA Plugins.
          </Text>
        </View>
      </View>
      <TouchableOpacity style={styles.videoRow} activeOpacity={0.8}>
        <View style={styles.playBtn}>
          <Ionicons name="play" size={16} color={colors.primary} />
        </View>
        <Text style={styles.videoLabel} numberOfLines={1}>
          MBA Report Creator — How to Use 'as of'
        </Text>
        <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
      </TouchableOpacity>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: spacing.lg },
  header: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: `${colors.primary}10`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: { flex: 1 },
  title: { ...typography.section, color: colors.text, marginBottom: 4 },
  desc: { ...typography.caption, color: colors.textSecondary, lineHeight: 18 },
  videoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: spacing.sm,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  playBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoLabel: { ...typography.caption, color: colors.text, flex: 1 },
});
