import { Platform, StatusBar } from 'react-native';
import { useCSSVariable, useUniwind } from 'uniwind';

import React from 'react';

export function AppStatusBar() {
  const { theme } = useUniwind();
  const backgroundColor = useCSSVariable('--color-background');

  const isDark = theme === 'dark';

  return (
    <StatusBar
      barStyle={isDark ? 'light-content' : 'dark-content'}
      backgroundColor={backgroundColor?.toString() ?? '#FFFFFF'}
      translucent={Platform.OS === 'android'}
    />
  );
}
