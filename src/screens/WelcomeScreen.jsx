/**
 * WelcomeScreen.jsx
 *
 * Classy Modern Light Theme Welcome Landing for CodeDocs.
 *
 * Features:
 *   - Prominent brand hero emblem with rich Royal Blue gradient & code emblem
 *   - Live preview stack cards (Front-End, Back-End, Database, System)
 *   - Staggered smooth entrance micro-animations
 *   - High-contrast typography with Royal Blue CTA
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  StyleSheet,
  Pressable,
  Dimensions,
  StatusBar,
  ScrollView,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ROUTES } from '../constants/routes';

const { width } = Dimensions.get('window');

const PREVIEW_STACKS = [
  {
    title: 'Front-End',
    guides: '7 Guides',
    icon: 'desktop-outline',
    color: '#0284c7',
    bg: '#e0f2fe',
  },
  {
    title: 'Back-End',
    guides: '7 Guides',
    icon: 'server-outline',
    color: '#7c3aed',
    bg: '#ede9fe',
  },
  {
    title: 'Databases',
    guides: '4 Guides',
    icon: 'layers-outline',
    color: '#059669',
    bg: '#d1fae5',
  },
  {
    title: 'System',
    guides: '2 Guides',
    icon: 'hardware-chip-outline',
    color: '#d97706',
    bg: '#fef3c7',
  },
];

export default function WelcomeScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const pressScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Smooth entrance
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 7,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();

    // Floating logo pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -6,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handlePressIn = () => {
    Animated.spring(pressScale, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(pressScale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  const handleGetStarted = () => {
    navigation.replace(ROUTES.HOME);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.mainWrapper,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* Top Tag */}
          <View style={styles.badge}>
            <Ionicons name="sparkles" size={13} color="#2563eb" style={{ marginRight: 5 }} />
            <Text style={styles.badgeText}>DEVELOPER REFERENCE HUB</Text>
          </View>

          {/* Hero Brand Logo Image */}
          <Animated.View
            style={[
              styles.logoWrapper,
              { transform: [{ translateY: floatAnim }] },
            ]}
          >
            <View style={styles.logoInner}>
              <Image
                source={require('../../assets/Images/Logo.jpg')}
                style={styles.logoImage}
                resizeMode="cover"
              />
            </View>
            <View style={styles.miniDocBadge}>
              <Ionicons name="document-text" size={16} color="#2563eb" />
            </View>
          </Animated.View>

          {/* Heading Typography */}
          <Text style={styles.welcomeSubtitle}>WELCOME TO</Text>
          <View style={styles.titleRow}>
            <Text style={styles.titleCode}>Code</Text>
            <Text style={styles.titleDocs}>Docs</Text>
          </View>
          <Text style={styles.description}>
            Your offline-first reference sheets & cheat sheet library for modern developers.
          </Text>

          {/* Quick Feature Stacks Grid */}
          <View style={styles.stacksGrid}>
            {PREVIEW_STACKS.map((stack) => (
              <View key={stack.title} style={styles.stackCard}>
                <View style={[styles.stackIconBox, { backgroundColor: stack.bg }]}>
                  <Ionicons name={stack.icon} size={20} color={stack.color} />
                </View>
                <Text style={styles.stackTitle}>{stack.title}</Text>
                <Text style={styles.stackGuides}>{stack.guides}</Text>
              </View>
            ))}
          </View>

          {/* Offline Ready Assurance */}
          <View style={styles.offlineBox}>
            <Ionicons name="checkmark-circle" size={18} color="#10b981" />
            <Text style={styles.offlineBoxText}>
              20+ Verified PDF Reference Sheets • 100% Offline
            </Text>
          </View>

          {/* CTA Action Button */}
          <Animated.View
            style={[
              styles.ctaWrapper,
              { transform: [{ scale: pressScale }] },
            ]}
          >
            <Pressable
              style={styles.ctaButton}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              onPress={handleGetStarted}
            >
              <LinearGradient
                colors={['#2563eb', '#1d4ed8']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.ctaGradient}
              >
                <Text style={styles.ctaButtonText}>Get Started</Text>
                <Ionicons name="arrow-forward" size={17} color="#ffffff" style={styles.ctaArrowIcon} />
              </LinearGradient>
            </Pressable>
          </Animated.View>

          <Text style={styles.versionText}>v1.0.0 • React Native & Expo</Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 45,
    paddingBottom: 32,
    alignItems: 'center',
  },
  mainWrapper: {
    width: '100%',
    alignItems: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eff6ff',
    borderColor: '#dbeafe',
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginBottom: 20,
  },
  badgeText: {
    color: '#2563eb',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },

  /* Logo Emblem */
  logoWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#ffffff',
    padding: 4,
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 10,
    marginBottom: 18,
    position: 'relative',
    borderColor: '#e2e8f0',
    borderWidth: 1,
  },
  logoInner: {
    width: '100%',
    height: '100%',
    borderRadius: 56,
    overflow: 'hidden',
    backgroundColor: '#ffffff',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  miniDocBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#dbeafe',
    borderWidth: 2,
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },

  /* Titles */
  welcomeSubtitle: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  titleCode: {
    fontSize: 36,
    fontWeight: '900',
    color: '#0f172a',
    letterSpacing: -0.5,
  },
  titleDocs: {
    fontSize: 36,
    fontWeight: '900',
    color: '#2563eb',
    letterSpacing: -0.5,
    marginLeft: 2,
  },
  description: {
    color: '#64748b',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
    paddingHorizontal: 12,
    marginBottom: 22,
  },

  /* 4 Stacks Preview Grid */
  stacksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    width: '100%',
    marginBottom: 16,
  },
  stackCard: {
    width: (width - 48 - 10) / 2,
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  stackIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  stackTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  stackGuides: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 1,
  },

  /* Offline Assurance Box */
  offlineBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ecfdf5',
    borderColor: '#a7f3d0',
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
    gap: 8,
    width: '100%',
    marginBottom: 22,
  },
  offlineBoxText: {
    color: '#065f46',
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },

  /* CTA */
  ctaWrapper: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 8,
    marginTop: 2,
  },
  ctaButton: {
    width: '100%',
    maxWidth: 320,
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  ctaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    paddingHorizontal: 20,
  },
  ctaButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  ctaArrowIcon: {
    marginLeft: 6,
  },
  versionText: {
    color: '#94a3b8',
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
});
