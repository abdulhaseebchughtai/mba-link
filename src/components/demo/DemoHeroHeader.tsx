import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, radius, shadows } from '../../design';

interface DemoHeroHeaderProps {
  step: number;
  totalSteps: number;
}

export function DemoHeroHeader({ step, totalSteps }: DemoHeroHeaderProps) {
  const progress = step / totalSteps;

  return (
    <View style={[styles.wrap, shadows.lg]}>
      <LinearGradient
        colors={[colors.bassistDark, colors.primary, colors.primaryLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.glowOrb} />
        <View style={styles.glowOrbSmall} />
        <Text style={styles.eyebrow}>Personalized demo</Text>
        <Text style={styles.title}>Schedule a Personalized Demo</Text>
        <Text style={styles.subtitle}>
          We can't wait to share all the ways MBA can help you. Tell us more and we'll reply within 2
          business days with next steps.
        </Text>
        <View style={styles.progressTrack}>
          <LinearGradient
            colors={[colors.accentPink, colors.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.progressFill, { width: `${progress * 100}%` }]}
          />
        </View>
        <Text style={styles.stepHint}>
          Step {step} of {totalSteps}
        </Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.lg, borderRadius: radius.xxl, overflow: 'hidden' },
  gradient: {
    borderRadius: radius.xxl,
    padding: spacing.lg,
    paddingTop: spacing.xl,
    overflow: 'hidden',
  },
  glowOrb: {
    position: 'absolute',
    top: -40,
    right: -20,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(46,134,222,0.35)',
  },
  glowOrbSmall: {
    position: 'absolute',
    bottom: -30,
    left: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(232,86,122,0.25)',
  },
  eyebrow: {
    ...typography.overline,
    color: 'rgba(255,255,255,0.7)',
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.h1,
    fontSize: 26,
    color: '#fff',
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.bodySm,
    color: 'rgba(255,255,255,0.88)',
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.2)',
    overflow: 'hidden',
    marginBottom: spacing.xs,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  stepHint: { ...typography.caption, color: 'rgba(255,255,255,0.65)' },
});
