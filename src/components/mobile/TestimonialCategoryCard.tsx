import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Testimonial, TestimonialCategory } from '../../types';
import { colors, spacing, radius, typography, shadows } from '../../design';
import { AppCard } from '../core/AppCard';

interface TestimonialCategoryCardProps {
  category: TestimonialCategory;
  label: string;
  buttonLabel: string;
  icon: keyof typeof Ionicons.glyphMap;
  featured: Testimonial;
  onPress: () => void;
}

export function TestimonialCategoryCard({
  label,
  buttonLabel,
  icon,
  featured,
  onPress,
}: TestimonialCategoryCardProps) {
  const isSupport = featured.category === 'support';

  return (
    <AppCard style={[styles.card, shadows.md]} elevated>
      <View style={styles.avatarWrap}>
        {isSupport ? (
          <LinearGradient colors={[`${colors.secondary}20`, `${colors.primary}12`]} style={styles.iconCircle}>
            <Ionicons name="thumbs-up" size={28} color={colors.secondary} />
          </LinearGradient>
        ) : (
          <LinearGradient colors={[`${colors.primary}16`, `${colors.secondary}10`]} style={styles.avatar}>
            <Text style={styles.initials}>{featured.initials}</Text>
          </LinearGradient>
        )}
      </View>

      <Text style={styles.category}>{label}</Text>
      <Text style={styles.excerpt} numberOfLines={4}>
        "{featured.quote}"
      </Text>
      <Text style={styles.author}>{featured.author}</Text>

      <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
        <LinearGradient colors={[colors.buttonBlue, colors.secondary]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.cta}>
          <Text style={styles.ctaText}>{buttonLabel.toUpperCase()}</Text>
          <View style={styles.ctaIcon}>
            <Ionicons name="arrow-forward" size={14} color="#fff" />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 268,
    marginRight: spacing.md,
    alignItems: 'center',
    paddingTop: spacing.lg,
  },
  avatarWrap: { marginBottom: spacing.md },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.borderLight,
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: `${colors.secondary}30`,
  },
  initials: { fontSize: 22, fontWeight: '700', color: colors.primary },
  category: { ...typography.overline, color: colors.textMuted, textTransform: 'uppercase', marginBottom: spacing.sm },
  excerpt: {
    ...typography.bodySm,
    color: colors.text,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: spacing.sm,
    fontStyle: 'italic',
  },
  author: { ...typography.label, color: colors.text, marginBottom: spacing.md },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    gap: spacing.sm,
  },
  ctaText: { ...typography.overline, color: '#fff', fontSize: 9 },
  ctaIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
