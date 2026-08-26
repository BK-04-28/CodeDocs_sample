/**
 * AppNavigator.jsx
 *
 * Central navigation configuration for CodeDocs.
 *
 * WHY SEPARATE FROM App.js?
 *   App.js is the application entry point — it should only be
 *   responsible for rendering the root of the app.
 *   Navigation configuration (which screens exist, header styles,
 *   initial route) belongs in a dedicated navigation file.
 *   This keeps App.js clean and makes navigation easy to find and modify.
 *
 * NAVIGATOR TYPE:
 *   createNativeStackNavigator — uses native platform navigation
 *   primitives (UINavigationController on iOS, Fragment on Android)
 *   for the best performance and native feel.
 *
 * SCREENS:
 *   Welcome      → WelcomeScreen  (no header — full custom UI)
 *   CodeDocs     → HomeScreen     (styled header with app title + icon)
 *   Frontend     → FrontendScreen (default header)
 *   Backend      → BackendScreen  (default header)
 *   DataBase     → DatabaseScreen (default header)
 *   SystemLevel  → SystemLevelScreen (default header)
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

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={ROUTES.WELCOME}>

        {/* Welcome — no header, full custom layout */}
        <Stack.Screen
          name={ROUTES.WELCOME}
          component={WelcomeScreen}
          options={{ headerShown: false }}
        />

        {/* Home — styled header with CodeDocs branding and icon */}
        <Stack.Screen
          name={ROUTES.HOME}
          component={HomeScreen}
          options={({ navigation }) => ({
            title: 'CodeDocs',
            headerStyle: {
              backgroundColor: '#2b5876',
            },
            headerTintColor: 'white',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            headerRight: () => (
              <Ionicons
                name="code-slash-outline"
                size={24}
                color="white"
                style={{ marginRight: 15 }}
              />
            ),
          })}
        />

        {/* Category Screens — default header style */}
        <Stack.Screen name={ROUTES.FRONTEND} component={FrontendScreen} />
        <Stack.Screen name={ROUTES.BACKEND} component={BackendScreen} />
        <Stack.Screen name={ROUTES.DATABASE} component={DatabaseScreen} />
        <Stack.Screen name={ROUTES.SYSTEM_LEVEL} component={SystemLevelScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
