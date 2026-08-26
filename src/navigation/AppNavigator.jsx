/**
 * AppNavigator.jsx
 *
 * Central navigation configuration for CodeDocs.
 *
 * Header Styling:
 *   - Sleek dark slate theme (#0f172a) with crisp white typography
 *   - Native stack navigation with smooth transitions
 */

import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { ROUTES } from '../constants/routes';
import WelcomeScreen from '../screens/WelcomeScreen';
import HomeScreen from '../screens/HomeScreen';
import FrontendScreen from '../screens/FrontendScreen';
import BackendScreen from '../screens/BackendScreen';
import DatabaseScreen from '../screens/DatabaseScreen';
import SystemLevelScreen from '../screens/SystemLevelScreen';
import ExploreDocsScreen from '../screens/ExploreDocsScreen';

const Stack = createNativeStackNavigator();

const customLightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#2563eb',
    background: '#f8fafc',
    card: '#ffffff',
    text: '#0f172a',
    border: '#e2e8f0',
    notification: '#2563eb',
  },
};

const defaultHeaderOptions = {
  headerStyle: {
    backgroundColor: '#ffffff',
  },
  headerTintColor: '#0f172a',
  headerTitleStyle: {
    fontWeight: '800',
    fontSize: 17,
    color: '#0f172a',
  },
  headerShadowVisible: false,
  contentStyle: {
    backgroundColor: '#f8fafc',
  },
  animation: 'slide_from_right',
  animationDuration: 200,
};

export default function AppNavigator() {
  return (
    <NavigationContainer theme={customLightTheme}>
      <Stack.Navigator
        initialRouteName={ROUTES.WELCOME}
        screenOptions={defaultHeaderOptions}
      >
        {/* Welcome — Fullscreen modern landing */}
        <Stack.Screen
          name={ROUTES.WELCOME}
          component={WelcomeScreen}
          options={{ headerShown: false }}
        />

        {/* Home — Main Developer Hub Screen */}
        <Stack.Screen
          name={ROUTES.HOME}
          component={HomeScreen}
          options={{ headerShown: false }}
        />

        {/* Category Screens */}
        <Stack.Screen
          name={ROUTES.FRONTEND}
          component={FrontendScreen}
          options={{ title: 'Front-End Documentation' }}
        />
        <Stack.Screen
          name={ROUTES.BACKEND}
          component={BackendScreen}
          options={{ title: 'Back-End Documentation' }}
        />
        <Stack.Screen
          name={ROUTES.DATABASE}
          component={DatabaseScreen}
          options={{ title: 'Database & SQL References' }}
        />
        <Stack.Screen
          name={ROUTES.SYSTEM_LEVEL}
          component={SystemLevelScreen}
          options={{ title: 'System-Level References' }}
        />
        <Stack.Screen
          name={ROUTES.EXPLORE}
          component={ExploreDocsScreen}
          options={{ title: 'All Documentation' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
