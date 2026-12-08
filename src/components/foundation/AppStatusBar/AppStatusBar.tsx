import { Platform, StatusBar } from 'react-native';
import { useCSSVariable, useUniwind } from 'uniwind';

import React from 'react';
import { useAndroidSystemNavigationBar } from '@/hooks/useAndroidSystemNavigationBar';

export function AppStatusBar() {
  const { theme } = useUniwind();
  const backgroundColor = useCSSVariable('--color-background');

  const isDark = theme === 'dark';

  useAndroidSystemNavigationBar(
    isDark,
    backgroundColor?.toString() ?? '#FFFFFF',
  );

  return (
    <StatusBar
      barStyle={isDark ? 'light-content' : 'dark-content'}
      backgroundColor={backgroundColor?.toString() ?? '#FFFFFF'}
      translucent={Platform.OS === 'android'}
    />
  );
}
