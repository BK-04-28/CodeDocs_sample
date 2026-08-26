/**
 * PdfCard.jsx
 *
 * Reusable component that renders a single PDF entry card.
 *
 * WHY REUSABLE?
 * The exact same card UI — title, Download button, Share button,
 * animated entrance — was copy-pasted verbatim into Frontend,
 * Backend, Database, and SystemLevel screens. Extracting it means:
 *   - Card design changes happen in ONE place
 *   - Each screen's render method becomes much simpler
 *   - The component is independently testable
 *
 * PROPS:
 *   title        {string}      - PDF display name, e.g. "JavaScript"
 *   asset        {number}      - require() module ref for the PDF file
 *   index        {number}      - Card position; controls animation stagger delay
 *   fadeAnim     {Animated.Value} - Opacity animation value from parent
 *   translateAnim {Animated.Value} - Y-axis slide animation value from parent
 *   loadingFile  {string|null} - Title of file currently downloading (shows spinner)
 *   onDownload   {function}    - (title, asset) => void
 *   onShare      {function}    - (title) => void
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
        <Text style={styles.title}>{title}</Text>

        {/* Download Button — shows ActivityIndicator while this file is loading */}
        <Pressable
          style={styles.buttonDownload}
          onPress={() => onDownload(title, asset)}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Download PDF</Text>
          )}
        </Pressable>

        {/* Share Button — requires file to be downloaded first */}
        <Pressable style={styles.buttonShare} onPress={() => onShare(title)}>
          <Text style={styles.buttonText}>Share PDF</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: width * 0.9,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    backgroundColor: '#fff',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 14,
    textAlign: 'center',
  },
  buttonDownload: {
    backgroundColor: '#00bcd4',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonShare: {
    backgroundColor: '#00aa66',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
