import { useCallback, useRef, useState } from 'react';

import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import { ViewShotRef } from 'react-native-view-shot';
import { createPdf } from 'react-native-pdf-from-image';
import { selectMe } from '@/state/selectors';
import { showToast } from '@/components';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

export const useShareViewAsPdf = ({
  fileName = 'recovery_progress',
  paperSize = 'A4',
  shareTitle,
}: {
  fileName?: string;
  paperSize?: 'A4' | 'Letter' | 'Legal';
  shareTitle?: string;
} = {}) => {
  const { t } = useTranslation();
  const shareTitleLabel =
    shareTitle || t('app.locale.modal.shareRecoveryProgressPdf');

  const { data: me } = useSelector(selectMe);
  const viewShotRef = useRef<ViewShotRef | null>(null);

  const [isGenerating, setIsGenerating] = useState(false);

  const shareFileName = `${me?.displayName?.split(' ')?.[0] ?? ''}_${fileName}`;

  const captureAndSharePdf = useCallback(async () => {
    if (!viewShotRef.current) {
      showToast(t('app.locale.toast.targetViewNotReady'), 'error');
      return;
    }

    setIsGenerating(true);

    let generatedPDFFilePath: string | undefined;
    let internalPdfPath: string | undefined;

    try {
      // 1. Capture the target view as a high-quality PNG
      const imageUri = await viewShotRef.current.capture();

      if (!imageUri) {
        throw new Error('View capture returned an empty image URI');
      }

      // 2. Convert the image into a PDF
      const result = await createPdf({
        imagePaths: [imageUri],
        name: shareFileName,
        // @ts-ignore
        paperSize,
      });

      const filePath = result?.filePath;

      if (!filePath) {
        throw new Error(
          `PDF generation returned an invalid file path: ${JSON.stringify(
            result,
          )}`,
        );
      }

      generatedPDFFilePath = filePath;

      // 3. Prepare the PDF in the app's internal cache directory
      internalPdfPath = `${RNFS.CachesDirectoryPath}/${shareFileName}.pdf`;

      // Remove an existing file before copying
      if (await RNFS.exists(internalPdfPath)) {
        await RNFS.unlink(internalPdfPath);
      }

      const sourcePdfPath = filePath.replace(/^file:\/\//, '');

      await RNFS.copyFile(sourcePdfPath, internalPdfPath);

      // Verify copied PDF
      if (!(await RNFS.exists(internalPdfPath))) {
        throw new Error('PDF copy failed');
      }

      // 4. Hide loader before opening native share sheet
      setIsGenerating(false);

      await new Promise<void>(resolve => {
        requestAnimationFrame(() => resolve());
      });

      // 5. Open native share sheet
      await Share.open({
        title: shareTitleLabel,
        url: `file://${internalPdfPath}`,
        type: 'application/pdf',
        failOnCancel: false,
      });
    } catch (error) {
      console.error('Capture & Share PDF Error:', error);

      showToast(t('app.locale.toast.couldNotGenerateOrSharePdf'), 'error');
    } finally {
      setIsGenerating(false);

      // 6. Clean up generated and copied PDFs
      const filesToCleanup = [generatedPDFFilePath, internalPdfPath].filter(
        (path): path is string => Boolean(path),
      );

      for (const filePath of new Set(filesToCleanup)) {
        const path = filePath.replace(/^file:\/\//, '');

        try {
          if (await RNFS.exists(path)) {
            await RNFS.unlink(path);
          }
        } catch (cleanupError) {
          console.warn(`Failed to clean up PDF: ${path}`, cleanupError);
        }
      }
    }
  }, [t, shareFileName, paperSize, shareTitleLabel]);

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
