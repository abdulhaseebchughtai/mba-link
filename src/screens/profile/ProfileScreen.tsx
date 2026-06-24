import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, AppCard, AppButton, AppHeader } from '../../components/core';
import { ProfileStackParamList } from '../../navigation/types';
import { colors, spacing, typography, radius } from '../../design';

const MENU = [
  { id: 'saved', label: 'Saved plugins', icon: 'heart-outline', screen: 'SavedPlugins' as const },
  { id: 'demos', label: 'Demo requests', icon: 'calendar-outline', screen: 'DemoRequests' as const },
  { id: 'settings', label: 'Settings', icon: 'settings-outline', screen: 'Settings' as const },
];

const SUPPORT = [
  { id: 'contact', label: 'Contact MBA', icon: 'mail-outline' },
  { id: 'help', label: 'Plugin & training questions', icon: 'chatbubble-outline' },
  { id: 'support', label: 'PowerSchool support issue', icon: 'medkit-outline' },
];

export function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  return (
    <ScreenContainer>
      <AppHeader title="Profile" subtitle="Account & preferences" />

      <AppCard style={styles.userCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JD</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.name}>Jane District</Text>
          <Text style={styles.email}>jane@district.edu</Text>
          <Text style={styles.meta}>Springfield School District</Text>
        </View>
      </AppCard>

      <Text style={styles.groupLabel}>Account</Text>
      <AppCard padding="none" style={styles.groupCard}>
        {MENU.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => navigation.navigate(item.screen)}
            style={[styles.menuRow, index < MENU.length - 1 && styles.menuRowBorder]}
          >
            <View style={styles.menuIcon}>
              <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={20} color={colors.primary} />
            </View>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        ))}
      </AppCard>

      <Text style={styles.groupLabel}>Support</Text>
      <AppCard padding="none" style={styles.groupCard}>
        {SUPPORT.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.menuRow, index < SUPPORT.length - 1 && styles.menuRowBorder]}
          >
            <View style={styles.menuIcon}>
              <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={20} color={colors.primary} />
            </View>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        ))}
      </AppCard>

      <AppButton title="Log out" variant="outline" onPress={() => {}} fullWidth style={styles.logout} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  userCard: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.lg },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    backgroundColor: `${colors.primary}12`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: { ...typography.h3, color: colors.primary },
  userInfo: { flex: 1 },
  name: { ...typography.h3, color: colors.text },
  email: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  meta: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  groupLabel: {
    ...typography.label,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: spacing.sm,
    marginLeft: 4,
  },
  groupCard: { marginBottom: spacing.lg },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    minHeight: 52,
  },
  menuRowBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    backgroundColor: `${colors.primary}08`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  menuLabel: { ...typography.body, color: colors.text, flex: 1, fontWeight: '500' },
  logout: { borderColor: colors.error, marginBottom: spacing.lg },
});
