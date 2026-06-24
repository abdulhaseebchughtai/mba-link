import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius, typography } from '../../design';
import { AppCard } from '../core/AppCard';
import { AppButton } from '../core/AppButton';

interface MobileHeroCardProps {
  onGetStarted: () => void;
  onBeyondPlugins: () => void;
}

export function MobileHeroCard({ onGetStarted, onBeyondPlugins }: MobileHeroCardProps) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.accentBar} />
      <Text style={styles.headline}>Maximize PowerSchool with MBA</Text>
      <Text style={styles.subheadline}>
        Plugins and professional services that save time and transform student information.
      </Text>
      <View style={styles.actions}>
        <AppButton title="Get started" onPress={onGetStarted} fullWidth />
        <AppButton title="Beyond plugins" variant="outline" onPress={onBeyondPlugins} fullWidth />
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: spacing.lg, overflow: 'hidden', paddingTop: spacing.lg },
  accentBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: colors.primary,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
  },
  headline: { ...typography.h2, color: colors.text, marginBottom: spacing.sm },
  subheadline: { ...typography.bodySm, color: colors.textSecondary, lineHeight: 22, marginBottom: spacing.md },
  actions: { gap: spacing.sm },
});
