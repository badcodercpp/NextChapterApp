import type * as ReactNavigation from '@react-navigation/native';

import { DarkTheme, DefaultTheme } from '@react-navigation/native';
import { useCSSVariable, useUniwind } from 'uniwind';

export const useNavigationTheme = (): ReactNavigation.Theme => {
  const { theme } = useUniwind();
  const backgroundColor = useCSSVariable('--color-background');

  return {
    ...(theme === 'dark' ? DarkTheme : DefaultTheme),
    colors: {
      ...(theme === 'dark' ? DarkTheme.colors : DefaultTheme.colors),
      background: backgroundColor?.toString() ?? '#FFFFFF',
    },
  };
};
