/**
 * usePdfActions.js
 *
 * Ultra-Fast, Low-Latency PDF Download, Sharing, and Viewing Hook.
 *
 * Performance Optimizations:
 *   - Instant memory cache for resolved local URIs
 *   - Fast-path sharing for previously downloaded / bundled assets (zero tunnel lag)
 *   - Interactive post-download action prompt (Open / Share / Done)
 *   - `sharingFile` loading state for instant UI touch feedback
 */

import { useState, useRef } from 'react';
import { Alert } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { Asset } from 'expo-asset';

// Global in-memory cache of resolved local file URIs
const localUriCache = new Map();

export default function usePdfActions() {
  const [loadingFile, setLoadingFile] = useState(null);
  const [sharingFile, setSharingFile] = useState(null);
  const [savedFiles, setSavedFiles] = useState({});

  /**
   * getLocalFileUri
   * Resolves or copies asset to local device storage with zero network lag
   */
  const getLocalFileUri = async (title, asset) => {
    // 1. Check in-memory cache
    if (localUriCache.has(title)) {
      return localUriCache.get(title);
    }

    const safeName = title.replace(/[^a-zA-Z0-9_-]/g, '_');
    const targetUri = `${FileSystem.documentDirectory}${safeName}.pdf`;

    // 2. Check if file already exists in local document directory
    try {
      const fileInfo = await FileSystem.getInfoAsync(targetUri);
      if (fileInfo.exists) {
        localUriCache.set(title, targetUri);
        return targetUri;
      }
    } catch (_) {}

    // 3. Resolve from bundled asset
    try {
      const assetModule = Asset.fromModule(asset);
      if (!assetModule.localUri) {
        await assetModule.downloadAsync();
      }
      const sourceUri = assetModule.localUri || assetModule.uri;

      // Copy to persistent document directory
      await FileSystem.copyAsync({
        from: sourceUri,
        to: targetUri,
      });

      localUriCache.set(title, targetUri);
      return targetUri;
    } catch (e) {
      // Fallback
      const assetModule = Asset.fromModule(asset);
      const downloaded = await FileSystem.downloadAsync(assetModule.uri, targetUri);
      localUriCache.set(title, downloaded.uri);
      return downloaded.uri;
    }
  };

  /**
   * openPdfFile
   * Opens PDF in native viewer instantly
   */
  const openPdfFile = async (title, fileUri) => {
    try {
      await Sharing.shareAsync(fileUri, {
        mimeType: 'application/pdf',
        dialogTitle: `Open ${title}.pdf`,
        UTI: 'com.adobe.pdf',
      });
    } catch (error) {
      console.error('Open PDF error:', error);
      Alert.alert('Error', 'Could not open PDF.');
    }
  };

  /**
   * handleDownload
   * Saves PDF locally into device storage and prompts user with Open & Share
   */
  const handleDownload = async (title, asset) => {
    setLoadingFile(title);

    try {
      const targetUri = await getLocalFileUri(title, asset);
      setSavedFiles((prev) => ({ ...prev, [title]: targetUri }));

      Alert.alert(
        'Downloaded Successfully! 📄',
        `"${title}.pdf" is saved to your phone storage for offline use.`,
        [
          {
            text: 'Open PDF',
            onPress: () => openPdfFile(title, targetUri),
          },
          {
            text: 'Share',
            onPress: () => handleShare(title, asset, targetUri),
          },
          {
            text: 'Done',
            style: 'cancel',
          },
        ],
        { cancelable: true }
      );
    } catch (error) {
      console.error('Download error:', error);
      Alert.alert('Download Error', 'Failed to save PDF locally.');
    } finally {
      setLoadingFile(null);
    }
  };

  /**
   * handleShare
   * Instant, zero-latency native sharing
   */
  const handleShare = async (title, asset, explicitUri) => {
    setSharingFile(title);

    try {
      // Instant URI resolution from cache or fast local copy
      const fileUri = explicitUri || (await getLocalFileUri(title, asset));

      if (!fileUri) {
        Alert.alert('Error', 'Unable to prepare PDF for sharing.');
        return;
      }

      await Sharing.shareAsync(fileUri, {
        mimeType: 'application/pdf',
        dialogTitle: `Share ${title}.pdf`,
        UTI: 'com.adobe.pdf',
      });
    } catch (error) {
      console.error('Sharing error:', error);
      Alert.alert('Sharing Error', 'Unable to share this file.');
    } finally {
      setSharingFile(null);
    }
  };

  return {
    loadingFile,
    sharingFile,
    savedFiles,
    handleDownload,
    handleShare,
    openPdfFile,
  };
}
