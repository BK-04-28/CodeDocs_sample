/**
 * PdfCard.jsx
 *
 * Classy Modern Light Theme PDF Reference Card.
 *
 * Design:
 *   - Crisp pure white card with refined subtle border and soft elevation
 *   - Clean developer typography with deep slate text (#0f172a)
 *   - Royal Blue primary Download CTA (#2563eb)
 *   - Refined Secondary Share Action (#f1f5f9)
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
  sharingFile,
  onDownload,
  onShare,
}) {
  const isLoading = loadingFile === title;
  const isSharing = sharingFile === title;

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
        {/* Header Row */}
        <View style={styles.headerRow}>
          <View style={styles.iconBadge}>
            <Ionicons name="document-text" size={20} color="#2563eb" />
          </View>

          <View style={styles.headerTextCol}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>OFFLINE REFERENCE SHEET</Text>
          </View>

          <View style={styles.pdfTag}>
            <Text style={styles.pdfTagText}>PDF</Text>
          </View>
        </View>

        {/* Actions Row */}
        <View style={styles.actionsRow}>
          {/* Download Action */}
          <Pressable
            style={[styles.btnDownload, isLoading && styles.btnDisabled]}
            onPress={() => onDownload(title, asset)}
            disabled={isLoading || isSharing}
          >
            {isLoading ? (
              <ActivityIndicator color="#ffffff" size="small" />
            ) : (
              <>
                <Ionicons
                  name="download-outline"
                  size={16}
                  color="#ffffff"
                  style={styles.btnIcon}
                />
                <Text style={styles.btnDownloadText}>Download</Text>
              </>
            )}
          </Pressable>

          {/* Share Action */}
          <Pressable
            style={[styles.btnShare, isSharing && styles.btnDisabled]}
            onPress={() => onShare(title, asset)}
            disabled={isSharing || isLoading}
          >
            {isSharing ? (
              <ActivityIndicator color="#2563eb" size="small" />
            ) : (
              <>
                <Ionicons
                  name="share-social-outline"
                  size={16}
                  color="#334155"
                  style={styles.btnIcon}
                />
                <Text style={styles.btnShareText}>Share</Text>
              </>
            )}
          </Pressable>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: Math.min(width * 0.92, 440),
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#eff6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderColor: '#dbeafe',
    borderWidth: 1,
  },
  headerTextCol: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748b',
    letterSpacing: 0.8,
    marginTop: 2,
  },
  pdfTag: {
    backgroundColor: '#fee2e2',
    borderColor: '#fecaca',
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  pdfTagText: {
    color: '#ef4444',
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
    backgroundColor: '#2563eb',
    paddingVertical: 11,
    borderRadius: 12,
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  btnDownloadText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '700',
  },
  btnShare: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f1f5f9',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    paddingVertical: 11,
    borderRadius: 12,
  },
  btnShareText: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '600',
  },
  btnDisabled: {
    opacity: 0.7,
  },
  btnIcon: {
    marginRight: 6,
  },
});
