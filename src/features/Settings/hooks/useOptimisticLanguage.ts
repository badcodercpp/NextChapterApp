import {
  ApplicationLanguage,
  useUpdateApplicationMetadataMutation,
} from '@/__generated__/graphql';
import { useCallback, useOptimistic, useTransition } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { AppDispatch } from '@/state';
import { LANGUAGE_TO_APPLICATION_LANGUAGE } from '@/translation/constants';
import { TLanguageCode } from '@/translation/types';
import { availableLanguages } from '@/translation/config';
import i18n from '@/translation/i18n';
import { selectCurrentLanguage } from '@/state/selectors/local/preferences';
import { setLanguagePreference } from '@/state/slices/local/preferences';
import { showToast } from '@/components';
import { useTranslation } from 'react-i18next';

export const useOptimisticLanguage = () => {
  const [isPending, startTransition] = useTransition();
  const { t } = useTranslation();

  const dispatch = useDispatch<AppDispatch>();
  const language = useSelector(selectCurrentLanguage);

  const [optimisticLanguage, addOptimisticLanguage] = useOptimistic<
    TLanguageCode,
    TLanguageCode
  >(language, (_currentLanguage, newLanguage: TLanguageCode) => newLanguage);

  const [triggerUpdateApplicationMetadataMutation] =
    useUpdateApplicationMetadataMutation();

  const selectedLanguage =
    availableLanguages.find(item => item.code === optimisticLanguage)?.label ??
    'English';

  const changeAppLanguage = useCallback(
    (newLanguage: TLanguageCode) => {
      startTransition(async () => {
        addOptimisticLanguage(newLanguage);
        dispatch(setLanguagePreference(newLanguage));

        try {
          await i18n.changeLanguage(newLanguage);
          await triggerUpdateApplicationMetadataMutation({
            input: {
              language: LANGUAGE_TO_APPLICATION_LANGUAGE[
                newLanguage
              ] as ApplicationLanguage,
            },
          }).unwrap();
        } catch (error) {
          console.log('error', error);
          showToast(t('app.locale.toast.languageUpdateFailed'), 'error');
        }
      });
    },
    [
      addOptimisticLanguage,
      dispatch,
      t,
      triggerUpdateApplicationMetadataMutation,
    ],
  );

  return { optimisticLanguage, changeAppLanguage, isPending, selectedLanguage };
};
