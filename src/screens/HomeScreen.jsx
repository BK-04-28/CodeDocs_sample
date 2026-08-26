/**
 * HomeScreen.jsx
 *
 * The main category selection screen of CodeDocs.
 * Displays four animated buttons that navigate to the
 * corresponding PDF category screen.
 *
 * WHY "HomeScreen"?
 *   This file was previously named CodeDocs.jsx, but its actual
 *   role is to be the home/menu screen of the app. Naming it
 *   HomeScreen.jsx reflects its true responsibility.
 *   The navigation route name remains "CodeDocs" (unchanged).
 *
 * ANIMATION:
 *   - Each category button slides in from the left using Animated.stagger
 *   - stagger(200, animations) means each button animates 200ms after the previous
 *
 * LAYOUT:
 *   - ImageBackground with a LinearGradient overlay for visual depth
 *   - 4 Pressable buttons rendered from the buttonData array
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ROUTES } from '../constants/routes';

const { width, height } = Dimensions.get('window');

// Category button configuration — label shown to user + route to navigate to
const buttonData = [
  { label: 'Front-End Languages', route: ROUTES.FRONTEND },
  { label: 'Back-End Languages', route: ROUTES.BACKEND },
  { label: 'Database Languages', route: ROUTES.DATABASE },
  { label: 'System-Level Languages', route: ROUTES.SYSTEM_LEVEL },
];

export default function HomeScreen({ navigation }) {
  // One Animated.Value per button — starts off-screen to the left
  const slideAnims = [
    useRef(new Animated.Value(-width)).current,
    useRef(new Animated.Value(-width)).current,
    useRef(new Animated.Value(-width)).current,
    useRef(new Animated.Value(-width)).current,
  ];

  useEffect(() => {
    // Each button slides to x=0 (its natural position) with a 200ms stagger
    const animations = slideAnims.map((anim) =>
      Animated.timing(anim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      })
    );
    Animated.stagger(200, animations).start();
  }, []);

  return (
    <ImageBackground
      source={require('../../assets/Images/background.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Semi-transparent gradient overlay for readability */}
      <LinearGradient
        colors={['#ffffff', '#a1c4fd']}
        style={styles.overlay}
      />

      <View style={styles.container}>
        {buttonData.map((btn, index) => (
          <Animated.View
            key={btn.label}
            style={{
              transform: [{ translateX: slideAnims[index] }],
              marginVertical: 12,
            }}
          >
            <Pressable onPress={() => navigation.navigate(btn.route)}>
              <LinearGradient
                colors={['#232526', '#414345']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradient}
              >
                <Text style={styles.boxText}>{btn.label}</Text>
              </LinearGradient>
            </Pressable>
          </Animated.View>
        ))}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width,
    height,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    paddingHorizontal: 20,
  },
  gradient: {
    width: width * 0.8,
    paddingVertical: 22,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 10,
  },
  boxText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
});
