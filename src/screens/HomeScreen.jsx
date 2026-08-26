/**
 * HomeScreen.jsx
 *
 * Classy Modern Developer Hub & Unified Navigation Shell for CodeDocs.
 *
 * Fixed Persistent Navigation System:
 *   - The BottomNavBar is permanently mounted at the root level and NEVER scrolls or reloads.
 *   - The Royal Blue elevated circular indicator smoothly slides across the tabs (Home, Search, Docs, Stacks, About).
 *
 * 5 Distinct Functional Tabs:
 *   1. Home    — Dashboard with greeting, stats, continue reading, 2x2 grid & CTA
 *   2. Search  — Instant search & filter across all 20+ documentation guides
 *   3. Docs    — Complete reference sheet catalog grouped by development layer
 *   4. Stacks  — Dedicated 4-Stack Interactive Explorer (Frontend, Backend, Database, System)
 *   5. About   — Modal with offline status, version info, and details
 */

import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Dimensions,
  Animated,
  StatusBar,
  ScrollView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ROUTES } from '../constants/routes';

import frontendData from '../data/frontendData';
import backendData from '../data/backendData';
import databaseData from '../data/databaseData';
import systemLevelData from '../data/systemLevelData';
import usePdfActions from '../hooks/usePdfActions';
import PdfCard from '../components/PdfCard';
import BottomNavBar from '../components/BottomNavBar';
import AboutModal from '../components/AboutModal';

const { width } = Dimensions.get('window');

// 2x2 Grid Categories for Home Dashboard
const HOME_CATEGORIES = [
  {
    id: 'javascript',
    title: 'JavaScript',
    subtitle: 'ES6+, DOM & async',
    iconName: 'logo-javascript',
    brandColor: '#ca8a04',
    bgColor: '#fef9c3',
    stackKey: 'FRONTEND',
  },
  {
    id: 'java',
    title: 'Java',
    subtitle: 'OOP, JVM & enterprise',
    iconName: 'cafe',
    brandColor: '#ea580c',
    bgColor: '#ffedd5',
    stackKey: 'BACKEND',
  },
  {
    id: 'python',
    title: 'Python',
    subtitle: 'Syntax, OOP & APIs',
    iconName: 'logo-python',
    brandColor: '#0284c7',
    bgColor: '#e0f2fe',
    stackKey: 'BACKEND',
  },
  {
    id: 'nodejs',
    title: 'Node.js',
    subtitle: 'Express, REST & server',
    iconName: 'logo-nodejs',
    brandColor: '#16a34a',
    bgColor: '#dcfce7',
    stackKey: 'BACKEND',
  },
];

// 4 Tech Stacks for Dedicated Stacks Explorer Tab
const TECH_STACKS = [
  {
    key: 'FRONTEND',
    title: 'Front-End Stack',
    shortLabel: 'Front-End',
    description: 'Client-side UI, mobile frameworks, styling & reactive web architectures',
    icon: 'desktop-outline',
    accentColor: '#0284c7',
    bgColor: '#e0f2fe',
    data: frontendData,
  },
  {
    key: 'BACKEND',
    title: 'Back-End Stack',
    shortLabel: 'Back-End',
    description: 'Server runtimes, REST APIs, OOP architectures & backend engines',
    icon: 'server-outline',
    accentColor: '#7c3aed',
    bgColor: '#ede9fe',
    data: backendData,
  },
  {
    key: 'DATABASE',
    title: 'Databases & SQL',
    shortLabel: 'Databases',
    description: 'Relational DBMS, SQL queries, normalization, indexing & storage',
    icon: 'layers-outline',
    accentColor: '#059669',
    bgColor: '#d1fae5',
    data: databaseData,
  },
  {
    key: 'SYSTEM',
    title: 'System Programming',
    shortLabel: 'System',
    description: 'Low-level memory management, pointers, compilers & OS interfaces',
    icon: 'hardware-chip-outline',
    accentColor: '#d97706',
    bgColor: '#fef3c7',
    data: systemLevelData,
  },
];

// Unified catalog of all searchable PDF documents
const ALL_DOCUMENTS = [
  ...Object.entries(frontendData).map(([title, asset]) => ({
    id: `frontend-${title}`,
    title,
    asset,
    category: 'Front-End Stack',
    stackKey: 'FRONTEND',
    badgeColor: '#2563eb',
  })),
  ...Object.entries(backendData).map(([title, asset]) => ({
    id: `backend-${title}`,
    title,
    asset,
    category: 'Back-End Stack',
    stackKey: 'BACKEND',
    badgeColor: '#7c3aed',
  })),
  ...Object.entries(databaseData).map(([title, asset]) => ({
    id: `database-${title}`,
    title,
    asset,
    category: 'Database & SQL',
    stackKey: 'DATABASE',
    badgeColor: '#059669',
  })),
  ...Object.entries(systemLevelData).map(([title, asset]) => ({
    id: `system-${title}`,
    title,
    asset,
    category: 'System Programming',
    stackKey: 'SYSTEM',
    badgeColor: '#d97706',
  })),
];

const SEARCH_SUGGESTIONS = ['React', 'Python', 'SQL', 'Java', 'JavaScript', 'Node', 'HTML', 'C++'];

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  // Root Navigation Tab State: 'Home' | 'Search' | 'Docs' | 'Stacks' | 'About'
  const [activeTab, setActiveTab] = useState('Home');

  // Search States
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Docs Category Filter
  const [docsCategory, setDocsCategory] = useState('ALL');

  // Stacks Active Stack
  const [selectedStackKey, setSelectedStackKey] = useState('FRONTEND');

  // About Modal
  const [aboutVisible, setAboutVisible] = useState(false);

  // Refs
  const searchInputRef = useRef(null);
  const scrollViewRef = useRef(null);

  // PDF Actions
  const { loadingFile, sharingFile, handleDownload, handleShare } = usePdfActions();

  // Animations
  const animFade = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0.64)).current;
  const continueScale = useRef(new Animated.Value(1)).current;
  const ctaScale = useRef(new Animated.Value(1)).current;

  // Handle Tab Transition with instant rock-solid zero-blink switch
  const handleTabChange = (newTab) => {
    if (newTab === 'About') {
      setAboutVisible(true);
      return;
    }

    if (newTab === activeTab) {
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
      return;
    }

    setActiveTab(newTab);
    scrollViewRef.current?.scrollTo({ y: 0, animated: false });

    if (newTab === 'Search') {
      setTimeout(() => searchInputRef.current?.focus(), 120);
    }
  };

  const handlePressIn = (animatedValue) => {
    Animated.spring(animatedValue, { toValue: 0.96, useNativeDriver: true }).start();
  };

  const handlePressOut = (animatedValue) => {
    Animated.spring(animatedValue, { toValue: 1, friction: 4, tension: 80, useNativeDriver: true }).start();
  };

  // Filtered documents for Search tab
  const filteredDocs = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return ALL_DOCUMENTS;
    return ALL_DOCUMENTS.filter(
      (doc) =>
        doc.title.toLowerCase().includes(query) ||
        doc.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // Docs tab sections
  const docsSections = useMemo(() => {
    const active =
      docsCategory === 'ALL'
        ? TECH_STACKS
        : TECH_STACKS.filter((s) => s.key === docsCategory);

    return active.map((cat) => ({
      ...cat,
      items: Object.entries(cat.data),
    }));
  }, [docsCategory]);

  // Selected Stack data for Stacks tab
  const currentStack = useMemo(() => {
    return TECH_STACKS.find((s) => s.key === selectedStackKey) || TECH_STACKS[0];
  }, [selectedStackKey]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

      {/* Main Content Area */}
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: Math.max(insets.top, 20) + 8,
            paddingBottom: Math.max(insets.bottom, 20) + 95,
          },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.tabContentWrapper}>
          {/* ========================================================
              VIEW 1: HOME TAB DASHBOARD
             ======================================================== */}
          {activeTab === 'Home' && (
            <View style={styles.tabView}>
              {/* Status Row */}
              <View style={styles.statusRow}>
                <View style={styles.offlinePill}>
                  <View style={styles.statusDotOuter}>
                    <View style={styles.statusDotInner} />
                  </View>
                  <Text style={styles.offlineText}>offline ready</Text>
                </View>

                <Pressable
                  style={styles.avatarCircle}
                  onPress={() => navigation.navigate(ROUTES.WELCOME)}
                >
                  <Ionicons name="person" size={17} color="#2563eb" />
                </Pressable>
              </View>

              {/* Greeting Header */}
              <View style={styles.headerSection}>
                <Text style={styles.greetingText}>Welcome back</Text>
                <View style={styles.titleRow}>
                  <Text style={styles.titleCode}>Code</Text>
                  <Text style={styles.titleDocs}>Docs</Text>
                </View>
              </View>

              {/* Quick Search Bar */}
              <Pressable
                style={styles.searchBar}
                onPress={() => handleTabChange('Search')}
              >
                <Ionicons name="search-outline" size={19} color="#2563eb" style={styles.searchIcon} />
                <Text style={styles.searchPlaceholderText}>
                  search react hooks, expo api, java, sql...
                </Text>
              </Pressable>

              {/* Two Stat Cards */}
              <View style={styles.statsRow}>
                <View style={styles.statCard}>
                  <View style={[styles.statIconBadge, { backgroundColor: '#eff6ff', borderColor: '#dbeafe' }]}>
                    <Ionicons name="document-text" size={20} color="#2563eb" />
                  </View>
                  <Text style={styles.statValue}>20</Text>
                  <Text style={styles.statLabel}>PDF guides</Text>
                </View>

                <View style={styles.statCard}>
                  <View style={[styles.statIconBadge, { backgroundColor: '#ecfdf5', borderColor: '#a7f3d0' }]}>
                    <Ionicons name="cloud-done" size={20} color="#10b981" />
                  </View>
                  <Text style={styles.statValue}>100%</Text>
                  <Text style={styles.statLabel}>offline access</Text>
                </View>
              </View>

              {/* Continue Reading Section */}
              <View style={styles.sectionContainer}>
                <View style={styles.sectionHeaderRow}>
                  <Text style={styles.sectionTitle}>Continue Reading</Text>
                  <Pressable onPress={() => handleTabChange('Docs')} hitSlop={8}>
                    <Text style={styles.sectionActionText}>resume</Text>
                  </Pressable>
                </View>

                <Animated.View style={{ transform: [{ scale: continueScale }] }}>
                  <Pressable
                    style={styles.continueCard}
                    onPressIn={() => handlePressIn(continueScale)}
                    onPressOut={() => handlePressOut(continueScale)}
                    onPress={() => {
                      setSelectedStackKey('FRONTEND');
                      handleTabChange('Stacks');
                    }}
                  >
                    <View style={styles.continueTopRow}>
                      <View style={styles.reactIconCircle}>
                        <Ionicons name="logo-react" size={24} color="#0284c7" />
                      </View>
                      <View style={styles.continueInfo}>
                        <Text style={styles.continueTitle}>React Native Gestures</Text>
                        <Text style={styles.continueSubtitle}>
                          PanResponder, gesture-handler & hooks
                        </Text>
                      </View>
                      <View style={styles.progressPercentBadge}>
                        <Text style={styles.progressPercentText}>64%</Text>
                      </View>
                    </View>

                    <View style={styles.progressBarTrack}>
                      <View style={[styles.progressBarFill, { width: '64%' }]} />
                    </View>
                  </Pressable>
                </Animated.View>
              </View>

              {/* 2x2 Grid of Categories */}
              <View style={styles.sectionContainer}>
                <View style={styles.sectionHeaderRow}>
                  <Text style={styles.sectionTitle}>Categories</Text>
                  <Pressable onPress={() => handleTabChange('Stacks')} hitSlop={8}>
                    <Text style={styles.sectionActionText}>view all</Text>
                  </Pressable>
                </View>

                <View style={styles.gridContainer}>
                  {HOME_CATEGORIES.map((item) => (
                    <Pressable
                      key={item.id}
                      style={styles.categoryCard}
                      onPress={() => {
                        setSelectedStackKey(item.stackKey);
                        handleTabChange('Stacks');
                      }}
                    >
                      <View style={[styles.categoryIconCircle, { backgroundColor: item.bgColor }]}>
                        <Ionicons name={item.iconName} size={22} color={item.brandColor} />
                      </View>
                      <Text style={styles.categoryTitle}>{item.title}</Text>
                      <Text style={styles.categorySubtitle}>{item.subtitle}</Text>
                      <View style={styles.categoryFooter}>
                        <Text style={styles.categoryExploreText}>Explore</Text>
                        <Ionicons name="arrow-forward" size={12} color="#2563eb" style={{ marginLeft: 2 }} />
                      </View>
                    </Pressable>
                  ))}
                </View>
              </View>

              {/* Explore Documentation CTA */}
              <View style={styles.ctaSection}>
                <Pressable
                  style={styles.ctaButton}
                  onPressIn={() => handlePressIn(ctaScale)}
                  onPressOut={() => handlePressOut(ctaScale)}
                  onPress={() => handleTabChange('Docs')}
                >
                  <LinearGradient
                    colors={['#2563eb', '#1d4ed8']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.ctaGradient}
                  >
                    <Text style={styles.ctaButtonText}>Explore Documentation</Text>
                    <View style={styles.ctaArrowCircle}>
                      <Ionicons name="arrow-forward" size={16} color="#ffffff" />
                    </View>
                  </LinearGradient>
                </Pressable>
              </View>
            </View>
          )}

          {/* ========================================================
              VIEW 2: SEARCH & FILTER TAB
             ======================================================== */}
          {activeTab === 'Search' && (
            <View style={styles.tabView}>
              <Text style={styles.tabHeaderLabel}>INSTANT FINDER</Text>
              <Text style={styles.tabHeaderTitle}>Search Documentation</Text>
              <Text style={styles.tabHeaderSubtitle}>
                Type keywords to filter across all 20+ reference cheat sheets
              </Text>

              {/* Interactive Search Bar */}
              <View style={[styles.searchBar, isSearchFocused && styles.searchBarFocused]}>
                <Ionicons
                  name="search-outline"
                  size={19}
                  color={isSearchFocused ? "#2563eb" : "#94a3b8"}
                  style={styles.searchIcon}
                />
                <TextInput
                  ref={searchInputRef}
                  style={styles.searchInput}
                  placeholder="search react, python, sql, java, c++..."
                  placeholderTextColor="#94a3b8"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  autoCapitalize="none"
                  autoCorrect={false}
                  underlineColorAndroid="transparent"
                />
                {searchQuery.length > 0 && (
                  <Pressable onPress={() => setSearchQuery('')} hitSlop={10} style={styles.searchClearBtn}>
                    <Ionicons name="close-circle" size={19} color="#94a3b8" />
                  </Pressable>
                )}
              </View>

              {/* Quick Suggestion Pills */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.suggestionsRow}>
                {SEARCH_SUGGESTIONS.map((tag) => (
                  <Pressable
                    key={tag}
                    style={[styles.suggestPill, searchQuery.toLowerCase() === tag.toLowerCase() && styles.suggestPillActive]}
                    onPress={() => setSearchQuery(tag)}
                  >
                    <Text style={[styles.suggestPillText, searchQuery.toLowerCase() === tag.toLowerCase() && styles.suggestPillTextActive]}>
                      {tag}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>

              {/* Search Results Count */}
              <View style={styles.counterRow}>
                <Text style={styles.counterText}>
                  Found <Text style={{ color: '#2563eb', fontWeight: '700' }}>{filteredDocs.length}</Text> matching guides
                </Text>
              </View>

              {/* Filtered Cards List */}
              {filteredDocs.length > 0 ? (
                <View style={styles.cardsList}>
                  {filteredDocs.map((item) => (
                    <PdfCard
                      key={item.id}
                      title={item.title}
                      asset={item.asset}
                      fadeAnim={new Animated.Value(1)}
                      translateAnim={new Animated.Value(0)}
                      loadingFile={loadingFile}
                      sharingFile={sharingFile}
                      onDownload={handleDownload}
                      onShare={handleShare}
                    />
                  ))}
                </View>
              ) : (
                <View style={styles.emptyBox}>
                  <Ionicons name="search-outline" size={44} color="#cbd5e1" />
                  <Text style={styles.emptyTitle}>No matching documentation</Text>
                  <Text style={styles.emptySubtitle}>Try searching with another keyword like "React" or "SQL"</Text>
                  <Pressable style={styles.resetBtn} onPress={() => setSearchQuery('')}>
                    <Text style={styles.resetBtnText}>Clear Search</Text>
                  </Pressable>
                </View>
              )}
            </View>
          )}

          {/* ========================================================
              VIEW 3: COMPLETE DOCS CATALOG TAB
             ======================================================== */}
          {activeTab === 'Docs' && (
            <View style={styles.tabView}>
              <Text style={styles.tabHeaderLabel}>COMPLETE CATALOG</Text>
              <Text style={styles.tabHeaderTitle}>All Documentation</Text>
              <Text style={styles.tabHeaderSubtitle}>
                Browse 20+ verified reference sheets across all development layers
              </Text>

              {/* Category Filter Pills */}
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pillsContainer}>
                {[{ key: 'ALL', label: 'All', icon: 'grid-outline' }, ...TECH_STACKS.map((s) => ({ key: s.key, label: s.shortLabel, icon: s.icon }))].map((cat) => {
                  const isSelected = docsCategory === cat.key;
                  return (
                    <Pressable
                      key={cat.key}
                      onPress={() => setDocsCategory(cat.key)}
                      style={[styles.filterPill, isSelected && styles.filterPillSelected]}
                    >
                      <Ionicons name={cat.icon} size={14} color={isSelected ? '#ffffff' : '#64748b'} style={{ marginRight: 5 }} />
                      <Text style={[styles.filterPillText, isSelected && styles.filterPillTextSelected]}>
                        {cat.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>

              {/* Grouped Documentation Sections */}
              {docsSections.map((section) => (
                <View key={section.key} style={styles.sectionBlock}>
                  <View style={styles.sectionHeader}>
                    <View style={[styles.sectionIconBadge, { backgroundColor: section.bgColor }]}>
                      <Ionicons name={section.icon} size={18} color={section.accentColor} />
                    </View>
                    <View style={styles.sectionHeaderText}>
                      <Text style={styles.sectionTitle}>{section.title}</Text>
                      <Text style={styles.sectionSubtitle}>{section.items.length} Reference Guides</Text>
                    </View>
                  </View>

                  <View style={styles.cardsList}>
                    {section.items.map(([title, asset]) => (
                      <PdfCard
                        key={`${section.key}-${title}`}
                        title={title}
                        asset={asset}
                        fadeAnim={new Animated.Value(1)}
                        translateAnim={new Animated.Value(0)}
                        loadingFile={loadingFile}
                        sharingFile={sharingFile}
                        onDownload={handleDownload}
                        onShare={handleShare}
                      />
                    ))}
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* ========================================================
              VIEW 4: DEDICATED STACKS EXPLORER TAB
             ======================================================== */}
          {activeTab === 'Stacks' && (
            <View style={styles.tabView}>
              <Text style={styles.tabHeaderLabel}>DEVELOPER ARCHITECTURE</Text>
              <Text style={styles.tabHeaderTitle}>Tech Stacks Explorer</Text>
              <Text style={styles.tabHeaderSubtitle}>
                Select a specialized tech stack to view its curated developer guides
              </Text>

              {/* 4 Interactive Stack Switcher Cards */}
              <View style={styles.stackSwitcherGrid}>
                {TECH_STACKS.map((stack) => {
                  const isSelected = selectedStackKey === stack.key;
                  return (
                    <Pressable
                      key={stack.key}
                      style={[
                        styles.stackSwitcherCard,
                        isSelected && { borderColor: stack.accentColor, borderWidth: 2, backgroundColor: '#ffffff' },
                      ]}
                      onPress={() => setSelectedStackKey(stack.key)}
                    >
                      <View style={[styles.stackSwitcherIcon, { backgroundColor: stack.bgColor }]}>
                        <Ionicons name={stack.icon} size={22} color={stack.accentColor} />
                      </View>
                      <Text style={[styles.stackSwitcherTitle, isSelected && { color: stack.accentColor }]}>
                        {stack.shortLabel}
                      </Text>
                      <Text style={styles.stackSwitcherCount}>
                        {Object.keys(stack.data).length} guides
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {/* Active Stack Hero Overview */}
              <View style={styles.stackHeroBox}>
                <View style={[styles.stackHeroBadge, { backgroundColor: currentStack.bgColor }]}>
                  <Ionicons name={currentStack.icon} size={20} color={currentStack.accentColor} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.stackHeroTitle}>{currentStack.title}</Text>
                  <Text style={styles.stackHeroDesc}>{currentStack.description}</Text>
                </View>
              </View>

              {/* Current Stack PDF Guides */}
              <View style={styles.cardsList}>
                {Object.entries(currentStack.data).map(([title, asset]) => (
                  <PdfCard
                    key={`stack-${selectedStackKey}-${title}`}
                    title={title}
                    asset={asset}
                    fadeAnim={new Animated.Value(1)}
                    translateAnim={new Animated.Value(0)}
                    loadingFile={loadingFile}
                    sharingFile={sharingFile}
                    onDownload={handleDownload}
                    onShare={handleShare}
                  />
                ))}
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Permanently Fixed Floating Bottom Navigation Bar */}
      <BottomNavBar
        activeTab={activeTab}
        navigation={navigation}
        onTabChange={handleTabChange}
        onOpenAbout={() => setAboutVisible(true)}
      />

      {/* About CodeDocs Bottom Sheet Modal */}
      <AboutModal
        visible={aboutVisible}
        onClose={() => setAboutVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollContent: {
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  tabContentWrapper: {
    width: '100%',
  },
  tabView: {
    width: '100%',
  },

  /* (1) Status Row */
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  offlinePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ecfdf5',
    borderColor: '#a7f3d0',
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 12,
  },
  statusDotOuter: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(16, 185, 129, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  statusDotInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10b981',
  },
  offlineText: {
    color: '#065f46',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#eff6ff',
    borderColor: '#dbeafe',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },

  /* (2) Greeting Header */
  headerSection: {
    marginBottom: 16,
  },
  greetingText: {
    color: '#64748b',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  titleCode: {
    fontSize: 32,
    fontWeight: '900',
    color: '#0f172a',
    letterSpacing: -0.5,
  },
  titleDocs: {
    fontSize: 32,
    fontWeight: '900',
    color: '#2563eb',
    letterSpacing: -0.5,
    marginLeft: 2,
  },

  /* Search Bar */
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 16,
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  searchBarFocused: {
    borderColor: '#2563eb',
    borderWidth: 1.5,
    backgroundColor: '#ffffff',
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#0f172a',
    fontSize: 13,
    paddingVertical: 0,
    paddingHorizontal: 4,
  },
  searchPlaceholderText: {
    color: '#94a3b8',
    fontSize: 13,
  },
  searchClearBtn: {
    padding: 4,
  },

  /* Suggestions */
  suggestionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  suggestPill: {
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  suggestPillActive: {
    backgroundColor: '#eff6ff',
    borderColor: '#2563eb',
  },
  suggestPillText: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '600',
  },
  suggestPillTextActive: {
    color: '#2563eb',
    fontWeight: '700',
  },

  /* Common Tab Headers */
  tabHeaderLabel: {
    color: '#2563eb',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 3,
  },
  tabHeaderTitle: {
    color: '#0f172a',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: -0.3,
  },
  tabHeaderSubtitle: {
    color: '#64748b',
    fontSize: 13,
    marginTop: 2,
    marginBottom: 16,
  },

  /* Filter Pills */
  pillsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  filterPillSelected: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  filterPillText: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '600',
  },
  filterPillTextSelected: {
    color: '#ffffff',
    fontWeight: '700',
  },

  /* Counter */
  counterRow: {
    marginBottom: 12,
  },
  counterText: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '500',
  },

  /* Stats Row */
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statIconBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0f172a',
    letterSpacing: -0.3,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748b',
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },

  /* Continue Reading */
  sectionContainer: {
    marginBottom: 20,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.2,
  },
  sectionActionText: {
    color: '#2563eb',
    fontSize: 12,
    fontWeight: '700',
  },
  continueCard: {
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 20,
    padding: 16,
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  continueTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  reactIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#e0f2fe',
    borderColor: '#bae6fd',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  continueInfo: {
    flex: 1,
  },
  continueTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  continueSubtitle: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
  },
  progressPercentBadge: {
    backgroundColor: '#eff6ff',
    borderColor: '#dbeafe',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  progressPercentText: {
    color: '#2563eb',
    fontSize: 11,
    fontWeight: '800',
  },
  progressBarTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#f1f5f9',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: '#2563eb',
  },

  /* 2x2 Grid */
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  categoryCard: {
    width: (width - 40 - 12) / 2,
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  categoryIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  categorySubtitle: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
    marginBottom: 10,
  },
  categoryFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryExploreText: {
    color: '#2563eb',
    fontSize: 11,
    fontWeight: '700',
  },

  /* CTA */
  ctaSection: {
    marginTop: 6,
    marginBottom: 10,
  },
  ctaButton: {
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  ctaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  ctaButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  ctaArrowCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },

  /* Sections in Docs Tab */
  sectionBlock: {
    width: '100%',
    marginBottom: 18,
    alignItems: 'center',
  },
  sectionHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  sectionIconBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  sectionHeaderText: {
    flex: 1,
  },

  /* Stacks Tab Specific */
  stackSwitcherGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },
  stackSwitcherCard: {
    width: (width - 40 - 10) / 2,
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
  stackSwitcherIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  stackSwitcherTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
  },
  stackSwitcherCount: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
  },
  stackHeroBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    gap: 12,
  },
  stackHeroBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stackHeroTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  stackHeroDesc: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
    lineHeight: 16,
  },

  /* Empty & Cards */
  cardsList: {
    width: '100%',
    alignItems: 'center',
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 44,
    paddingHorizontal: 20,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderColor: '#e2e8f0',
    borderWidth: 1,
    width: '100%',
    marginTop: 8,
  },
  emptyTitle: {
    color: '#0f172a',
    fontSize: 15,
    fontWeight: '700',
    marginTop: 10,
    marginBottom: 4,
  },
  emptySubtitle: {
    color: '#64748b',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 14,
  },
  resetBtn: {
    backgroundColor: '#eff6ff',
    borderColor: '#dbeafe',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  resetBtnText: {
    color: '#2563eb',
    fontSize: 12,
    fontWeight: '700',
  },
});
