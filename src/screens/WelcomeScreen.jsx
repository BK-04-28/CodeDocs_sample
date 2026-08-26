/**
 * WelcomeScreen.jsx
 *
 * Ultra-Modern Developer Documentation Hub Welcome Screen for CodeDocs.
 *
 * Visual Features:
 *   - Rich dark glassmorphic gradient background
 *   - Animated glowing logo with float & pulse dynamics
 *   - Staggered entrance animations for badge, headline, feature pills, and CTA
 *   - Premium gradient action button with interactive press feedback
 *   - 100% 60 FPS native driver animations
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
  Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ROUTES } from '../constants/routes';

const { width } = Dimensions.get('window');

const HIGHLIGHT_TAGS = [
  { icon: 'document-text-outline', label: '20+ PDF Guides' },
  { icon: 'cloud-offline-outline', label: '100% Offline' },
  { icon: 'share-social-outline', label: 'Instant Share' },
];

export default function WelcomeScreen({ navigation }) {
  // Animation values
  const fadeHero = useRef(new Animated.Value(0)).current;
  const slideHero = useRef(new Animated.Value(40)).current;
  const scaleLogo = useRef(new Animated.Value(0.8)).current;

  const fadeBadge = useRef(new Animated.Value(0)).current;
  const slideBadge = useRef(new Animated.Value(-20)).current;

  const fadeText = useRef(new Animated.Value(0)).current;
  const slideText = useRef(new Animated.Value(30)).current;

  const fadeTags = useRef(new Animated.Value(0)).current;
  const slideTags = useRef(new Animated.Value(30)).current;

  const fadeButton = useRef(new Animated.Value(0)).current;
  const scaleButton = useRef(new Animated.Value(0.9)).current;
  const pressScale = useRef(new Animated.Value(1)).current;

  // Floating ambient logo loop
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // 1. Staggered Entrance Animations
    Animated.stagger(150, [
      // Top badge drops in
      Animated.parallel([
        Animated.timing(fadeBadge, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.spring(slideBadge, {
          toValue: 0,
          friction: 6,
          tension: 60,
          useNativeDriver: true,
        }),
      ]),
      // Logo scales & fades in
      Animated.parallel([
        Animated.timing(fadeHero, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.spring(scaleLogo, {
          toValue: 1,
          friction: 5,
          tension: 70,
          useNativeDriver: true,
        }),
        Animated.spring(slideHero, {
          toValue: 0,
          friction: 6,
          tension: 60,
          useNativeDriver: true,
        }),
      ]),
      // Typography elements slide up
      Animated.parallel([
        Animated.timing(fadeText, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.spring(slideText, {
          toValue: 0,
          friction: 7,
          tension: 60,
          useNativeDriver: true,
        }),
      ]),
      // Feature pills appear
      Animated.parallel([
        Animated.timing(fadeTags, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(slideTags, {
          toValue: 0,
          friction: 7,
          tension: 60,
          useNativeDriver: true,
        }),
      ]),
      // CTA Button pops in
      Animated.parallel([
        Animated.timing(fadeButton, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(scaleButton, {
          toValue: 1,
          friction: 5,
          tension: 80,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // 2. Continuous ambient floating animation on logo
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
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

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Deep Tech Gradient Background */}
      <LinearGradient
        colors={['#090d16', '#0f172a', '#1e1b4b', '#090d16']}
        locations={[0, 0.35, 0.75, 1]}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Ambient Glow Circles */}
      <View style={styles.glowTop} pointerEvents="none" />
      <View style={styles.glowBottom} pointerEvents="none" />

      <View style={styles.contentWrapper}>
        {/* Top Developer Badge */}
        <Animated.View
          style={[
            styles.badgeContainer,
            {
              opacity: fadeBadge,
              transform: [{ translateY: slideBadge }],
            },
          ]}
        >
          <View style={styles.badge}>
            <Ionicons name="sparkles" size={13} color="#38bdf8" />
            <Text style={styles.badgeText}> DEVELOPER PDF LIBRARY</Text>
          </View>
        </Animated.View>

        {/* Hero Logo with Float and Glow */}
        <Animated.View
          style={[
            styles.heroSection,
            {
              opacity: fadeHero,
              transform: [
                { translateY: Animated.add(slideHero, floatAnim) },
                { scale: scaleLogo },
              ],
            },
          ]}
        >
          <View style={styles.logoOuterRing}>
            <View style={styles.logoInnerCard}>
              <Animated.Image
                source={require('../../assets/Images/Logo.jpg')}
                style={styles.logoImage}
                resizeMode="cover"
              />
              <View style={styles.codeIconOverlay}>
                <Ionicons name="code-slash" size={20} color="#38bdf8" />
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Headline & Subtitle */}
        <Animated.View
          style={[
            styles.textSection,
            {
              opacity: fadeText,
              transform: [{ translateY: slideText }],
            },
          ]}
        >
          <Text style={styles.subGreeting}>YOUR POCKET REFERENCE</Text>
          <Text style={styles.mainTitle}>
            Code<Text style={styles.titleGradient}>Docs</Text>
          </Text>
          <Text style={styles.description}>
            Instant offline reference documentation, syntax guides, and cheat sheets for modern developers.
          </Text>
        </Animated.View>

        {/* Feature Tags / Pills */}
        <Animated.View
          style={[
            styles.tagsContainer,
            {
              opacity: fadeTags,
              transform: [{ translateY: slideTags }],
            },
          ]}
        >
          {HIGHLIGHT_TAGS.map((tag) => (
            <View key={tag.label} style={styles.tagPill}>
              <Ionicons name={tag.icon} size={14} color="#38bdf8" style={styles.tagIcon} />
              <Text style={styles.tagText}>{tag.label}</Text>
            </View>
          ))}
        </Animated.View>
      </View>

      {/* Action Footer */}
      <Animated.View
        style={[
          styles.footer,
          {
            opacity: fadeButton,
            transform: [{ scale: Animated.multiply(scaleButton, pressScale) }],
          },
        ]}
      >
        <Pressable
          onPress={() => navigation.navigate(ROUTES.HOME)}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={styles.ctaButtonWrapper}
        >
          <LinearGradient
            colors={['#0284c7', '#2563eb', '#4f46e5']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.ctaGradient}
          >
            <Text style={styles.ctaText}>Explore Documentation</Text>
            <View style={styles.ctaIconBadge}>
              <Ionicons name="arrow-forward" size={18} color="#ffffff" />
            </View>
          </LinearGradient>
        </Pressable>

        <Text style={styles.versionFootnote}>v1.0.0 • React Native & Expo</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090d16',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 55,
    paddingBottom: 32,
  },
  glowTop: {
    position: 'absolute',
    top: -60,
    left: width / 2 - 120,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
  },
  glowBottom: {
    position: 'absolute',
    bottom: 80,
    right: -40,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: 'rgba(99, 102, 241, 0.15)',
  },
  contentWrapper: {
    alignItems: 'center',
    width: '100%',
  },
  badgeContainer: {
    marginTop: 10,
    marginBottom: 24,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    borderColor: 'rgba(56, 189, 248, 0.3)',
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  badgeText: {
    color: '#38bdf8',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
  },
  logoOuterRing: {
    width: 140,
    height: 140,
    borderRadius: 70,
    padding: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#38bdf8',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 15,
  },
  logoInnerCard: {
    width: '100%',
    height: '100%',
    borderRadius: 66,
    overflow: 'hidden',
    backgroundColor: '#1e293b',
    position: 'relative',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  codeIconOverlay: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: '#0f172a',
    borderRadius: 14,
    padding: 4,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.4)',
  },
  textSection: {
    alignItems: 'center',
    marginTop: 18,
    paddingHorizontal: 10,
  },
  subGreeting: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 4,
  },
  mainTitle: {
    fontSize: 38,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  titleGradient: {
    color: '#38bdf8',
  },
  description: {
    color: '#94a3b8',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 22,
    maxWidth: width * 0.85,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 22,
  },
  tagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.7)',
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  tagIcon: {
    marginRight: 6,
  },
  tagText: {
    color: '#e2e8f0',
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
  },
  ctaButtonWrapper: {
    width: '100%',
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#38bdf8',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
  },
  ctaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 24,
  },
  ctaText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginRight: 10,
  },
  ctaIconBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    padding: 4,
  },
  versionFootnote: {
    color: '#64748b',
    fontSize: 11,
    fontWeight: '500',
    marginTop: 14,
    letterSpacing: 0.5,
  },
});
