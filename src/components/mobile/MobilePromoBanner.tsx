import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography } from '../../design';
import { AppCard } from '../core/AppCard';

interface MobilePromoBannerProps {
  onPress?: () => void;
}

/** Compact BASSIST promo — mobile strip, not full web hero */
export function MobilePromoBanner({ onPress }: MobilePromoBannerProps) {
  const content = (
    <AppCard padding="none" style={styles.card}>
      <View style={styles.inner}>
        <View style={styles.iconBox}>
          <Ionicons name="cube" size={22} color={colors.secondary} />
        </View>
        <View style={styles.textCol}>
          <Text style={styles.eyebrow}>Introducing MBAssist</Text>
          <Text style={styles.desc} numberOfLines={2}>
            Your always-on AI assistant trained on your district's policies and handbooks.
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
      </View>
    </AppCard>
  );

  if (!onPress) {
    return content;
  }

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      {content}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.bassistDark, borderColor: colors.bassistDark, marginBottom: spacing.lg },
  inner: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, gap: spacing.md },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: { flex: 1 },
  eyebrow: { ...typography.label, color: colors.secondary, marginBottom: 4 },
  desc: { ...typography.caption, color: '#CBD5E1', lineHeight: 18 },
});
