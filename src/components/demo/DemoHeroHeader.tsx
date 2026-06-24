import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, typography, radius } from '../../design';

interface DemoHeroHeaderProps {
  step: number;
  totalSteps: number;
}

export function DemoHeroHeader({ step, totalSteps }: DemoHeroHeaderProps) {
  const progress = step / totalSteps;

  return (
    <LinearGradient
      colors={['#0B1D33', colors.primary, '#1a4a7a']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <View style={styles.glowOrb} />
      <Text style={styles.eyebrow}>Personalized demo</Text>
      <Text style={styles.title}>Schedule a Personalized Demo</Text>
      <Text style={styles.subtitle}>
        We can't wait to share all the ways MBA can help you. Tell us more and we'll reply within 2
        business days with next steps.
      </Text>
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>
      <Text style={styles.stepHint}>
        Step {step} of {totalSteps}
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  glowOrb: {
    position: 'absolute',
    top: -40,
    right: -20,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(46,134,222,0.35)',
  },
  eyebrow: {
    ...typography.label,
    color: 'rgba(255,255,255,0.7)',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    lineHeight: 30,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.bodySm,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.2)',
    overflow: 'hidden',
    marginBottom: spacing.xs,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: colors.accentPink,
  },
  stepHint: { ...typography.caption, color: 'rgba(255,255,255,0.65)' },
});
