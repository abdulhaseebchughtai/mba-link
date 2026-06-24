import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AppButton } from '../core/AppButton';
import { colors, spacing, radius, shadows } from '../../design';

interface DemoFormFooterProps {
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onContinue: () => void;
}

export function DemoFormFooter({ currentStep, totalSteps, onBack, onContinue }: DemoFormFooterProps) {
  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === totalSteps;
  const continueLabel = isLastStep ? 'Submit request' : 'Continue';

  return (
    <View style={[styles.footer, shadows.md]}>
      {!isFirstStep ? (
        <AppButton title="Back" variant="outline" onPress={onBack} style={styles.backButton} />
      ) : null}
      <AppButton
        title={continueLabel}
        onPress={onContinue}
        style={isFirstStep ? styles.continueFullWidth : styles.continueButton}
        fullWidth={isFirstStep}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.xxl,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  backButton: { flex: 1 },
  continueButton: { flex: 1 },
  continueFullWidth: { flex: 1 },
});
