import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, typography, shadows } from '../../design';

interface AllFreePluginsCardProps {
  pluginCount: number;
  onPress: () => void;
}

export function AllFreePluginsCard({ pluginCount, onPress }: AllFreePluginsCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={[styles.card, shadows.card]}>
      <LinearGradient colors={[`${colors.secondary}14`, `${colors.primary}08`]} style={styles.iconBox}>
        <View style={styles.freeRibbon}>
          <Text style={styles.freeLabel}>FREE</Text>
        </View>
        <Ionicons name="cube" size={26} color={colors.secondary} />
      </LinearGradient>
      <View style={styles.content}>
        <Text style={styles.title}>All free plugins</Text>
        <Text style={styles.description}>
          Explore all {pluginCount} free MBA plugins for PowerSchool SIS
        </Text>
      </View>
      <View style={styles.arrowCircle}>
        <Ionicons name="chevron-forward" size={18} color={colors.secondary} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderLight,
    backgroundColor: colors.surface,
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  freeRibbon: {
    position: 'absolute',
    top: -4,
    left: -8,
    zIndex: 2,
    backgroundColor: colors.accentPink,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
    transform: [{ rotate: '-12deg' }],
  },
  freeLabel: { fontSize: 8, fontWeight: '800', color: '#fff', letterSpacing: 0.3 },
  content: { flex: 1 },
  title: { ...typography.section, color: colors.text, marginBottom: 2 },
  description: { ...typography.caption, color: colors.textSecondary, lineHeight: 18 },
  arrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: `${colors.secondary}12`,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
