/**
 * SystemLevelScreen.jsx
 *
 * Classy Modern Light Theme System Programming Documentation Screen.
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, ScrollView, StyleSheet, Animated, StatusBar } from 'react-native';
import PdfCard from '../components/PdfCard';
import usePdfActions from '../hooks/usePdfActions';
import systemLevelData from '../data/systemLevelData';
import BottomNavBar from '../components/BottomNavBar';
import AboutModal from '../components/AboutModal';

export default function SystemLevelScreen({ navigation }) {
  const [aboutVisible, setAboutVisible] = useState(false);
  const { loadingFile, sharingFile, handleDownload, handleShare } = usePdfActions();

  const fileEntries = Object.entries(systemLevelData);

  const fadeAnims = useRef(fileEntries.map(() => new Animated.Value(0))).current;
  const translateYAnims = useRef(fileEntries.map(() => new Animated.Value(40))).current;

  useEffect(() => {
    fileEntries.forEach((_, index) => {
      Animated.parallel([
        Animated.spring(translateYAnims[index], {
          toValue: 0,
          friction: 8,
          tension: 80,
          delay: index * 60,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnims[index], {
          toValue: 1,
          duration: 300,
          delay: index * 60,
          useNativeDriver: true,
        }),
      ]).start();
    });
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {fileEntries.map(([title, asset], index) => (
          <PdfCard
            key={title}
            title={title}
            asset={asset}
            fadeAnim={fadeAnims[index]}
            translateAnim={translateYAnims[index]}
            loadingFile={loadingFile}
            sharingFile={sharingFile}
            onDownload={handleDownload}
            onShare={handleShare}
          />
        ))}
      </ScrollView>

      {/* Fixed Bottom Nav Bar */}
      <BottomNavBar
        activeTab="Stacks"
        navigation={navigation}
        onOpenAbout={() => setAboutVisible(true)}
      />

      <AboutModal
        visible={aboutVisible}
        onClose={() => setAboutVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  container: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 110,
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
});
