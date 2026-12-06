import { APP_SUPPORTED_THEMES, AppTheme } from '@/features/Settings/constants';
import { useCallback, useOptimistic, useTransition } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { AppDispatch } from '@/state';
import { getThemeMetadata } from '@/utils';
import { selectCurrentTheme } from '@/state/selectors/local/preferences';
import { setThemePreference } from '@/state/slices/local/preferences';
import { showToast } from '@/components';
import { useTranslation } from 'react-i18next';
import { useUpdateApplicationMetadataMutation } from '@/__generated__/graphql';

export const useOptimisticTheme = () => {
  const [isPending, startTransition] = useTransition();

  const dispatch = useDispatch<AppDispatch>();
  const theme = useSelector(selectCurrentTheme);
  const { t } = useTranslation();

  const [optimisticTheme, addOptimisticTheme] = useOptimistic(
    theme,
    (_currentTheme, newTheme: AppTheme) => newTheme,
  );

  const [triggerUpdateApplicationMetadataMutation] =
    useUpdateApplicationMetadataMutation();

  const selectedTheme =
    APP_SUPPORTED_THEMES.find(item => item.value === optimisticTheme)?.label ??
    'System default';

  const changeAppTheme = useCallback(
    (newTheme: AppTheme) => {
      startTransition(async () => {
        addOptimisticTheme(newTheme);
        dispatch(setThemePreference(newTheme));
        try {
          await triggerUpdateApplicationMetadataMutation({
            input: {
              theme: getThemeMetadata(newTheme),
            },
          }).unwrap();
        } catch (error) {
          console.log('error', error);
          showToast(t('app.locale.toast.themeUpdateFailed'), 'error');
        }
      });
    },
    [addOptimisticTheme, dispatch, t, triggerUpdateApplicationMetadataMutation],
  );

  return { optimisticTheme, changeAppTheme, isPending, selectedTheme };
};
