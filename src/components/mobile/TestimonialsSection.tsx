import React from 'react';
import { View, ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { TestimonialCategory } from '../../types';
import { MobileSectionHeader } from './MobileSectionHeader';
import { TestimonialCategoryCard } from './TestimonialCategoryCard';
import { MobileTestimonialCard } from './MobileTestimonialCard';
import {
  TESTIMONIAL_CATEGORIES,
  TESTIMONIALS,
  getFeaturedByCategory,
} from '../../constants/testimonialsContent';
import { colors, spacing, radius, typography, shadows } from '../../design';

interface TestimonialsSectionProps {
  onSeeAll: (category?: TestimonialCategory) => void;
  onShare?: () => void;
}

export function TestimonialsSection({ onSeeAll, onShare }: TestimonialsSectionProps) {
  const pluginQuotes = TESTIMONIALS.filter((t) => t.category === 'plugin').slice(0, 3);

  return (
    <View style={styles.wrap}>
      <MobileSectionHeader
        title="Testimonials"
        subtitle="Real world results from districts using MBA."
        actionLabel="See all"
        onAction={() => onSeeAll()}
      />

      <Text style={styles.intro}>
        MBA helps schools get the most from PowerSchool. Hear from administrators and IT leaders
        who trust our plugins and services.
      </Text>

      <ScrollView
        horizontal
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryRow}
      >
        {TESTIMONIAL_CATEGORIES.map((cat) => {
          const featured = getFeaturedByCategory(cat.id);
          if (!featured) return null;
          return (
            <TestimonialCategoryCard
              key={cat.id}
              category={cat.id}
              label={cat.label}
              buttonLabel={cat.buttonLabel}
              icon={cat.icon}
              featured={featured}
              onPress={() => onSeeAll(cat.id)}
            />
          );
        })}
      </ScrollView>

      <Text style={styles.pluginsHeading}>Plugins</Text>

      <ScrollView
        horizontal
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.quoteRow}
      >
        {pluginQuotes.map((item) => (
          <MobileTestimonialCard key={item.id} testimonial={item} compact />
        ))}
      </ScrollView>

      <TouchableOpacity onPress={onShare ?? (() => onSeeAll())} activeOpacity={0.88} style={shadows.md}>
        <LinearGradient colors={[colors.text, colors.bassistDark]} style={styles.shareBtn}>
          <Ionicons name="chatbubble-ellipses-outline" size={18} color="#fff" />
          <Text style={styles.shareText}>Share your testimonial</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: spacing.lg, marginBottom: spacing.md },
  intro: {
    ...typography.bodySm,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  categoryRow: { paddingBottom: spacing.md, paddingTop: spacing.sm },
  pluginsHeading: {
    ...typography.h3,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  quoteRow: { paddingBottom: spacing.md, paddingTop: spacing.sm },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: 16,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.xl,
    alignSelf: 'center',
    marginTop: spacing.sm,
    overflow: 'hidden',
  },
  shareText: { ...typography.label, color: '#fff', fontSize: 14 },
});
