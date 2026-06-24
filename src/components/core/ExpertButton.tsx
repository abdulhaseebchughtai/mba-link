import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { colors, spacing, typography } from '../../design';

interface ExpertButtonProps {
  onPress: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ExpertButton({ onPress }: ExpertButtonProps) {
  const scale = useSharedValue(1);
  const glowScale = useSharedValue(1);
  const glowOpacity = useSharedValue(0.45);
  const rippleScale = useSharedValue(0.6);
  const rippleOpacity = useSharedValue(0);
  const iconRotate = useSharedValue(0);
  const shimmer = useSharedValue(-1);

  useEffect(() => {
    glowScale.value = withRepeat(
      withSequence(
        withTiming(1.18, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      false,
    );
    glowOpacity.value = withRepeat(
      withSequence(
        withTiming(0.65, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.35, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      false,
    );
    shimmer.value = withRepeat(
      withTiming(1, { duration: 2200, easing: Easing.inOut(Easing.ease) }),
      -1,
      false,
    );
  }, [glowOpacity, glowScale, shimmer]);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    scale.value = withSequence(
      withSpring(0.88, { damping: 12, stiffness: 400 }),
      withSpring(1.06, { damping: 8, stiffness: 320 }),
      withSpring(1, { damping: 14, stiffness: 280 }),
    );

    rippleScale.value = 0.6;
    rippleOpacity.value = 0.55;
    rippleScale.value = withTiming(2.2, { duration: 520, easing: Easing.out(Easing.cubic) });
    rippleOpacity.value = withDelay(80, withTiming(0, { duration: 440 }));

    iconRotate.value = withSequence(
      withSpring(-12, { damping: 6, stiffness: 280 }),
      withSpring(8, { damping: 6, stiffness: 280 }),
      withSpring(0, { damping: 10, stiffness: 200 }),
    );

    onPress();
  };

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glowScale.value }],
    opacity: glowOpacity.value,
  }));

  const rippleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: rippleScale.value }],
    opacity: rippleOpacity.value,
  }));

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${iconRotate.value}deg` }],
  }));

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimmer.value * 72 }],
    opacity: 0.35,
  }));

  return (
    <View style={styles.wrap}>
      <Animated.View style={[styles.glow, glowStyle]} />
      <Animated.View style={[styles.ripple, rippleStyle]} />

      <AnimatedPressable
        onPress={handlePress}
        style={[styles.chip, buttonStyle]}
        accessibilityLabel="Talk to an expert"
        accessibilityRole="button"
      >
        <Animated.View style={[styles.shimmer, shimmerStyle]} />
        <Animated.View style={iconStyle}>
          <Ionicons name="chatbubbles-outline" size={18} color="#fff" />
        </Animated.View>
        <Text style={styles.label}>Expert</Text>
      </AnimatedPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    width: 88,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.accentPink,
  },
  ripple: {
    position: 'absolute',
    width: 88,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.accentPink,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.accentPink,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: colors.accentPink,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 6,
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 28,
    backgroundColor: '#fff',
    transform: [{ skewX: '-18deg' }],
  },
  label: { ...typography.label, color: '#fff', fontSize: 13, fontWeight: '700' },
});
