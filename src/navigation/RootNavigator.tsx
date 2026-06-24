import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainNavigator } from './MainNavigator';
import { RootStackParamList } from './types';
import { navigationTheme } from './theme';
import { navigationIntegration } from '../config/sentry';
import { PluginDetailScreen } from '../screens/plugins/PluginDetailScreen';
import { TestimonialsScreen } from '../screens/testimonials/TestimonialsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer
      ref={navigationIntegration.registerNavigationContainer}
      theme={navigationTheme}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainNavigator} />
        <Stack.Screen
          name="PluginDetail"
          component={PluginDetailScreen}
          options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
        />
        <Stack.Screen
          name="Testimonials"
          component={TestimonialsScreen}
          options={{ presentation: 'modal', animation: 'slide_from_right' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
