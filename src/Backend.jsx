import React, { useState, useRef, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
  Dimensions,
  ActivityIndicator,
  Animated,
} from 'react-native';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Asset } from 'expo-asset';

const backendFiles = {
  Python: require('../assets/pdf/Backend/python.pdf'),
  Java: require('../assets/pdf/Backend/java.pdf'),
  PHP: require('../assets/pdf/Backend/PHP.pdf'),
  'C#': require('../assets/pdf/Backend/Csharp.pdf'),
  ExpressJS: require('../assets/pdf/Backend/ExpressJs.pdf'),
  MongoDB: require('../assets/pdf/Backend/MongoDB.pdf'),
  NodeJS: require('../assets/pdf/Backend/NodeJs.pdf'),
};

export default function BackEnd() {
  const [loadingFile, setLoadingFile] = useState(null);
  const [savedFiles, setSavedFiles] = useState({});

  const fadeAnims = useRef([]);
  const translateYAnims = useRef([]);

  const fileEntries = Object.entries(backendFiles);

  if (fadeAnims.current.length === 0) {
    fileEntries.forEach(() => {
      fadeAnims.current.push(new Animated.Value(0));
      translateYAnims.current.push(new Animated.Value(60));
    });
  }

  useEffect(() => {
    fileEntries.forEach((_, index) => {
      Animated.parallel([
        Animated.spring(translateYAnims.current[index], {
          toValue: 0,
          friction: 10,
          tension: 90,
          delay: index * 100,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnims.current[index], {
          toValue: 1,
          duration: 100,
          delay: index * 100,
          useNativeDriver: true,
        }),
      ]).start();
    });
  }, []);

  const handleDownload = async (title, asset) => {
    const fileUri = FileSystem.documentDirectory + `${title}.pdf`;
    setLoadingFile(title);

    try {
      const assetInfo = await FileSystem.downloadAsync(
        Asset.fromModule(asset).uri,
        fileUri
      );
      setSavedFiles((prev) => ({ ...prev, [title]: assetInfo.uri }));
      Alert.alert('Downloaded', `${title}.pdf saved to device.`);
    } catch (error) {
      console.error('Download error:', error);
      Alert.alert('Download Error', 'Failed to download PDF.');
    } finally {
      setLoadingFile(null);
    }
  };

  const handleShare = async (title) => {
    const fileUri = savedFiles[title];
    if (!fileUri) {
      Alert.alert('File Missing', `Please download "${title}" first.`);
      return;
    }

    try {
      const available = await Sharing.isAvailableAsync();
      if (!available) {
        Alert.alert('Sharing not available', 'Device doesn’t support sharing.');
        return;
      }

      await Sharing.shareAsync(fileUri, {
        mimeType: 'application/pdf',
        dialogTitle: `Share ${title}.pdf`,
      });
    } catch (error) {
      console.error('Sharing error:', error);
      Alert.alert('Sharing Error', 'Unable to share the file.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {fileEntries.map(([title, asset], index) => (
        <Animated.View
          key={title}
          style={{
            opacity: fadeAnims.current[index],
            transform: [{ translateY: translateYAnims.current[index] }],
            width: '100%',
            alignItems: 'center',
          }}
        >
          <View style={styles.card}>
            <Text style={styles.title}>{title}</Text>

            <Pressable
              style={styles.buttonDownload}
              onPress={() => handleDownload(title, asset)}
              disabled={loadingFile === title}
            >
              {loadingFile === title ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Download PDF</Text>
              )}
            </Pressable>

            <Pressable
              style={styles.buttonShare}
              onPress={() => handleShare(title)}
            >
              <Text style={styles.buttonText}>Share PDF</Text>
            </Pressable>
          </View>
        </Animated.View>
      ))}
    </ScrollView>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
    paddingTop: 50,
    backgroundColor: '#f0f2f5',
  },
  card: {
    width: width * 0.9,
    backgroundColor: '#f5f7fa',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    textAlign: 'center',
  },
  buttonDownload: {
    backgroundColor: '#00bcd4',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonShare: {
    backgroundColor: '#00aa66',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
