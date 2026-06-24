import { useContext } from 'react';
import { BottomTabBarHeightContext } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { spacing } from '../design';

/**
 * Safe bottom padding for scroll content.
 * Uses tab bar height inside tab screens; falls back to safe-area inset on modals / stack screens.
 */
export function useContentBottomPadding(extra = spacing.md): number {
  const tabBarHeight = useContext(BottomTabBarHeightContext);
  const insets = useSafeAreaInsets();

  if (tabBarHeight != null && tabBarHeight > 0) {
    return tabBarHeight + extra;
  }

  return Math.max(insets.bottom, spacing.sm) + extra;
}
