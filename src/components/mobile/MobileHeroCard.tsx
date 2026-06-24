import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radius, typography, gradients, shadows } from '../../design';
import { AppButton } from '../core/AppButton';

interface MobileHeroCardProps {
  onGetStarted: () => void;
  onBeyondPlugins: () => void;
}

export function MobileHeroCard({ onGetStarted, onBeyondPlugins }: MobileHeroCardProps) {
  return (
    <View style={[styles.wrap, shadows.lg]}>
      <LinearGradient
        colors={[...gradients.hero]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.decorCircleLarge} />
        <View style={styles.decorCircleSmall} />
        <View style={styles.decorYellow} />

        <Text style={styles.overline}>PowerSchool partner</Text>
        <Text style={styles.headline}>Maximize PowerSchool with MBA</Text>
        <Text style={styles.subheadline}>
          Plugins and professional services that save time and transform student information.
        </Text>

        <View style={styles.actions}>
          <AppButton title="Get started" onPress={onGetStarted} fullWidth />
          <AppButton
            title="Beyond plugins"
            variant="outline"
            onPress={onBeyondPlugins}
            fullWidth
            style={styles.outlineBtn}
          />
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: spacing.lg,
    borderRadius: radius.xxl,
    overflow: 'hidden',
  },
  card: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
    overflow: 'hidden',
    borderRadius: radius.xxl,
  },
  decorCircleLarge: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  decorCircleSmall: {
    position: 'absolute',
    bottom: -20,
    left: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  decorYellow: {
    position: 'absolute',
    top: 24,
    right: 32,
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.accentYellow,
    opacity: 0.85,
    transform: [{ rotate: '12deg' }],
  },
  overline: {
    ...typography.overline,
    color: 'rgba(255,255,255,0.75)',
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  headline: {
    ...typography.h1,
    fontSize: 26,
    color: '#fff',
    marginBottom: spacing.sm,
  },
  subheadline: {
    ...typography.bodySm,
    color: 'rgba(255,255,255,0.88)',
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  actions: { gap: spacing.sm },
  outlineBtn: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderColor: 'rgba(255,255,255,0.95)',
  },
});
