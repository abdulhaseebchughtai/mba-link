import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../design';
import { AppCard } from '../core/AppCard';

export function MobileAnniversaryCard() {
  return (
    <AppCard style={styles.card} elevated padding="md">
      <View style={styles.header}>
        <LinearGradient colors={[`${colors.accentYellow}40`, `${colors.accentPeach}60`]} style={styles.iconWrap}>
          <Ionicons name="bulb" size={22} color={colors.primary} />
        </LinearGradient>
        <View style={styles.textCol}>
          <Text style={styles.overline}>40 quick tips</Text>
          <Text style={styles.title}>Forty for 40</Text>
          <Text style={styles.desc} numberOfLines={2}>
            Getting the most from PowerSchool and MBA Plugins.
          </Text>
        </View>
      </View>
      <TouchableOpacity style={styles.videoRow} activeOpacity={0.8}>
        <LinearGradient colors={[`${colors.primary}12`, `${colors.secondary}08`]} style={styles.playBtn}>
          <Ionicons name="play" size={16} color={colors.primary} />
        </LinearGradient>
        <Text style={styles.videoLabel} numberOfLines={1}>
          MBA Report Creator — How to Use 'as of'
        </Text>
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </TouchableOpacity>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: spacing.lg },
  header: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: { flex: 1 },
  overline: { ...typography.overline, color: colors.secondary, textTransform: 'uppercase', marginBottom: 2 },
  title: { ...typography.section, color: colors.text, marginBottom: 4 },
  desc: { ...typography.caption, color: colors.textSecondary, lineHeight: 18 },
  videoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.lg,
    padding: spacing.sm,
    gap: spacing.sm,
  },
  playBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoLabel: { ...typography.caption, color: colors.text, flex: 1, fontWeight: '500' },
});
