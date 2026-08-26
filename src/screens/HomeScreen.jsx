/**
 * HomeScreen.jsx
 *
 * Modern Developer Hub Category Screen for CodeDocs.
 *
 * Features:
 *   - Staggered spring slide-in animations for all 4 category cards
 *   - Interactive card press feedback with micro-scale animations
 *   - Distinctive category icons, document counts, and arrow badges
 *   - Deep tech background with subtle ambient glows
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
  Animated,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ROUTES } from '../constants/routes';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  {
    id: 'frontend',
    title: 'Front-End Stack',
    subtitle: 'HTML, CSS, JS, TS, React, RN, Bootstrap',
    count: '7 Reference PDFs',
    icon: 'desktop-outline',
    gradient: ['#0284c7', '#0369a1'],
    accent: '#38bdf8',
    route: ROUTES.FRONTEND,
  },
  {
    id: 'backend',
    title: 'Back-End Stack',
    subtitle: 'Python, Java, PHP, C#, Express, Node, Mongo',
    count: '7 Reference PDFs',
    icon: 'server-outline',
    gradient: ['#6366f1', '#4338ca'],
    accent: '#a5b4fc',
    route: ROUTES.BACKEND,
  },
  {
    id: 'database',
    title: 'Databases & SQL',
    subtitle: 'DBMS, MySQL, SQL, Oracle Architecture',
    count: '4 Reference PDFs',
    icon: 'layers-outline',
    gradient: ['#0d9488', '#0f766e'],
    accent: '#5eead4',
    route: ROUTES.DATABASE,
  },
  {
    id: 'system',
    title: 'System Programming',
    subtitle: 'C, C++ Low-Level Documentation',
    count: '2 Reference PDFs',
    icon: 'hardware-chip-outline',
    gradient: ['#d97706', '#b45309'],
    accent: '#fde68a',
    route: ROUTES.SYSTEM_LEVEL,
  },
];

export default function HomeScreen({ navigation }) {
  // Staggered slide animations for category cards
  const slideAnims = useRef(CATEGORIES.map(() => new Animated.Value(width))).current;
  const fadeAnims = useRef(CATEGORIES.map(() => new Animated.Value(0))).current;
  const scaleCards = useRef(CATEGORIES.map(() => new Animated.Value(1))).current;

  useEffect(() => {
    const animations = CATEGORIES.map((_, i) =>
      Animated.parallel([
        Animated.spring(slideAnims[i], {
          toValue: 0,
          friction: 7,
          tension: 65,
          delay: i * 120,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnims[i], {
          toValue: 1,
          duration: 400,
          delay: i * 120,
          useNativeDriver: true,
        }),
      ])
    );
    Animated.stagger(80, animations).start();
  }, []);

  const handlePressIn = (index) => {
    Animated.spring(scaleCards[index], {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = (index) => {
    Animated.spring(scaleCards[index], {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />

      {/* Dark Ambient Background */}
      <LinearGradient
        colors={['#090d16', '#0f172a', '#1e293b']}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Top Section Header */}
      <View style={styles.header}>
        <Text style={styles.headerLabel}>LIBRARY CATEGORIES</Text>
        <Text style={styles.headerTitle}>Select a Technology</Text>
        <Text style={styles.headerSubtitle}>
          Browse & download verified developer documentation
        </Text>
      </View>

      {/* Categories List */}
      <View style={styles.cardsContainer}>
        {CATEGORIES.map((cat, index) => (
          <Animated.View
            key={cat.id}
            style={[
              styles.cardAnimatedWrapper,
              {
                opacity: fadeAnims[index],
                transform: [
                  { translateX: slideAnims[index] },
                  { scale: scaleCards[index] },
                ],
              },
            ]}
          >
            <Pressable
              onPress={() => navigation.navigate(cat.route)}
              onPressIn={() => handlePressIn(index)}
              onPressOut={() => handlePressOut(index)}
              style={styles.cardPressable}
            >
              <View style={styles.cardGlass}>
                {/* Left Category Icon */}
                <LinearGradient
                  colors={cat.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.iconCircle}
                >
                  <Ionicons name={cat.icon} size={24} color="#ffffff" />
                </LinearGradient>

                {/* Center Content */}
                <View style={styles.cardBody}>
                  <Text style={styles.cardTitle}>{cat.title}</Text>
                  <Text style={styles.cardSubtitle} numberOfLines={1}>
                    {cat.subtitle}
                  </Text>
                  <View style={styles.badgeRow}>
                    <View style={[styles.countBadge, { borderColor: cat.accent }]}>
                      <Text style={[styles.countText, { color: cat.accent }]}>
                        {cat.count}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Right Arrow Chevron */}
                <View style={styles.arrowContainer}>
                  <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
                </View>
              </View>
            </Pressable>
          </Animated.View>
        ))}
      </View>

      {/* Footer Info */}
      <View style={styles.footer}>
        <Ionicons name="shield-checkmark-outline" size={14} color="#38bdf8" />
        <Text style={styles.footerText}>
          Offline PDF Cache Ready • Instant Native Sharing
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090d16',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  headerLabel: {
    color: '#38bdf8',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    color: '#94a3b8',
    fontSize: 13,
    marginTop: 4,
  },
  cardsContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 14,
  },
  cardAnimatedWrapper: {
    width: '100%',
  },
  cardPressable: {
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
  cardGlass: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  cardBody: {
    flex: 1,
    justifyContent: 'center',
  },
  cardTitle: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 3,
  },
  cardSubtitle: {
    color: '#94a3b8',
    fontSize: 12,
    marginBottom: 6,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 2,
    paddingHorizontal: 8,
  },
  countText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  arrowContainer: {
    paddingLeft: 10,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingTop: 8,
  },
  footerText: {
    color: '#64748b',
    fontSize: 11,
    fontWeight: '500',
  },
});
