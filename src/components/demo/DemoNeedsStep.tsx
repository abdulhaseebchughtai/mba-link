import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppCard } from '../core';
import { DemoRequiredLabel } from './DemoRequiredLabel';
import { ChoiceChip } from './ChoiceChip';
import { DemoTextArea } from './DemoTextArea';
import { DemoDraft } from '../../stores/demoRequestStore';
import { IMPLEMENTATION_TIMELINES } from '../../constants/demoForm';
import { colors, spacing, typography } from '../../design';

interface DemoNeedsStepProps {
  draft: Partial<DemoDraft>;
  onUpdateDraft: (updates: Partial<DemoDraft>) => void;
}

export function DemoNeedsStep({ draft, onUpdateDraft }: DemoNeedsStepProps) {
  return (
    <AppCard style={styles.card}>
      <DemoRequiredLabel label="Is your school district in the US?" />
      <View style={styles.usDistrictRow}>
        <View style={styles.usDistrictOption}>
          <ChoiceChip
            label="Yes"
            selected={draft.isUsDistrict === 'yes'}
            onPress={() => onUpdateDraft({ isUsDistrict: 'yes' })}
          />
        </View>
        <View style={styles.usDistrictOption}>
          <ChoiceChip
            label="No"
            selected={draft.isUsDistrict === 'no'}
            onPress={() => onUpdateDraft({ isUsDistrict: 'no' })}
          />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Decision timing</Text>
      <Text style={styles.sectionHint}>
        When are you looking to implement MBA plugins or services?
      </Text>

      {IMPLEMENTATION_TIMELINES.map((timelineOption) => (
        <ChoiceChip
          key={timelineOption.id}
          label={timelineOption.label}
          selected={draft.implementationTimeline === timelineOption.label}
          onPress={() => onUpdateDraft({ implementationTimeline: timelineOption.label })}
        />
      ))}

      <DemoTextArea
        label="Tell us more!"
        required
        hint="What problems would you like solved? What plugins interest you? We'll tailor your demo."
        placeholder="Share your goals, challenges, and plugin interests..."
        value={draft.message ?? ''}
        onChangeText={(message) => onUpdateDraft({ message })}
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: spacing.md },
  usDistrictRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  usDistrictOption: { flex: 1 },
  sectionTitle: { ...typography.section, color: colors.text, marginBottom: 4, marginTop: spacing.sm },
  sectionHint: { ...typography.caption, color: colors.textSecondary, marginBottom: spacing.md, lineHeight: 18 },
});
