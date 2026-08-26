/**
 * ExploreDocsScreen.jsx
 *
 * Classy Modern Light Theme Documentation Explorer for CodeDocs.
 *
 * Displays all documentation categories in clean structured order:
 *   1. Front-End Stack (HTML, CSS, JS, TS, React, RN, Bootstrap)
 *   2. Back-End Stack (Python, Java, PHP, C#, Express, Node, MongoDB)
 *   3. Databases & SQL (DBMS, SQL, MySQL, Oracle)
 *   4. System-Level (C, C++)
 *
 * Features:
 *   - Category filter pills ("All", "Front-End", "Back-End", "Databases", "System")
 *   - Instant Search / filter within all documentation
 *   - Reusable PdfCard with Download & Share actions
 *   - Fixed light BottomNavBar & AboutModal
 */

import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  Pressable,
  Animated,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import frontendData from '../data/frontendData';
import backendData from '../data/backendData';
import databaseData from '../data/databaseData';
import systemLevelData from '../data/systemLevelData';
import usePdfActions from '../hooks/usePdfActions';
import PdfCard from '../components/PdfCard';
import BottomNavBar from '../components/BottomNavBar';
import AboutModal from '../components/AboutModal';

const CATEGORIES = [
  {
    key: 'ALL',
    label: 'All',
    icon: 'grid-outline',
    count: 20,
  },
  {
    key: 'FRONTEND',
    label: 'Front-End',
    icon: 'desktop-outline',
    title: 'Front-End Stack',
    subtitle: '7 Reference Guides',
    accentColor: '#0284c7',
    bgColor: '#e0f2fe',
    data: frontendData,
  },
  {
    key: 'BACKEND',
    label: 'Back-End',
    icon: 'server-outline',
    title: 'Back-End Stack',
    subtitle: '7 Reference Guides',
    accentColor: '#7c3aed',
    bgColor: '#ede9fe',
    data: backendData,
  },
  {
    key: 'DATABASE',
    label: 'Databases',
    icon: 'layers-outline',
    title: 'Databases & SQL',
    subtitle: '4 Reference Guides',
    accentColor: '#059669',
    bgColor: '#d1fae5',
    data: databaseData,
  },
  {
    key: 'SYSTEM',
    label: 'System',
    icon: 'hardware-chip-outline',
    title: 'System-Level References',
    subtitle: '2 Reference Guides',
    accentColor: '#d97706',
    bgColor: '#fef3c7',
    data: systemLevelData,
  },
];

export default function ExploreDocsScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [aboutVisible, setAboutVisible] = useState(false);
  const searchInputRef = useRef(null);
  const { loadingFile, sharingFile, handleDownload, handleShare } = usePdfActions();

  // Entrance animations
  const fadeHeader = useRef(new Animated.Value(0)).current;
  const slideHeader = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeHeader, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),
      Animated.spring(slideHeader, {
        toValue: 0,
        friction: 8,
        tension: 70,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const normalizedQuery = searchQuery.toLowerCase().trim();

  // Filtered sections
  const sectionsToRender = useMemo(() => {
    const activeCategories =
      selectedCategory === 'ALL'
        ? CATEGORIES.filter((c) => c.key !== 'ALL')
        : CATEGORIES.filter((c) => c.key === selectedCategory);

    return activeCategories
      .map((cat) => {
        const items = Object.entries(cat.data).filter(([title]) => {
          if (!normalizedQuery) return true;
          return (
            title.toLowerCase().includes(normalizedQuery) ||
            cat.title.toLowerCase().includes(normalizedQuery)
          );
        });

        return {
          ...cat,
          items,
        };
      })
      .filter((section) => section.items.length > 0);
  }, [selectedCategory, normalizedQuery]);

  const totalFilteredCount = sectionsToRender.reduce(
    (acc, sec) => acc + sec.items.length,
    0
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Top Header & Search */}
        <Animated.View
          style={[
            styles.headerBox,
            {
              opacity: fadeHeader,
              transform: [{ translateY: slideHeader }],
            },
          ]}
        >
          <Text style={styles.headerLabel}>COMPLETE LIBRARY</Text>
          <Text style={styles.headerTitle}>All Documentation</Text>
          <Text style={styles.headerSubtitle}>
            Browse verified reference sheets across all stacks
          </Text>

          {/* Quick Search */}
          <View style={[styles.searchBar, isSearchFocused && styles.searchBarFocused]}>
            <Ionicons
              name="search-outline"
              size={18}
              color={isSearchFocused ? "#2563eb" : "#94a3b8"}
              style={styles.searchIcon}
            />
            <TextInput
              ref={searchInputRef}
              style={styles.searchInput}
              placeholder="filter guides (e.g. React, Java, SQL, C++)..."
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
              <Pressable
                onPress={() => setSearchQuery('')}
                hitSlop={8}
                style={styles.clearBtn}
              >
                <Ionicons name="close-circle" size={18} color="#94a3b8" />
              </Pressable>
            )}
          </View>

          {/* Category Filter Pills */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.pillsContainer}
          >
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.key;
              return (
                <Pressable
                  key={cat.key}
                  onPress={() => setSelectedCategory(cat.key)}
                  style={[
                    styles.filterPill,
                    isSelected && styles.filterPillSelected,
                  ]}
                >
                  <Ionicons
                    name={cat.icon}
                    size={14}
                    color={isSelected ? '#ffffff' : '#64748b'}
                    style={{ marginRight: 5 }}
                  />
                  <Text
                    style={[
                      styles.filterPillText,
                      isSelected && styles.filterPillTextSelected,
                    ]}
                  >
                    {cat.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </Animated.View>

        {/* Results Counter */}
        <View style={styles.counterRow}>
          <Text style={styles.counterText}>
            Showing <Text style={{ color: '#2563eb', fontWeight: '700' }}>{totalFilteredCount}</Text> PDF reference sheets
          </Text>
        </View>

        {/* Grouped Documentation Sections */}
        {sectionsToRender.length > 0 ? (
          sectionsToRender.map((section) => (
            <View key={section.key} style={styles.sectionBlock}>
              {/* Section Header */}
              <View style={styles.sectionHeader}>
                <View
                  style={[
                    styles.sectionIconBadge,
                    { backgroundColor: section.bgColor },
                  ]}
                >
                  <Ionicons
                    name={section.icon}
                    size={18}
                    color={section.accentColor}
                  />
                </View>
                <View style={styles.sectionHeaderText}>
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                  <Text style={styles.sectionSubtitle}>
                    {section.items.length} Reference {section.items.length === 1 ? 'Guide' : 'Guides'}
                  </Text>
                </View>
              </View>

              {/* PDF Cards inside Section */}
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
          ))
        ) : (
          /* Empty Search State */
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={44} color="#cbd5e1" />
            <Text style={styles.emptyTitle}>No matching documentation found</Text>
            <Text style={styles.emptySubtitle}>
              Try searching with another keyword or select "All"
            </Text>
            <Pressable
              style={styles.resetBtn}
              onPress={() => {
                setSearchQuery('');
                setSelectedCategory('ALL');
              }}
            >
              <Text style={styles.resetBtnText}>Reset Filters</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>

      {/* Custom Floating Curved Bottom Navigation Bar */}
      <BottomNavBar
        activeTab={selectedCategory === 'ALL' ? 'Docs' : 'Stacks'}
        navigation={navigation}
        onOpenAbout={() => setAboutVisible(true)}
        onFocusSearch={() => {
          searchInputRef.current?.focus();
        }}
        onSelectStacks={() => {
          if (selectedCategory === 'ALL') {
            setSelectedCategory('FRONTEND');
          }
        }}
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
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 110,
    alignItems: 'center',
  },
  headerBox: {
    width: '100%',
    marginBottom: 14,
  },
  headerLabel: {
    color: '#2563eb',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 3,
  },
  headerTitle: {
    color: '#0f172a',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    color: '#64748b',
    fontSize: 13,
    marginTop: 2,
    marginBottom: 14,
  },

  /* Search Bar */
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 46,
    marginBottom: 12,
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    ...Platform.select({
      web: {
        outlineStyle: 'none',
        outlineWidth: 0,
      },
      default: {},
    }),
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
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#0f172a',
    fontSize: 13,
    paddingVertical: 0,
    paddingHorizontal: 4,
    backgroundColor: 'transparent',
    borderWidth: 0,
    ...Platform.select({
      web: {
        outlineStyle: 'none',
        outlineWidth: 0,
        boxShadow: 'none',
      },
      default: {},
    }),
  },
  clearBtn: {
    padding: 4,
  },

  /* Filter Pills */
  pillsContainer: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 2,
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
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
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
    width: '100%',
    paddingHorizontal: 4,
    marginBottom: 14,
  },
  counterText: {
    color: '#64748b',
    fontSize: 12,
    fontWeight: '500',
  },

  /* Section Blocks */
  sectionBlock: {
    width: '100%',
    marginBottom: 20,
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
  sectionTitle: {
    color: '#0f172a',
    fontSize: 15,
    fontWeight: '700',
  },
  sectionSubtitle: {
    color: '#64748b',
    fontSize: 11,
    marginTop: 1,
  },
  cardsList: {
    width: '100%',
    alignItems: 'center',
  },

  /* Empty State */
  emptyContainer: {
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
