import { useEffect, useState, useCallback } from 'react';
import { useDemoRequestStore } from '../stores/demoRequestStore';
import { DEMO_STEPS } from '../constants/demoForm';

const TOTAL_STEPS = DEMO_STEPS.length;

export function useScheduleDemoForm() {
  const {
    currentStep,
    draft,
    isSubmitted,
    nextStep,
    prevStep,
    updateDraft,
    submit,
    reset,
    setStep,
  } = useDemoRequestStore();

  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (currentStep < 1 || currentStep > TOTAL_STEPS) {
      setStep(1);
    }
  }, [currentStep, setStep]);

  const validateCurrentStep = useCallback((): string => {
    if (currentStep === 1) {
      if (!draft.firstName?.trim()) return 'First name is required';
      if (!draft.lastName?.trim()) return 'Last name is required';
      if (!draft.jobTitle?.trim()) return 'Job title or department is required';
      if (!draft.email?.trim()) return 'Email is required';
      if (!draft.phone?.trim()) return 'Phone is required';
      if (!draft.districtName?.trim()) return 'School district is required';
    }
    if (currentStep === 2) {
      if (!draft.isUsDistrict) return 'Please indicate if your district is in the US';
      if (!draft.implementationTimeline) return 'Please select an implementation timeline';
      if (!draft.message?.trim()) return 'Tell us more about your needs';
    }
    return '';
  }, [currentStep, draft]);

  const handleContinue = useCallback(() => {
    const errorMessage = validateCurrentStep();
    if (errorMessage) {
      setValidationError(errorMessage);
      return;
    }
    setValidationError('');
    if (currentStep === TOTAL_STEPS) {
      submit();
    } else {
      nextStep();
    }
  }, [currentStep, validateCurrentStep, submit, nextStep]);

  return {
    currentStep,
    totalSteps: TOTAL_STEPS,
    draft,
    isSubmitted,
    validationError,
    updateDraft,
    handleContinue,
    handleBack: prevStep,
    handleReset: reset,
    stepLabel: DEMO_STEPS[currentStep - 1],
  };
}
