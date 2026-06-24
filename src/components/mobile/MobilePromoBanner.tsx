import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography, gradients, shadows } from '../../design';

interface MobilePromoBannerProps {
  onPress?: () => void;
}

/** Compact BASSIST promo — mobile strip, not full web hero */
export function MobilePromoBanner({ onPress }: MobilePromoBannerProps) {
  const content = (
    <View style={[styles.wrap, shadows.md]}>
      <LinearGradient colors={[...gradients.dark]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
        <View style={styles.glowOrb} />
        <View style={styles.inner}>
          <View style={styles.iconBox}>
            <Ionicons name="sparkles" size={22} color={colors.secondary} />
          </View>
          <View style={styles.textCol}>
            <Text style={styles.eyebrow}>Introducing MBAssist</Text>
            <Text style={styles.desc} numberOfLines={2}>
              Your always-on AI assistant trained on your district's policies and handbooks.
            </Text>
          </View>
          <View style={styles.arrowCircle}>
            <Ionicons name="chevron-forward" size={18} color="#fff" />
          </View>
        </View>
      </LinearGradient>
    </View>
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
  wrap: { marginBottom: spacing.lg, borderRadius: radius.xl, overflow: 'hidden' },
  card: { borderRadius: radius.xl, overflow: 'hidden' },
  glowOrb: {
    position: 'absolute',
    top: -20,
    right: 40,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(46,134,222,0.25)',
  },
  inner: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, gap: spacing.md },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: { flex: 1 },
  eyebrow: { ...typography.overline, color: colors.secondary, textTransform: 'uppercase', marginBottom: 4 },
  desc: { ...typography.caption, color: '#CBD5E1', lineHeight: 18 },
  arrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
