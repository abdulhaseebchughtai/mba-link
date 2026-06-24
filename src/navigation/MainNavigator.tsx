import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MainTabParamList } from './types';
import { HomeScreen } from '../screens/home/HomeScreen';
import { PluginsScreen } from '../screens/plugins/PluginsScreen';
import { ServicesScreen } from '../screens/services/ServicesScreen';
import { ScheduleDemoScreen } from '../screens/demo/ScheduleDemoScreen';
import { ProfileNavigator } from './ProfileNavigator';
import { colors, shadows } from '../design';
import { getTabIcon, MAIN_TAB_LABELS } from './tabConfig';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainNavigator() {
  const insets = useSafeAreaInsets();
  const tabBottom = Math.max(insets.bottom, 8);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          paddingTop: 6,
          paddingBottom: tabBottom,
          height: 52 + tabBottom,
          ...shadows.sm,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ focused, color }) => (
          <Ionicons name={getTabIcon(route.name, focused)} size={22} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: MAIN_TAB_LABELS.Home }} />
      <Tab.Screen name="Plugins" component={PluginsScreen} options={{ tabBarLabel: MAIN_TAB_LABELS.Plugins }} />
      <Tab.Screen name="Services" component={ServicesScreen} options={{ tabBarLabel: MAIN_TAB_LABELS.Services }} />
      <Tab.Screen
        name="ScheduleDemo"
        component={ScheduleDemoScreen}
        options={{ tabBarLabel: MAIN_TAB_LABELS.ScheduleDemo }}
      />
      <Tab.Screen name="Profile" component={ProfileNavigator} options={{ tabBarLabel: MAIN_TAB_LABELS.Profile }} />
    </Tab.Navigator>
  );
}
