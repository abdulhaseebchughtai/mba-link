import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../design';
import { ExpertButton } from './ExpertButton';

interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  /** Brand header for Home tab */
  brand?: boolean;
  greeting?: string;
  onExpertPress?: () => void;
}

export function AppHeader({
  title,
  subtitle,
  showBack,
  onBack,
  rightAction,
  brand,
  greeting,
  onExpertPress,
}: AppHeaderProps) {
  if (brand) {
    return (
      <View style={styles.brandWrap}>
        <View style={styles.brandLeft}>
          <View style={styles.brandMark}>
            <Text style={styles.brandMarkText}>M</Text>
          </View>
          <View style={styles.brandTextCol}>
            <Text style={styles.brandLabel}>MBA Link</Text>
            <Text style={styles.greeting} numberOfLines={2}>
              {greeting ?? 'Welcome'}
            </Text>
          </View>
        </View>
        {onExpertPress ? (
          <ExpertButton onPress={onExpertPress} />
        ) : (
          rightAction
        )}
      </View>
    );
  }

  return (
    <View style={styles.row}>
      <View style={styles.titleCol}>
        {showBack && onBack && (
          <TouchableOpacity onPress={onBack} style={styles.backBtn} accessibilityLabel="Go back">
            <Ionicons name="arrow-back" size={22} color={colors.primary} />
          </TouchableOpacity>
        )}
        <View style={{ flex: 1 }}>
          <Text style={styles.title} numberOfLines={1}>{title ?? ''}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>
      {rightAction}
    </View>
  );
}

const styles = StyleSheet.create({
  brandWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  brandLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minWidth: 0,
  },
  brandTextCol: { flex: 1, minWidth: 0 },
  brandLabel: { ...typography.label, color: colors.primary, textTransform: 'uppercase', letterSpacing: 0.5 },
  greeting: { ...typography.h3, color: colors.text, marginTop: 2, lineHeight: 22 },
  brandMark: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  brandMarkText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.md },
  titleCol: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: `${colors.primary}10`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  title: { ...typography.h2, color: colors.text },
  subtitle: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
});
