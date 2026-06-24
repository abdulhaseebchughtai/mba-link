import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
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

      <AppCard style={styles.userCard} elevated>
        <LinearGradient colors={[`${colors.primary}16`, `${colors.secondary}10`]} style={styles.avatar}>
          <Text style={styles.avatarText}>JD</Text>
        </LinearGradient>
        <View style={styles.userInfo}>
          <Text style={styles.name}>Jane District</Text>
          <Text style={styles.email}>jane@district.edu</Text>
          <View style={styles.districtPill}>
            <Text style={styles.meta}>Springfield School District</Text>
          </View>
        </View>
      </AppCard>

      <Text style={styles.groupLabel}>Account</Text>
      <AppCard padding="none" style={styles.groupCard} elevated>
        {MENU.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => navigation.navigate(item.screen)}
            style={[styles.menuRow, index < MENU.length - 1 && styles.menuRowBorder]}
          >
            <LinearGradient colors={[`${colors.primary}12`, `${colors.secondary}08`]} style={styles.menuIcon}>
              <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={20} color={colors.primary} />
            </LinearGradient>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        ))}
      </AppCard>

      <Text style={styles.groupLabel}>Support</Text>
      <AppCard padding="none" style={styles.groupCard} elevated>
        {SUPPORT.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.menuRow, index < SUPPORT.length - 1 && styles.menuRowBorder]}
          >
            <LinearGradient colors={[`${colors.secondary}12`, `${colors.primary}08`]} style={styles.menuIcon}>
              <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={20} color={colors.secondary} />
            </LinearGradient>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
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
    width: 64,
    height: 64,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: { ...typography.h2, color: colors.primary },
  userInfo: { flex: 1 },
  name: { ...typography.h3, color: colors.text },
  email: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  districtPill: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
    marginTop: spacing.sm,
  },
  meta: { ...typography.caption, color: colors.textSecondary },
  groupLabel: {
    ...typography.overline,
    color: colors.textMuted,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
    marginLeft: 4,
  },
  groupCard: { marginBottom: spacing.lg },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    minHeight: 56,
  },
  menuRowBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.borderLight },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  menuLabel: { ...typography.body, color: colors.text, flex: 1, fontWeight: '500' },
  logout: { borderColor: colors.error, marginBottom: spacing.lg },
});
