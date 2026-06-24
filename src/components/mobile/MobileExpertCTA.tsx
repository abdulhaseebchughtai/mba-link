import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius, typography } from '../../design';
import { AppButton } from '../core/AppButton';
import { AppCard } from '../core/AppCard';

interface MobileExpertCTAProps {
  onSchedule: () => void;
}

export function MobileExpertCTA({ onSchedule }: MobileExpertCTAProps) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.row}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>DY</Text>
        </View>
        <View style={styles.textCol}>
          <Text style={styles.title}>Go 1:1 with an expert</Text>
          <Text style={styles.desc}>
            Schedule a personal demo on any MBA plugin for PowerSchool.
          </Text>
        </View>
      </View>
      <AppButton title="Schedule a demo" onPress={onSchedule} fullWidth style={styles.btn} />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.accentPeach,
    borderColor: `${colors.accentPeach}`,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  row: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 16, fontWeight: '700', color: colors.primary },
  textCol: { flex: 1 },
  title: { ...typography.section, color: colors.text, marginBottom: 4 },
  desc: { ...typography.caption, color: colors.text, lineHeight: 18 },
  btn: { backgroundColor: colors.text, borderColor: colors.text },
});
