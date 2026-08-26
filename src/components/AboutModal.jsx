/**
 * AboutModal.jsx
 *
 * Classy Modern Light Theme Modal showing CodeDocs details and status.
 */

import React from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  Pressable,
  Dimensions,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function AboutModal({ visible, onClose }) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />

        <View style={styles.sheetContainer}>
          {/* Header drag indicator */}
          <View style={styles.dragIndicator} />

          {/* Title row */}
          <View style={styles.titleRow}>
            <View style={styles.iconCircle}>
              <Ionicons name="code-slash" size={22} color="#2563eb" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.appName}>
                Code<Text style={{ color: '#2563eb' }}>Docs</Text>
              </Text>
              <Text style={styles.appTagline}>
                Developer Reference & Offline PDF Library
              </Text>
            </View>
            <Pressable onPress={onClose} hitSlop={10} style={styles.closeBtn}>
              <Ionicons name="close" size={20} color="#64748b" />
            </Pressable>
          </View>

          <ScrollView style={styles.scrollBody} showsVerticalScrollIndicator={false}>
            {/* Features List */}
            <View style={styles.featureBox}>
              <View style={styles.featureItem}>
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color="#10b981"
                  style={styles.featIcon}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.featTitle}>100% Offline Ready</Text>
                  <Text style={styles.featDesc}>
                    All 20+ PDF reference sheets bundled locally without internet dependency.
                  </Text>
                </View>
              </View>

              <View style={styles.featureItem}>
                <Ionicons
                  name="share-social"
                  size={20}
                  color="#2563eb"
                  style={styles.featIcon}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.featTitle}>Instant Native Sharing</Text>
                  <Text style={styles.featDesc}>
                    Share cheat sheets and syntax guides directly to your peers or devices.
                  </Text>
                </View>
              </View>

              <View style={styles.featureItem}>
                <Ionicons
                  name="layers"
                  size={20}
                  color="#f97316"
                  style={styles.featIcon}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.featTitle}>4 Full Stacks Covered</Text>
                  <Text style={styles.featDesc}>
                    Front-End, Back-End, Databases & SQL, and System Programming.
                  </Text>
                </View>
              </View>
            </View>

            {/* Version & Info footer */}
            <View style={styles.infoCard}>
              <Text style={styles.infoText}>
                Version: <Text style={styles.infoHighlight}>1.0.0</Text>
              </Text>
              <Text style={styles.infoText}>
                Framework: <Text style={styles.infoHighlight}>React Native & Expo</Text>
              </Text>
              <Text style={styles.infoText}>
                Engine: <Text style={styles.infoHighlight}>Hermes Native 60 FPS</Text>
              </Text>
            </View>

            <Pressable style={styles.doneBtn} onPress={onClose}>
              <LinearGradient
                colors={['#3b82f6', '#2563eb']}
                style={styles.doneGradient}
              >
                <Text style={styles.doneBtnText}>Close</Text>
              </LinearGradient>
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  sheetContainer: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
    borderColor: '#e2e8f0',
    borderWidth: 1,
    maxHeight: '80%',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 20,
  },
  dragIndicator: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#cbd5e1',
    alignSelf: 'center',
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconCircle: {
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
  appName: {
    color: '#0f172a',
    fontSize: 20,
    fontWeight: '800',
  },
  appTagline: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 2,
  },
  closeBtn: {
    padding: 6,
  },
  scrollBody: {
    maxHeight: 380,
  },
  featureBox: {
    backgroundColor: '#f8fafc',
    borderRadius: 18,
    padding: 16,
    gap: 16,
    borderColor: '#e2e8f0',
    borderWidth: 1,
    marginBottom: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  featIcon: {
    marginTop: 2,
  },
  featTitle: {
    color: '#0f172a',
    fontSize: 14,
    fontWeight: '700',
  },
  featDesc: {
    color: '#64748b',
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
  },
  infoCard: {
    backgroundColor: '#eff6ff',
    borderRadius: 14,
    padding: 14,
    gap: 6,
    marginBottom: 20,
    borderColor: '#dbeafe',
    borderWidth: 1,
  },
  infoText: {
    color: '#64748b',
    fontSize: 12,
  },
  infoHighlight: {
    color: '#0f172a',
    fontWeight: '700',
  },
  doneBtn: {
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 8,
  },
  doneGradient: {
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 14,
  },
  doneBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});
