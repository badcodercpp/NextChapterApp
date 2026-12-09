import type { KeyboardAwareScrollViewProps } from 'react-native-keyboard-controller';

export type AppKeyboardAwareViewProps = KeyboardAwareScrollViewProps & {
  children: React.ReactNode;
};
