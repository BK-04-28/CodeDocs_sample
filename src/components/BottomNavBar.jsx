/**
 * BottomNavBar.jsx
 *
 * Classy Modern Light Theme Bottom Navigation Bar for CodeDocs.
 *
 * Smooth Animation Tuning:
 *   - Calibrated medium-speed natural spring glide across tabs (zero harsh snapping)
 *   - Subtle gentle breathing scale effect (no abrupt twitching)
 *   - Zero layout shift during transitions
 */

import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
  Animated,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ROUTES } from '../constants/routes';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const NAV_WIDTH = Math.min(SCREEN_WIDTH, 480);
const TAB_COUNT = 5;
const TAB_WIDTH = NAV_WIDTH / TAB_COUNT;
const CIRCLE_SIZE = 52;

const TABS = [
  {
    key: 'Home',
    label: 'Home',
    iconActive: 'home',
    iconInactive: 'home-outline',
    route: ROUTES.HOME,
  },
  {
    key: 'Search',
    label: 'Search',
    iconActive: 'search',
    iconInactive: 'search-outline',
    route: ROUTES.EXPLORE,
  },
  {
    key: 'Docs',
    label: 'Docs',
    iconActive: 'code-slash',
    iconInactive: 'code-slash-outline',
    route: ROUTES.EXPLORE,
  },
  {
    key: 'Stacks',
    label: 'Stacks',
    iconActive: 'layers',
    iconInactive: 'layers-outline',
    route: ROUTES.EXPLORE,
  },
  {
    key: 'About',
    label: 'About',
    iconActive: 'person',
    iconInactive: 'person-outline',
    route: null,
  },
];

export default function BottomNavBar({
  activeTab = 'Home',
  navigation,
  onTabChange,
  onOpenAbout,
  onFocusSearch,
  onSelectStacks,
}) {
  const insets = useSafeAreaInsets();

  const activeIndex = Math.max(
    0,
    TABS.findIndex((t) => t.key.toLowerCase() === (activeTab || 'Home').toLowerCase())
  );

  const initialX = activeIndex * TAB_WIDTH + (TAB_WIDTH - CIRCLE_SIZE) / 2;
  const indicatorX = useRef(new Animated.Value(initialX)).current;
  const bubbleScale = useRef(new Animated.Value(1)).current;
  const tabScales = useRef(TABS.map(() => new Animated.Value(1))).current;

  // Silky smooth medium-speed glide
  useEffect(() => {
    const targetX = activeIndex * TAB_WIDTH + (TAB_WIDTH - CIRCLE_SIZE) / 2;

    Animated.parallel([
      Animated.spring(indicatorX, {
        toValue: targetX,
        friction: 9,
        tension: 38,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.timing(bubbleScale, {
          toValue: 1.05,
          duration: 140,
          useNativeDriver: true,
        }),
        Animated.spring(bubbleScale, {
          toValue: 1,
          friction: 6,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [activeIndex]);

  const handleTabPress = (tab, index) => {
    // Gentle tap bounce
    Animated.sequence([
      Animated.spring(tabScales[index], {
        toValue: 0.92,
        friction: 5,
        useNativeDriver: true,
      }),
      Animated.spring(tabScales[index], {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();

    if (tab.key === 'About') {
      if (onOpenAbout) onOpenAbout();
      return;
    }

    if (onTabChange) {
      onTabChange(tab.key);
      return;
    }

    if (tab.key === 'Search') {
      if (onFocusSearch) {
        onFocusSearch();
      } else if (navigation) {
        navigation.navigate(ROUTES.EXPLORE);
      }
      return;
    }

    if (tab.key === 'Stacks') {
      if (onSelectStacks) {
        onSelectStacks();
      } else if (navigation) {
        navigation.navigate(ROUTES.EXPLORE);
      }
      return;
    }

    if (tab.route && navigation) {
      navigation.navigate(tab.route);
    }
  };

  return (
    <View
      style={[
        styles.fixedContainer,
        {
          paddingBottom: Math.max(insets.bottom, 10),
        },
      ]}
      pointerEvents="box-none"
    >
      {/* Solid Opaque White Backdrop */}
      <View style={styles.solidBackdrop} />

      <View style={styles.navBar}>
        {/* Top Subtle Border */}
        <View style={styles.topBorderLine} />

        {/* Sliding Elevated Indicator Bubble in Royal Blue */}
        <Animated.View
          style={[
            styles.elevatedBubbleWrapper,
            {
              transform: [
                { translateX: indicatorX },
                { scale: bubbleScale },
              ],
            },
          ]}
          pointerEvents="none"
        >
          <View style={styles.bubbleOuterRing}>
            <LinearGradient
              colors={['#3b82f6', '#2563eb', '#1d4ed8']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.bubbleGradient}
            >
              <Ionicons
                name={TABS[activeIndex]?.iconActive || 'code-slash'}
                size={24}
                color="#ffffff"
              />
            </LinearGradient>
          </View>
        </Animated.View>

        {/* Tab Items Row */}
        <View style={styles.tabsRow}>
          {TABS.map((tab, index) => {
            const isActive = index === activeIndex;

            return (
              <Pressable
                key={tab.key}
                style={styles.tabButton}
                onPress={() => handleTabPress(tab, index)}
                hitSlop={6}
              >
                <Animated.View
                  style={[
                    styles.tabInner,
                    { transform: [{ scale: tabScales[index] }] },
                  ]}
                >
                  <View style={styles.tabIconPlaceholder}>
                    <Ionicons
                      name={isActive ? tab.iconActive : tab.iconInactive}
                      size={21}
                      color={isActive ? 'transparent' : '#94a3b8'}
                    />
                  </View>

                  <Text
                    style={[
                      styles.tabLabel,
                      isActive && styles.tabLabelActive,
                    ]}
                    numberOfLines={1}
                  >
                    {tab.label}
                  </Text>
                </Animated.View>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fixedContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    alignItems: 'center',
    zIndex: 9999,
    elevation: 30,
    backgroundColor: '#ffffff',
  },
  solidBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#ffffff',
  },
  navBar: {
    width: NAV_WIDTH,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    position: 'relative',
    overflow: 'visible',
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 16,
  },
  topBorderLine: {
    height: 1,
    backgroundColor: '#e2e8f0',
    width: '100%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  /* Elevated Circular Bubble */
  elevatedBubbleWrapper: {
    position: 'absolute',
    top: -22,
    left: 0,
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
  },
  bubbleOuterRing: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    padding: 3,
    backgroundColor: '#ffffff',
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 10,
  },
  bubbleGradient: {
    flex: 1,
    borderRadius: (CIRCLE_SIZE - 6) / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Tab Buttons */
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    paddingBottom: 6,
    width: '100%',
  },
  tabButton: {
    width: TAB_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconPlaceholder: {
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748b',
    letterSpacing: 0.2,
  },
  tabLabelActive: {
    color: '#2563eb',
    fontWeight: '800',
  },
});
