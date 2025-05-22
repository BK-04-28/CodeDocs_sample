import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Welcome from './src/Welcome';
import FrontEnd from './src/Frontend';
import BackEnd from './src/Backend';
import Database from './src/Database';
import SystemLanguages from './src/SystemLevel';
import CodeDocs from './src/CodeDocs';
import { Ionicons } from '@expo/vector-icons'; // ← Import icons

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome">
        <Stack.Screen
          name="Welcome"
          component={Welcome}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CodeDocs"
          component={CodeDocs}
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
        <Stack.Screen name="Frontend" component={FrontEnd} />
        <Stack.Screen name="Backend" component={BackEnd} />
        <Stack.Screen name="DataBase" component={Database} />
        <Stack.Screen name="SystemLevel" component={SystemLanguages} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
