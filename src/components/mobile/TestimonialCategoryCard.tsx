import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Testimonial, TestimonialCategory } from '../../types';
import { colors, spacing, radius, typography } from '../../design';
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
    <AppCard style={styles.card}>
      <View style={styles.avatarWrap}>
        {isSupport ? (
          <View style={styles.iconCircle}>
            <Ionicons name="thumbs-up" size={28} color={colors.secondary} />
          </View>
        ) : (
          <View style={styles.avatar}>
            <Text style={styles.initials}>{featured.initials}</Text>
          </View>
        )}
      </View>

      <Text style={styles.category}>{label}</Text>
      <Text style={styles.excerpt} numberOfLines={4}>
        "{featured.quote}"
      </Text>
      <Text style={styles.author}>{featured.author}</Text>

      <TouchableOpacity style={styles.cta} onPress={onPress} activeOpacity={0.85}>
        <Text style={styles.ctaText}>{buttonLabel.toUpperCase()}</Text>
        <View style={styles.ctaIcon}>
          <Ionicons name="arrow-forward" size={14} color="#fff" />
        </View>
      </TouchableOpacity>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 260,
    marginRight: spacing.md,
    alignItems: 'center',
    paddingTop: spacing.lg,
  },
  avatarWrap: { marginBottom: spacing.md },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: `${colors.primary}10`,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.border,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: `${colors.secondary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: `${colors.secondary}30`,
  },
  initials: { fontSize: 22, fontWeight: '700', color: colors.primary },
  category: { ...typography.caption, color: colors.textSecondary, marginBottom: spacing.sm },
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
    backgroundColor: colors.buttonBlue,
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    gap: spacing.sm,
  },
  ctaText: { ...typography.overline, color: '#fff', fontSize: 9 },
  ctaIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
