import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Testimonial } from '../../types';
import { colors, spacing, radius, typography, shadows } from '../../design';
import { AppCard } from '../core/AppCard';

interface MobileTestimonialCardProps {
  testimonial: Testimonial;
  compact?: boolean;
}

function HighlightedQuote({ quote, highlights }: { quote: string; highlights?: string[] }) {
  if (!highlights?.length) {
    return <Text style={styles.quote}>{quote}</Text>;
  }

  const parts: React.ReactNode[] = [];
  let remaining = quote;
  let key = 0;

  while (remaining.length > 0) {
    let earliestIndex = -1;
    let matched = '';

    for (const term of highlights) {
      const idx = remaining.indexOf(term);
      if (idx !== -1 && (earliestIndex === -1 || idx < earliestIndex)) {
        earliestIndex = idx;
        matched = term;
      }
    }

    if (earliestIndex === -1) {
      parts.push(<Text key={key++}>{remaining}</Text>);
      break;
    }

    if (earliestIndex > 0) {
      parts.push(<Text key={key++}>{remaining.slice(0, earliestIndex)}</Text>);
    }
    parts.push(
      <Text key={key++} style={styles.highlight}>
        {matched}
      </Text>,
    );
    remaining = remaining.slice(earliestIndex + matched.length);
  }

  return <Text style={styles.quote}>{parts}</Text>;
}

export function MobileTestimonialCard({ testimonial, compact }: MobileTestimonialCardProps) {
  return (
    <AppCard style={[styles.card, compact && styles.cardCompact, shadows.card]} elevated>
      <LinearGradient colors={[colors.accentPink, `${colors.accentPink}CC`]} style={styles.quoteBadge}>
        <Text style={styles.quoteMark}>"</Text>
      </LinearGradient>

      <View style={styles.body}>
        <LinearGradient colors={[`${colors.primary}14`, `${colors.secondary}10`]} style={styles.avatar}>
          <Text style={styles.initials}>{testimonial.initials}</Text>
        </LinearGradient>
        <View style={styles.textCol}>
          <HighlightedQuote quote={testimonial.quote} highlights={testimonial.highlights} />
          <Text style={styles.author}>{testimonial.author.toUpperCase()}</Text>
          <Text style={styles.role}>{testimonial.role}</Text>
          {testimonial.district ? (
            <Text style={styles.district}>{testimonial.district}</Text>
          ) : null}
        </View>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
    paddingTop: spacing.lg,
    overflow: 'visible',
  },
  cardCompact: { width: 300, marginRight: spacing.md, marginBottom: 0 },
  quoteBadge: {
    position: 'absolute',
    top: -14,
    alignSelf: 'center',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    borderWidth: 3,
    borderColor: colors.surface,
  },
  quoteMark: { color: '#fff', fontSize: 18, fontWeight: '700', marginTop: -2 },
  body: { flexDirection: 'row', gap: spacing.md },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  initials: { fontSize: 18, fontWeight: '700', color: colors.primary },
  textCol: { flex: 1 },
  quote: { ...typography.bodySm, color: colors.text, lineHeight: 22, marginBottom: spacing.sm },
  highlight: { color: colors.secondary, fontWeight: '600' },
  author: { ...typography.label, color: colors.text, letterSpacing: 0.4, marginBottom: 2 },
  role: { ...typography.caption, color: colors.textSecondary },
  district: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
});
