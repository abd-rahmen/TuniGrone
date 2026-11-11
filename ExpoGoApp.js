import React, { useCallback, useRef } from 'react';
import {
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { WebView } from 'react-native-webview';
import * as Haptics from 'expo-haptics';
import { EXPO_OFFLINE_HTML } from './expo-offline-bundle';

/**
 * Expo Go SDK 58 Host Container for TuniGrön - Sauve la Décharge.
 * Renders the complete 100% offline TuniGrön build (Tailwind v4 + 3D SVG Diorama Maps +
 * Web Audio Synthesizer + Native Expo Haptics + Bilingual FR/AR) inside Expo Go's native WebView.
 */
export default function ExpoGoApp() {
  const webViewRef = useRef(null);
  const savedStateRef = useRef(null);

  const handleMessage = useCallback((event) => {
    try {
      const data = JSON.parse(event?.nativeEvent?.data || '{}');
      if (data.type === 'TUNIGRON_SAVE_STATE' && data.value) {
        savedStateRef.current = data.value;
      } else if (data.type === 'TUNIGRON_HAPTIC') {
        const style = data.style;
        if (style === 'light') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
        } else if (style === 'medium') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
        } else if (style === 'heavy') {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
        } else if (style === 'success') {
          Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Success
          ).catch(() => {});
        } else if (style === 'warning') {
          Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Warning
          ).catch(() => {});
        } else if (style === 'error') {
          Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Error
          ).catch(() => {});
        }
      }
    } catch {
      // Ignore malformed messages
    }
  }, []);

  const injectedBeforeLoad = `
    (function() {
      window.__TUNIGRON_EXPO_SDK__ = "58.0.0";
      document.addEventListener('gesturestart', function(e) { e.preventDefault(); });
    })();
    true;
  `;

  return (
    <View style={styles.outer}>
      <StatusBar barStyle="light-content" backgroundColor="#042f2e" />
      <SafeAreaView style={styles.safeArea}>
        <WebView
          ref={webViewRef}
          originWhitelist={['*']}
          source={{
            html: EXPO_OFFLINE_HTML,
            baseUrl: 'https://tunigron.local',
          }}
          style={styles.webview}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          allowsInlineMediaPlayback={true}
          mediaPlaybackRequiresUserAction={false}
          bounces={false}
          scrollEnabled={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          setSupportMultipleWindows={false}
          injectedJavaScriptBeforeContentLoaded={injectedBeforeLoad}
          onMessage={handleMessage}
          androidLayerType={Platform.OS === 'android' ? 'hardware' : undefined}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    backgroundColor: '#042f2e',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#042f2e',
  },
  webview: {
    flex: 1,
    backgroundColor: '#022c22',
  },
});
