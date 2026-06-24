import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radius, typography, gradients, shadows } from '../../design';
import { AppButton } from '../core/AppButton';

interface MobileExpertCTAProps {
  onSchedule: () => void;
}

export function MobileExpertCTA({ onSchedule }: MobileExpertCTAProps) {
  return (
    <View style={[styles.wrap, shadows.md]}>
      <LinearGradient colors={[...gradients.peach]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
        <View style={styles.decorDot} />
        <View style={styles.row}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>DY</Text>
          </View>
          <View style={styles.textCol}>
            <Text style={styles.overline}>1:1 session</Text>
            <Text style={styles.title}>Go 1:1 with an expert</Text>
            <Text style={styles.desc}>
              Schedule a personal demo on any MBA plugin for PowerSchool.
            </Text>
          </View>
        </View>
        <AppButton title="Schedule a demo" onPress={onSchedule} fullWidth style={styles.btn} />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: spacing.md,
    marginBottom: spacing.lg,
    borderRadius: radius.xxl,
    overflow: 'hidden',
  },
  card: {
    padding: spacing.lg,
    borderRadius: radius.xxl,
    overflow: 'hidden',
  },
  decorDot: {
    position: 'absolute',
    top: -16,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  row: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  avatarText: { fontSize: 16, fontWeight: '700', color: colors.primary },
  textCol: { flex: 1 },
  overline: { ...typography.overline, color: colors.textSecondary, textTransform: 'uppercase', marginBottom: 4 },
  title: { ...typography.section, color: colors.text, marginBottom: 4 },
  desc: { ...typography.caption, color: colors.text, lineHeight: 18, opacity: 0.85 },
  btn: { backgroundColor: colors.text, borderColor: colors.text },
});
