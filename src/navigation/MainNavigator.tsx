import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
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

const TAB_BAR_HEIGHT = 62;
const TAB_HORIZONTAL = 16;

export function MainNavigator() {
  const insets = useSafeAreaInsets();
  const tabBottom = Math.max(insets.bottom, 10);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarBackground: () =>
          Platform.OS === 'ios' ? (
            <BlurView intensity={80} tint="light" style={StyleSheet.absoluteFill} />
          ) : undefined,
        tabBarStyle: {
          position: 'absolute',
          left: TAB_HORIZONTAL,
          right: TAB_HORIZONTAL,
          bottom: tabBottom,
          height: TAB_BAR_HEIGHT,
          paddingTop: 8,
          paddingBottom: 8,
          borderRadius: 22,
          borderTopWidth: 0,
          backgroundColor: Platform.OS === 'ios' ? 'rgba(255,255,255,0.82)' : colors.surface,
          ...shadows.tabBar,
        },
        tabBarItemStyle: { paddingVertical: 2 },
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600', marginTop: 2 },
        tabBarIcon: ({ focused, color }) => (
          <Ionicons name={getTabIcon(route.name, focused)} size={focused ? 24 : 22} color={color} />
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
