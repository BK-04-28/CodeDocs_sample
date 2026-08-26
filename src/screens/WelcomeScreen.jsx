/**
 * WelcomeScreen.jsx
 *
 * The first screen users see when they open CodeDocs.
 * Displays the app logo with a spring scale-in animation,
 * the app title, and a "Get Started!" button that navigates
 * to the Home (category selection) screen.
 *
 * ANIMATION:
 *   - Animated.spring on the logo image scales from 0 → 1
 *   - useNativeDriver: true keeps animation on the UI thread (smooth)
 *
 * NAVIGATION:
 *   - Receives `navigation` prop automatically from React Navigation
 *   - Navigates to ROUTES.HOME on button press
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet, TouchableOpacity } from 'react-native';
import { ROUTES } from '../constants/routes';

export default function WelcomeScreen({ navigation }) {
  // Animated value starts at 0 (invisible/tiny) and springs to 1 (full size)
  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      tension: 70,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Animated.Image
          source={require('../../assets/Images/Logo.jpg')}
          style={[styles.image, { transform: [{ scale: scaleAnim }] }]}
        />

        <Text style={styles.title}>
          <Text style={styles.name}>Welcome to </Text>
          <Text style={styles.brand}>CodeDocs</Text>
        </Text>
      </View>

      <TouchableOpacity
        style={styles.customButton}
        onPress={() => navigation.navigate(ROUTES.HOME)}
      >
        <Text style={styles.buttonText}>Get Started!</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'space-between',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    marginTop: 50,
  },
  image: {
    width: 150,
    height: 200,
    marginTop: '35%',
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginTop: 10,
  },
  name: {
    color: 'black',
    fontWeight: 'bold',
  },
  brand: {
    color: 'blue',
    fontWeight: 'bold',
  },
  customButton: {
    backgroundColor: '#28a745',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    width: '100%',
    marginBottom: '10%',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
