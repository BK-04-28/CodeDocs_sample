/**
 * SystemLevelScreen.jsx
 *
 * Displays a scrollable list of System-Level programming language PDFs.
 * Each PDF is rendered using the reusable PdfCard component.
 *
 * This screen is intentionally thin — it only:
 *   1. Imports the data (which PDFs to show)
 *   2. Gets download/share handlers from the usePdfActions hook
 *   3. Sets up per-card entrance animations
 *   4. Renders PdfCard components
 *
 * All download logic lives in: src/hooks/usePdfActions.js
 * All card UI lives in:        src/components/PdfCard.jsx
 * All PDF data lives in:       src/data/systemLevelData.js
 */

import React, { useEffect, useRef } from 'react';
import { ScrollView, StyleSheet, Animated } from 'react-native';
import PdfCard from '../components/PdfCard';
import usePdfActions from '../hooks/usePdfActions';
import systemLevelData from '../data/systemLevelData';

export default function SystemLevelScreen() {
  const { loadingFile, handleDownload, handleShare } = usePdfActions();

  const fileEntries = Object.entries(systemLevelData);

  // Create one set of animation values per card
  const fadeAnims = useRef(fileEntries.map(() => new Animated.Value(0))).current;
  const translateYAnims = useRef(fileEntries.map(() => new Animated.Value(60))).current;

  useEffect(() => {
    // Each card fades in and slides up, staggered by 100ms
    fileEntries.forEach((_, index) => {
      Animated.parallel([
        Animated.spring(translateYAnims[index], {
          toValue: 0,
          friction: 10,
          tension: 90,
          delay: index * 100,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnims[index], {
          toValue: 1,
          duration: 100,
          delay: index * 100,
          useNativeDriver: true,
        }),
      ]).start();
    });
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {fileEntries.map(([title, asset], index) => (
        <PdfCard
          key={title}
          title={title}
          asset={asset}
          index={index}
          fadeAnim={fadeAnims[index]}
          translateAnim={translateYAnims[index]}
          loadingFile={loadingFile}
          onDownload={handleDownload}
          onShare={handleShare}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 40,
    alignItems: 'center',
    backgroundColor: '#090d16',
  },
});
