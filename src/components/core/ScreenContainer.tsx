import React from 'react';
import { ScrollView, View, StyleSheet, ScrollViewProps } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, gradients } from '../../design';
import { useContentBottomPadding } from '../../hooks/useContentBottomPadding';

interface ScreenContainerProps extends ScrollViewProps {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
}

export function ScreenContainer({ children, scroll = true, padded = true, ...props }: ScreenContainerProps) {
  const bottomPad = useContentBottomPadding();
  const horizontal = padded ? spacing.md : 0;

  const content = (
    <View style={[padded && styles.inner]}>{children}</View>
  );

  return (
    <View style={styles.root}>
      <LinearGradient colors={[...gradients.heroSoft]} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={styles.safe} edges={['top']}>
        {scroll ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingHorizontal: horizontal,
              paddingTop: spacing.sm,
              paddingBottom: bottomPad,
            }}
            {...props}
          >
            {content}
          </ScrollView>
        ) : (
          <View style={{ flex: 1, paddingHorizontal: horizontal, paddingTop: spacing.sm, paddingBottom: bottomPad }}>
            {content}
          </View>
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  safe: { flex: 1 },
  inner: { flexGrow: 1 },
});
