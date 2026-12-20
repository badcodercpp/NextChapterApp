import type { RefObject } from 'react';
import type { ViewShotRef } from 'react-native-view-shot';

export interface UseShareViewAsPdfOptions {
  fileName?: string;
  paperSize?: 'A4' | 'Letter' | 'Legal';
  shareTitle?: string;
}

export interface UseShareViewAsPdfReturn {
  viewShotRef: RefObject<ViewShotRef | HTMLElement | null>;
  captureAndSharePdf: () => Promise<void>;
  isGenerating: boolean;
  handleSharePress: () => Promise<void>;
}

export declare function useShareViewAsPdf(
  options?: UseShareViewAsPdfOptions,
): UseShareViewAsPdfReturn;
