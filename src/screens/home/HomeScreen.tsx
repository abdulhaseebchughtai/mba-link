import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CompositeNavigationProp } from '@react-navigation/native';
import { ScreenContainer, AppHeader, PluginCard } from '../../components/core';
import {
  MobileHeroCard,
  MobileQuickActions,
  MobileSectionHeader,
  MobileExpertCTA,
  MobilePromoBanner,
  TestimonialsSection,
} from '../../components/mobile';
import { useFeaturedPlugins } from '../../hooks/usePlugins';
import { MainTabParamList, RootStackParamList } from '../../navigation/types';
import { colors, spacing } from '../../design';

type HomeNav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Home'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export function HomeScreen() {
  const navigation = useNavigation<HomeNav>();
  const { data: featured = [] } = useFeaturedPlugins();

  const goDemo = () => navigation.navigate('ScheduleDemo');
  const goPlugins = () => navigation.navigate('Plugins');
  const goServices = () => navigation.navigate('Services');

  return (
    <ScreenContainer nestedScrollEnabled>
      <AppHeader brand greeting="PowerSchool, simplified" onExpertPress={goDemo} />

      <MobileHeroCard onGetStarted={goPlugins} onBeyondPlugins={goServices} />

      <MobileQuickActions
        actions={[
          { id: 'plugins', label: 'Browse plugins', icon: 'grid-outline', color: colors.primary, onPress: goPlugins },
          { id: 'services', label: 'Services', icon: 'briefcase-outline', color: colors.secondary, onPress: goServices },
          { id: 'demo', label: 'Schedule demo', icon: 'calendar-outline', color: colors.accentGreen, onPress: goDemo },
          { id: 'expert', label: 'Talk to expert', icon: 'chatbubbles-outline', color: colors.accentPink, onPress: goDemo },
        ]}
      />

      <MobilePromoBanner />

      <MobileSectionHeader title="Popular plugins" actionLabel="See all" onAction={goPlugins} />

      <ScrollView
        horizontal
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.carousel}
      >
        {featured.map((item) => (
          <PluginCard
            key={item.id}
            plugin={item}
            onPress={() => navigation.navigate('PluginDetail', { pluginId: item.id })}
          />
        ))}
      </ScrollView>

      <TestimonialsSection
        onSeeAll={(category) => navigation.navigate('Testimonials', { category })}
        onShare={() => navigation.navigate('ScheduleDemo')}
      />

      <MobileExpertCTA onSchedule={goDemo} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  carousel: { paddingBottom: spacing.sm },
});
