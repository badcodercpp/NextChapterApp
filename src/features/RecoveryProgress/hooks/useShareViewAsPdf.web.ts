import { useCallback, useRef, useState } from 'react';

import { showToast } from '@/components';
import { useTranslation } from 'react-i18next';

export const useShareViewAsPdf = ({
  fileName = 'recovery_progress',
}: //   paperSize = 'A4',
//   shareTitle,
{
  fileName?: string;
  paperSize?: 'A4' | 'Letter' | 'Legal';
  shareTitle?: string;
} = {}) => {
  const { t } = useTranslation();

  //   const shareTitleLabel =
  //     shareTitle || t('app.locale.modal.shareRecoveryProgressPdf');

  const viewShotRef = useRef<HTMLElement | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const captureAndSharePdf = useCallback(async () => {
    setIsGenerating(true);

    try {
      // Browser print dialog allows the user to save the page as PDF.
      document.title = fileName;

      const previousTitle = document.title;

      await new Promise<void>(resolve => {
        requestAnimationFrame(() => resolve());
      });

      window.print();

      document.title = previousTitle;
    } catch (error) {
      console.error('PDF Export Error:', error);

      showToast(t('app.locale.toast.couldNotGenerateOrSharePdf'), 'error');
    } finally {
      setIsGenerating(false);
    }
  }, [fileName, t]);

  const handleSharePress = useCallback(() => {
    return captureAndSharePdf();
  }, [captureAndSharePdf]);

  return {
    viewShotRef,
    captureAndSharePdf,
    isGenerating,
    handleSharePress,
  };
};
