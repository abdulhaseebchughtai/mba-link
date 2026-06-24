import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, AppHeader, AppCard, EmptyState } from '../../components/core';
import { useDemoRequestStore } from '../../stores/demoRequestStore';
import { ProfileStackParamList } from '../../navigation/types';
import { colors, spacing, typography, radius } from '../../design';

export function DemoRequestsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const requests = useDemoRequestStore((s) => s.requests);

  return (
    <ScreenContainer>
      <AppHeader title="Demo Requests" showBack onBack={() => navigation.goBack()} />
      {requests.length === 0 ? (
        <EmptyState
          icon="calendar-outline"
          title="No demo requests yet"
          message="Schedule a personalized demo with our PowerSchool experts."
          actionLabel="Schedule demo"
          onAction={() => navigation.getParent()?.navigate('ScheduleDemo')}
        />
      ) : (
        requests.map((req) => (
          <AppCard key={req.id} style={styles.card} elevated>
            <View style={styles.cardHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {req.firstName?.[0]}{req.lastName?.[0]}
                </Text>
              </View>
              <View style={styles.headerText}>
                <Text style={styles.title}>
                  {req.firstName} {req.lastName}
                </Text>
                <Text style={styles.meta}>{req.districtName}</Text>
              </View>
              <View style={styles.statusPill}>
                <Text style={styles.status}>{req.status}</Text>
              </View>
            </View>
            <View style={styles.details}>
              <DetailRow icon="briefcase-outline" text={req.jobTitle || 'Demo request'} />
              <DetailRow icon="mail-outline" text={`${req.email} · ${req.phone}`} />
              {req.implementationTimeline ? (
                <DetailRow icon="time-outline" text={req.implementationTimeline} />
              ) : null}
            </View>
          </AppCard>
        ))
      )}
    </ScreenContainer>
  );
}

function DetailRow({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  return (
    <View style={styles.detailRow}>
      <Ionicons name={icon} size={16} color={colors.textMuted} />
      <Text style={styles.detailText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: spacing.md },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.md },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.lg,
    backgroundColor: `${colors.primary}12`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { ...typography.label, color: colors.primary, fontSize: 14 },
  headerText: { flex: 1 },
  title: { ...typography.section, color: colors.text },
  meta: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  statusPill: {
    backgroundColor: `${colors.primary}10`,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  status: { ...typography.label, color: colors.primary, fontSize: 11, textTransform: 'capitalize' },
  details: { gap: spacing.sm },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  detailText: { ...typography.caption, color: colors.textSecondary, flex: 1 },
});
