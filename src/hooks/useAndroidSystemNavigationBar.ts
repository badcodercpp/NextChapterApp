import { Platform } from 'react-native';
import SystemNavigationBar from 'react-native-system-navigation-bar';
import { useEffect } from 'react';

export function useAndroidSystemNavigationBar(
  isDark: boolean,
  backgroundColor: string,
) {
  useEffect(() => {
    if (Platform.OS !== 'android') return;

    const updateNavigationBar = async () => {
      try {
        const edgeToEdge = await SystemNavigationBar.isEdgeToEdgeEnabled();

        // Dark background = light icons
        await SystemNavigationBar.setBarStyle(
          isDark ? 'light' : 'dark',
          'navigation',
        );

        if (edgeToEdge) {
          // Let our React Native view provide the background.
          await SystemNavigationBar.setContrastEnforced(false);
        } else {
          // Works on Android versions without enforced edge-to-edge.
          await SystemNavigationBar.setBarColor(backgroundColor, {
            bar: 'navigation',
          });
        }
      } catch (error) {
        console.warn('Navigation bar update failed:', error);
      }
    };

    updateNavigationBar();
  }, [isDark, backgroundColor]);
}
