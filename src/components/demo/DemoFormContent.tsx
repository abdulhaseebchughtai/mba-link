import React from 'react';
import { Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { ScreenContainer } from '../core';
import { DemoHeroHeader } from './DemoHeroHeader';
import { ExpertCarousel } from './ExpertCarousel';
import { DemoContactStep } from './DemoContactStep';
import { DemoNeedsStep } from './DemoNeedsStep';
import { DemoReviewStep } from './DemoReviewStep';
import { DemoFormFooter } from './DemoFormFooter';
import { DemoDraft } from '../../stores/demoRequestStore';
import { colors, spacing, typography, radius } from '../../design';

interface DemoFormContentProps {
  currentStep: number;
  totalSteps: number;
  stepLabel: string;
  validationError: string;
  draft: Partial<DemoDraft>;
  onUpdateDraft: (updates: Partial<DemoDraft>) => void;
  onBack: () => void;
  onContinue: () => void;
}

export function DemoFormContent({
  currentStep,
  totalSteps,
  stepLabel,
  validationError,
  draft,
  onUpdateDraft,
  onBack,
  onContinue,
}: DemoFormContentProps) {
  return (
    <ScreenContainer nestedScrollEnabled keyboardShouldPersistTaps="handled">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <DemoHeroHeader step={currentStep} totalSteps={totalSteps} />
        <ExpertCarousel />

        <Text style={styles.stepLabel}>{stepLabel}</Text>
        {validationError ? <Text style={styles.error}>{validationError}</Text> : null}

        {currentStep === 1 ? (
          <DemoContactStep draft={draft} onUpdateDraft={onUpdateDraft} />
        ) : null}
        {currentStep === 2 ? (
          <DemoNeedsStep draft={draft} onUpdateDraft={onUpdateDraft} />
        ) : null}
        {currentStep === 3 ? <DemoReviewStep draft={draft} /> : null}

        <DemoFormFooter
          currentStep={currentStep}
          totalSteps={totalSteps}
          onBack={onBack}
          onContinue={onContinue}
        />
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  stepLabel: { ...typography.h3, color: colors.text, marginBottom: spacing.sm, marginTop: spacing.sm },
  error: {
    ...typography.caption,
    color: colors.error,
    marginBottom: spacing.sm,
    backgroundColor: `${colors.error}10`,
    padding: spacing.sm,
    borderRadius: radius.lg,
  },
});
