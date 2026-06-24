import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DEMO_EXPERTS } from '../../constants/demoForm';
import { colors, spacing, radius, typography, shadows } from '../../design';

const CARD_WIDTH = 148;
const CARD_SPACING = spacing.md;

export function ExpertCarousel() {
  const [activeIndex, setActiveIndex] = useState(1);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offset = e.nativeEvent.contentOffset.x;
    const index = Math.round(offset / (CARD_WIDTH + CARD_SPACING));
    setActiveIndex(Math.min(Math.max(index, 0), DEMO_EXPERTS.length - 1));
  };

  return (
    <View style={[styles.wrap, shadows.card]}>
      <Text style={styles.overline}>Your demo team</Text>
      <Text style={styles.heading}>Go 1:1 with an expert</Text>
      <Text style={styles.subheading}>Meet the team who will tailor your demo</Text>

      <ScrollView
        horizontal
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH + CARD_SPACING}
        decelerationRate="fast"
        contentContainerStyle={styles.list}
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentOffset={{ x: (CARD_WIDTH + CARD_SPACING) * 1, y: 0 }}
      >
        {DEMO_EXPERTS.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <View key={item.id} style={[styles.cardWrap, isActive && styles.cardWrapActive]}>
              <LinearGradient
                colors={isActive ? [item.accent, colors.primary] : ['#E2E8F0', '#CBD5E1']}
                style={styles.avatarRing}
              >
                <View style={styles.avatar}>
                  <Text style={styles.initials}>{item.initials}</Text>
                </View>
              </LinearGradient>
              <Text style={[styles.name, isActive && styles.nameActive]} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.role} numberOfLines={1}>
                {item.role}
              </Text>
            </View>
          );
        })}
      </ScrollView>

      <View style={styles.dots}>
        {DEMO_EXPERTS.map((expert, i) => (
          <View key={expert.id} style={[styles.dot, i === activeIndex && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: spacing.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    borderRadius: radius.xxl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  overline: { ...typography.overline, color: colors.secondary, textTransform: 'uppercase', marginBottom: 4 },
  heading: { ...typography.h3, color: colors.text, marginBottom: 4 },
  subheading: { ...typography.caption, color: colors.textSecondary, marginBottom: spacing.md },
  list: { paddingHorizontal: spacing.sm },
  cardWrap: {
    width: CARD_WIDTH,
    marginRight: CARD_SPACING,
    alignItems: 'center',
    opacity: 0.6,
    transform: [{ scale: 0.9 }],
  },
  cardWrapActive: {
    opacity: 1,
    transform: [{ scale: 1 }],
  },
  avatarRing: {
    width: 92,
    height: 92,
    borderRadius: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: { fontSize: 24, fontWeight: '700', color: colors.primary },
  name: { ...typography.caption, color: colors.textMuted, fontWeight: '600', textAlign: 'center' },
  nameActive: { color: colors.text, fontSize: 13 },
  role: { ...typography.caption, color: colors.textMuted, fontSize: 11, textAlign: 'center', marginTop: 2 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: spacing.sm },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.border },
  dotActive: { width: 20, backgroundColor: colors.secondary },
});
