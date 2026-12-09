import { AppKeyboardAwareViewProps } from './types';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import React from 'react';

export function AppKeyboardAwareView({
  children,
  ...props
}: AppKeyboardAwareViewProps) {
  return (
    <KeyboardAwareScrollView
      bottomOffset={20}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      {...props}
    >
      {children}
    </KeyboardAwareScrollView>
  );
}
