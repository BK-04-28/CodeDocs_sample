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
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { ROUTES } from '../constants/routes';
import WelcomeScreen from '../screens/WelcomeScreen';
import HomeScreen from '../screens/HomeScreen';
import FrontendScreen from '../screens/FrontendScreen';
import BackendScreen from '../screens/BackendScreen';
import DatabaseScreen from '../screens/DatabaseScreen';
import SystemLevelScreen from '../screens/SystemLevelScreen';

const Stack = createNativeStackNavigator();

const defaultHeaderOptions = {
  headerStyle: {
    backgroundColor: '#0f172a',
  },
  headerTintColor: '#ffffff',
  headerTitleStyle: {
    fontWeight: '800',
    fontSize: 18,
  },
  headerShadowVisible: false,
};

export default function AppNavigator() {
  return (
    <NavigationContainer>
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

        {/* Home — Category Selection */}
        <Stack.Screen
          name={ROUTES.HOME}
          component={HomeScreen}
          options={{
            title: 'CodeDocs',
            headerRight: () => (
              <Ionicons
                name="code-slash-outline"
                size={22}
                color="#38bdf8"
                style={{ marginRight: 8 }}
              />
            ),
          }}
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
      </Stack.Navigator>
    </NavigationContainer>
  );
}
