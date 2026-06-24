import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CompositeNavigationProp } from '@react-navigation/native';
import { ScreenContainer, AppHeader, PluginCard } from '../../components/core';
import { usePlugins } from '../../hooks/usePlugins';
import { useSavedPluginsStore } from '../../stores/savedPluginsStore';
import { ProfileStackParamList, RootStackParamList } from '../../navigation/types';
import { colors, spacing, typography } from '../../design';

type Nav = CompositeNavigationProp<
  NativeStackNavigationProp<ProfileStackParamList>,
  NativeStackNavigationProp<RootStackParamList>
>;

export function SavedPluginsScreen() {
  const navigation = useNavigation<Nav>();
  const { data: plugins } = usePlugins();
  const savedIds = useSavedPluginsStore((s) => s.savedIds);
  const saved = (plugins ?? []).filter((p) => savedIds.includes(p.id));

  return (
    <ScreenContainer>
      <AppHeader title="Saved Plugins" showBack onBack={() => navigation.goBack()} />
      {saved.length === 0 ? (
        <Text style={styles.empty}>No saved plugins yet</Text>
      ) : (
        saved.map((plugin) => (
          <PluginCard
            key={plugin.id}
            plugin={plugin}
            compact
            onPress={() => navigation.navigate('PluginDetail', { pluginId: plugin.id })}
          />
        ))
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  empty: { ...typography.body, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.xxl },
});
