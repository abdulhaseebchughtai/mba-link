import React from 'react';
import { DemoFormContent, DemoSuccessView } from '../../components/demo';
import { useScheduleDemoForm } from '../../hooks/useScheduleDemoForm';

/** Container — demo request flow (logic in useScheduleDemoForm). */
export function ScheduleDemoScreen() {
  const {
    currentStep,
    totalSteps,
    draft,
    isSubmitted,
    validationError,
    updateDraft,
    handleContinue,
    handleBack,
    handleReset,
    stepLabel,
  } = useScheduleDemoForm();

  if (isSubmitted) {
    return <DemoSuccessView onDone={handleReset} />;
  }

  return (
    <DemoFormContent
      currentStep={currentStep}
      totalSteps={totalSteps}
      stepLabel={stepLabel}
      validationError={validationError}
      draft={draft}
      onUpdateDraft={updateDraft}
      onBack={handleBack}
      onContinue={handleContinue}
    />
  );
}
