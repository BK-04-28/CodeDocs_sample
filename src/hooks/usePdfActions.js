/**
 * usePdfActions.js
 *
 * Custom hook that encapsulates all PDF download and share logic.
 *
 * WHY A HOOK?
 * The handleDownload and handleShare functions — along with the
 * loadingFile and savedFiles state — were copy-pasted identically
 * into Frontend, Backend, Database, and SystemLevel screens.
 * Extracting them into a single hook means:
 *   - Bug fixes apply everywhere at once
 *   - Tests can target one place
 *   - Each screen stays focused on rendering only
 *
 * USAGE:
 *   const { loadingFile, savedFiles, handleDownload, handleShare } = usePdfActions();
 */

import { useState } from 'react';
import { Alert } from 'react-native';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Asset } from 'expo-asset';

export default function usePdfActions() {
  // Tracks which file is currently being downloaded (shows spinner on that card)
  const [loadingFile, setLoadingFile] = useState(null);

  // Stores the local device URI of each successfully downloaded file
  // Key: title string (e.g. "JavaScript"), Value: local file URI
  const [savedFiles, setSavedFiles] = useState({});

  /**
   * handleDownload
   *
   * Downloads a PDF asset from the app bundle to the device's
   * document directory so it can be opened or shared.
   *
   * @param {string} title  - Display name of the PDF (e.g. "JavaScript")
   * @param {number} asset  - The require() module reference for the PDF
   */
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

  /**
   * handleShare
   *
   * Opens the native OS share sheet for a previously downloaded PDF.
   * Requires the file to have been downloaded first via handleDownload.
   *
   * @param {string} title - Display name of the PDF (e.g. "JavaScript")
   */
  const handleShare = async (title) => {
    const fileUri = savedFiles[title];

    if (!fileUri) {
      Alert.alert('File Missing', `Please download "${title}" first.`);
      return;
    }

    try {
      const available = await Sharing.isAvailableAsync();
      if (!available) {
        Alert.alert('Sharing not available', "Device doesn't support sharing.");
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

  return { loadingFile, savedFiles, handleDownload, handleShare };
}
