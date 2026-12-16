import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { AppKeyboardAwareView } from '@/components/foundation/AppKeyboardAwareView';
import { AppScreenProps } from './types';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import React from 'react';
import { TAB_BAR_HEIGHT } from '@/navigation/constants';
import { StyleSheet, View } from 'react-native';
import { cn } from '@/utils';

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});

export function AppScreen({
  children,
  scroll = false,
  keyboard = false,
  safeArea = true,
  safeTop = true,
  safeBottom = true,
  className,
  contentClassName,
  scrollProps,
  considerTabBar = false,
  ...props
}: AppScreenProps) {
  const insets = useSafeAreaInsets();

  const Container = safeArea ? SafeAreaView : View;

  const content = scroll ? (
    <AppKeyboardAwareView
      {...scrollProps}
      contentContainerClassName={cn('flex-grow', contentClassName)}
      className="flex-1"
      style={styles.flex}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </AppKeyboardAwareView>
  ) : (
    <View className={cn('flex-1', contentClassName)} style={styles.flex}>
      {children}
    </View>
  );

  const screen = (
    <Container
      {...props}
      className={cn('flex-1 bg-background', className)}
      // eslint-disable-next-line react-native/no-inline-styles
      style={{
        flex: 1,
        paddingTop: safeTop ? insets.top : 0,
        paddingBottom: safeBottom
          ? insets.bottom + (considerTabBar ? TAB_BAR_HEIGHT : 0)
          : 0,
      }}
    >
      {content}
    </Container>
  );

  if (!keyboard) {
    return screen;
  }

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior="padding"
      keyboardVerticalOffset={16}
    >
      {screen}
    </KeyboardAvoidingView>
  );
}
