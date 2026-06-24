import React, { useMemo, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CompositeNavigationProp } from '@react-navigation/native';
import { ScreenContainer, AppHeader, AppCard } from '../../components/core';
import {
  MobilePromoBanner,
  MobilePluginRow,
  MobileSectionHeader,
  MobileExpertCTA,
  MobileFreePluginRow,
  AllFreePluginsCard,
  PluginFilterTabs,
} from '../../components/mobile';
import { usePlugins } from '../../hooks/usePlugins';
import { useFreePlugins } from '../../hooks/useFreePlugins';
import { WEBSITE_PLUGIN_ORDER } from '../../constants/websiteContent';
import { MainTabParamList, RootStackParamList } from '../../navigation/types';
import { spacing } from '../../design';

type PluginsNav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Plugins'>,
  NativeStackNavigationProp<RootStackParamList>
>;

type PluginFilter = 'premium' | 'free';

export function PluginsScreen() {
  const navigation = useNavigation<PluginsNav>();
  const [filter, setFilter] = useState<PluginFilter>('premium');
  const { data: plugins } = usePlugins();
  const { data: freePlugins = [] } = useFreePlugins();

  const premiumOrdered = useMemo(() => {
    if (!plugins) return [];
    const map = new Map(plugins.map((p) => [p.id, p]));
    return WEBSITE_PLUGIN_ORDER.map((id) => map.get(id)).filter(Boolean) as typeof plugins;
  }, [plugins]);

  const goDemo = () => navigation.navigate('ScheduleDemo');
  const openPlugin = (pluginId: string) => navigation.navigate('PluginDetail', { pluginId });

  return (
    <ScreenContainer>
      <AppHeader
        title={filter === 'free' ? 'Free plugins' : 'Plugins'}
        subtitle={
          filter === 'free'
            ? `${freePlugins.length} free PowerSchool SIS plugins`
            : `${premiumOrdered.length} premium plugins`
        }
      />

      <PluginFilterTabs active={filter} onChange={setFilter} />

      {filter === 'premium' ? (
        <>
          <MobilePromoBanner />
          <MobileSectionHeader
            title="MBA plugins for PowerSchool SIS"
            subtitle="Tap a plugin to view details, request a demo, or save it."
          />
          <AppCard padding="none" style={styles.listCard} elevated>
            {premiumOrdered.map((item, index) => (
              <MobilePluginRow
                key={item.id}
                plugin={item}
                isLast={index === premiumOrdered.length - 1}
                onPress={() => openPlugin(item.id)}
              />
            ))}
          </AppCard>
        </>
      ) : (
        <>
          <MobileSectionHeader
            title="Free plugins for PowerSchool SIS"
            subtitle="Do even more for free to enhance the PowerSchool SIS experience."
          />
          <AppCard padding="none" style={styles.listCard} elevated>
            {freePlugins.map((item, index) => (
              <MobileFreePluginRow
                key={item.id}
                plugin={item}
                isLast={index === freePlugins.length - 1}
                onPress={() => openPlugin(item.id)}
              />
            ))}
          </AppCard>
          <AllFreePluginsCard pluginCount={freePlugins.length} onPress={() => setFilter('free')} />
        </>
      )}

      <View style={styles.ctaWrap}>
        <MobileExpertCTA onSchedule={goDemo} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  listCard: { marginBottom: spacing.md },
  ctaWrap: { marginTop: spacing.sm },
});
