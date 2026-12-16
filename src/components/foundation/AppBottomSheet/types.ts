import { ReactNode } from 'react';

export interface AppBottomSheetProps {
  visible: boolean;
  onClose(): void;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  scrollable?: boolean;
  /** Extra class names for the sheet container. */
  className?: string;
}
