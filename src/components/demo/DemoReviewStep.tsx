import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppCard } from '../core';
import { DemoReviewRow } from './DemoReviewRow';
import { DemoDraft } from '../../stores/demoRequestStore';
import { colors, spacing, typography, radius } from '../../design';

interface DemoReviewStepProps {
  draft: Partial<DemoDraft>;
}

export function DemoReviewStep({ draft }: DemoReviewStepProps) {
  const fullName = `${draft.firstName ?? ''} ${draft.lastName ?? ''}`.trim();
  const usDistrictLabel = draft.isUsDistrict === 'yes' ? 'Yes' : 'No';

  return (
    <AppCard style={styles.card} elevated>
      <Text style={styles.title}>Review your request</Text>
      <Text style={styles.subtitle}>Confirm your details before submitting.</Text>
      <DemoReviewRow label="Name" value={fullName} />
      <DemoReviewRow label="Role" value={draft.jobTitle} />
      <DemoReviewRow label="Email" value={draft.email} />
      <DemoReviewRow label="Phone" value={draft.phone} />
      <DemoReviewRow label="District" value={draft.districtName} />
      <DemoReviewRow label="US district" value={usDistrictLabel} />
      <DemoReviewRow label="Timeline" value={draft.implementationTimeline} />
      <DemoReviewRow label="Notes" value={draft.message} multiline />
      <View style={styles.verifiedRow}>
        <Ionicons name="shield-checkmark" size={20} color={colors.success} />
        <Text style={styles.verifiedText}>Verified — ready to submit</Text>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: spacing.md },
  title: { ...typography.h3, color: colors.text, marginBottom: 4 },
  subtitle: { ...typography.caption, color: colors.textSecondary, marginBottom: spacing.md },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: `${colors.success}12`,
  },
  verifiedText: { ...typography.caption, color: colors.success, fontWeight: '600' },
});
