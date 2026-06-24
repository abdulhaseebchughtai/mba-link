import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenContainer, AppHeader, AppCard } from '../../components/core';
import { useDemoRequestStore } from '../../stores/demoRequestStore';
import { ProfileStackParamList } from '../../navigation/types';
import { colors, spacing, typography } from '../../design';

export function DemoRequestsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const requests = useDemoRequestStore((s) => s.requests);

  return (
    <ScreenContainer>
      <AppHeader title="Demo Requests" showBack onBack={() => navigation.goBack()} />
      {requests.length === 0 ? (
        <Text style={styles.empty}>No demo requests yet</Text>
      ) : (
        requests.map((req) => (
          <AppCard key={req.id} style={styles.card}>
            <Text style={styles.title}>
              {req.firstName} {req.lastName}
            </Text>
            <Text style={styles.meta}>{req.districtName}</Text>
            <Text style={styles.meta}>{req.jobTitle || 'Demo request'}</Text>
            <Text style={styles.meta}>{req.email} · {req.phone}</Text>
            {req.implementationTimeline ? (
              <Text style={styles.meta}>Timeline: {req.implementationTimeline}</Text>
            ) : null}
            <Text style={styles.status}>{req.status}</Text>
          </AppCard>
        ))
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  empty: { ...typography.body, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.xxl },
  card: { marginBottom: spacing.md },
  title: { ...typography.h3, color: colors.text, marginBottom: 4 },
  meta: { ...typography.caption, color: colors.textSecondary, marginBottom: 2 },
  status: { ...typography.label, color: colors.primary, marginTop: spacing.sm, textTransform: 'capitalize' },
});
