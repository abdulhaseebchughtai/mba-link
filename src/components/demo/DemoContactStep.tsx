import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AppInput, AppCard } from '../core';
import { DemoRequiredLabel } from './DemoRequiredLabel';
import { DemoDraft } from '../../stores/demoRequestStore';
import { spacing } from '../../design';

interface DemoContactStepProps {
  draft: Partial<DemoDraft>;
  onUpdateDraft: (updates: Partial<DemoDraft>) => void;
}

export function DemoContactStep({ draft, onUpdateDraft }: DemoContactStepProps) {
  return (
    <AppCard style={styles.card}>
      <DemoRequiredLabel label="Name" />
      <View style={styles.nameRow}>
        <View style={styles.nameField}>
          <AppInput
            placeholder="First"
            value={draft.firstName ?? ''}
            onChangeText={(firstName) => onUpdateDraft({ firstName })}
          />
        </View>
        <View style={styles.nameField}>
          <AppInput
            placeholder="Last"
            value={draft.lastName ?? ''}
            onChangeText={(lastName) => onUpdateDraft({ lastName })}
          />
        </View>
      </View>

      <DemoRequiredLabel label="Job title or department" />
      <AppInput
        placeholder="e.g. Director of Technology"
        value={draft.jobTitle ?? ''}
        onChangeText={(jobTitle) => onUpdateDraft({ jobTitle })}
      />

      <DemoRequiredLabel label="Email" />
      <AppInput
        placeholder="you@district.edu"
        value={draft.email ?? ''}
        onChangeText={(email) => onUpdateDraft({ email })}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <DemoRequiredLabel label="Phone" />
      <AppInput
        placeholder="(555) 555-5555"
        value={draft.phone ?? ''}
        onChangeText={(phone) => onUpdateDraft({ phone })}
        keyboardType="phone-pad"
      />

      <DemoRequiredLabel label="School district" />
      <AppInput
        placeholder="District name"
        value={draft.districtName ?? ''}
        onChangeText={(districtName) => onUpdateDraft({ districtName })}
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: spacing.md },
  nameRow: { flexDirection: 'row', gap: spacing.sm },
  nameField: { flex: 1 },
});
