import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation, useRoute, RouteProp, CommonActions } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenContainer, AppHeader, AppButton } from '../../components/core';
import { PluginDetailHero } from '../../components/plugin-detail/PluginDetailHero';
import { PluginFeatureList } from '../../components/plugin-detail/PluginFeatureList';
import { usePlugin } from '../../hooks/usePlugins';
import { getPluginDisplayInfo } from '../../utils/pluginDisplay';
import { useSavedPluginsStore } from '../../stores/savedPluginsStore';
import { RootStackParamList } from '../../navigation/types';
import { colors, spacing, typography, radius, shadows } from '../../design';

export function PluginDetailScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, 'PluginDetail'>>();
  const { data: plugin } = usePlugin(route.params.pluginId);
  const { toggle, isSaved } = useSavedPluginsStore();

  const handleScheduleDemo = () => {
    navigation.dispatch(
      CommonActions.navigate({
        name: 'Main',
        params: { screen: 'ScheduleDemo' },
      }),
    );
  };

  if (!plugin) {
    return (
      <ScreenContainer>
        <AppHeader title="Plugin" showBack onBack={() => navigation.goBack()} />
        <Text style={styles.loading}>Loading...</Text>
      </ScreenContainer>
    );
  }

  const displayInfo = getPluginDisplayInfo(plugin);
  const isPluginSaved = isSaved(plugin.id);

  return (
    <ScreenContainer>
      <AppHeader
        title={displayInfo.displayName}
        subtitle={plugin.category}
        showBack
        onBack={() => navigation.goBack()}
      />

      <PluginDetailHero displayInfo={displayInfo} category={plugin.category} isFree={plugin.isFree} />
      <PluginFeatureList features={plugin.features} />

      <View style={[styles.actions, shadows.md]}>
        <AppButton
          title={plugin.isFree ? 'Get free plugin' : 'Request demo'}
          onPress={handleScheduleDemo}
          fullWidth
        />
        <AppButton
          title={isPluginSaved ? 'Saved to profile' : 'Save plugin'}
          variant="outline"
          onPress={() => toggle(plugin.id)}
          fullWidth
          style={isPluginSaved ? styles.savedBtn : undefined}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  loading: { ...typography.body, color: colors.textSecondary },
  actions: {
    gap: spacing.sm,
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.borderLight,
    marginBottom: spacing.lg,
  },
  savedBtn: { borderColor: colors.success, backgroundColor: `${colors.success}08` },
});
