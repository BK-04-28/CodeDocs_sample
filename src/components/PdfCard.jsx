/**
 * PdfCard.jsx
 *
 * Ultra-Modern Reusable PDF Reference Card.
 *
 * Features:
 *   - Glassmorphic dark card with subtle glowing border
 *   - Topic badge & PDF file type tag
 *   - Download button with loading spinner state
 *   - Native share button with sleek emerald styling
 *   - Fluid spring entrance animations
 */

import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function PdfCard({
  title,
  asset,
  fadeAnim,
  translateAnim,
  loadingFile,
  onDownload,
  onShare,
}) {
  const isLoading = loadingFile === title;

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateY: translateAnim }],
        width: '100%',
        alignItems: 'center',
      }}
    >
      <View style={styles.card}>
        {/* Card Header Info */}
        <View style={styles.headerRow}>
          <View style={styles.iconBadge}>
            <Ionicons name="document-text" size={20} color="#38bdf8" />
          </View>
          <View style={styles.headerTextCol}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>OFFLINE REFERENCE SHEET</Text>
          </View>
          <View style={styles.pdfTag}>
            <Text style={styles.pdfTagText}>PDF</Text>
          </View>
        </View>

        {/* Action Buttons Row */}
        <View style={styles.actionsRow}>
          {/* Download Button */}
          <Pressable
            style={[styles.btnDownload, isLoading && styles.btnDisabled]}
            onPress={() => onDownload(title, asset)}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#ffffff" size="small" />
            ) : (
              <>
                <Ionicons name="download-outline" size={16} color="#ffffff" style={styles.btnIcon} />
                <Text style={styles.btnText}>Download</Text>
              </>
            )}
          </Pressable>

          {/* Share Button */}
          <Pressable style={styles.btnShare} onPress={() => onShare(title)}>
            <Ionicons name="share-social-outline" size={16} color="#ffffff" style={styles.btnIcon} />
            <Text style={styles.btnText}>Share</Text>
          </Pressable>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: width * 0.92,
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    backgroundColor: '#1e293b',
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderColor: 'rgba(56, 189, 248, 0.25)',
    borderWidth: 1,
  },
  headerTextCol: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 10,
    fontWeight: '700',
    color: '#94a3b8',
    letterSpacing: 1,
    marginTop: 2,
  },
  pdfTag: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderColor: 'rgba(239, 68, 68, 0.3)',
    borderWidth: 1,
    borderRadius: 6,
    paddingVertical: 2,
    paddingHorizontal: 6,
  },
  pdfTagText: {
    color: '#f87171',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  btnDownload: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0284c7',
    paddingVertical: 12,
    borderRadius: 12,
  },
  btnShare: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#059669',
    paddingVertical: 12,
    borderRadius: 12,
  },
  btnDisabled: {
    opacity: 0.7,
  },
  btnIcon: {
    marginRight: 6,
  },
  btnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
