import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CompositeNavigationProp } from '@react-navigation/native';
import { ScreenContainer, AppHeader, PluginCard, EmptyState } from '../../components/core';
import { usePlugins } from '../../hooks/usePlugins';
import { useSavedPluginsStore } from '../../stores/savedPluginsStore';
import { ProfileStackParamList, RootStackParamList } from '../../navigation/types';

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
        <EmptyState
          icon="heart-outline"
          title="No saved plugins yet"
          message="Tap the save button on any plugin to bookmark it here."
          actionLabel="Browse plugins"
          onAction={() => navigation.getParent()?.navigate('Plugins')}
        />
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
