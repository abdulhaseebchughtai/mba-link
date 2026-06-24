import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, AppButton } from '../core';
import { colors, spacing, typography, radius } from '../../design';

interface DemoSuccessViewProps {
  onDone: () => void;
}

export function DemoSuccessView({ onDone }: DemoSuccessViewProps) {
  return (
    <ScreenContainer>
      <LinearGradient colors={['#0B1D33', colors.primary]} style={styles.gradient}>
        <View style={styles.iconWrap}>
          <Ionicons name="checkmark-circle" size={56} color="#fff" />
        </View>
        <Text style={styles.title}>Request received</Text>
        <Text style={styles.message}>
          Thanks for reaching out! Our team will reply within 2 business days with next steps for
          your personalized demo.
        </Text>
      </LinearGradient>
      <AppButton title="Done" onPress={onDone} fullWidth style={styles.doneButton} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  gradient: {
    borderRadius: radius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    marginTop: spacing.xxl,
    marginBottom: spacing.lg,
  },
  iconWrap: { marginBottom: spacing.md },
  title: { fontSize: 26, fontWeight: '700', color: '#fff', marginBottom: spacing.sm },
  message: { ...typography.body, color: 'rgba(255,255,255,0.9)', textAlign: 'center', lineHeight: 24 },
  doneButton: { marginBottom: spacing.lg },
});
