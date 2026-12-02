import React, { useCallback, useEffect, useLayoutEffect } from 'react';
import { Uniwind, useUniwind } from 'uniwind';
import {
  selectCurrentLanguage,
  selectCurrentTheme,
} from '@/state/selectors/local/preferences';
import {
  setLanguagePreference,
  setThemePreference,
} from '@/state/slices/local/preferences';
import { useDispatch, useSelector } from 'react-redux';

import { APPLICATION_LANGUAGE_TO_APP_LANGUAGE } from '@/translation/constants';
import { AppDispatch } from '@/state';
import { AppStatusBar } from '@/components';
import { TLanguageCode } from '@/translation/types';
import { getThemeMetadataFromApi } from '@/utils';
import i18n from '@/translation/i18n';
import { selectApplicationMetadata } from '@/state/selectors';

export function AppPrefrencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const selectedTheme = useSelector(selectCurrentTheme);
  const selectedLanguage = useSelector(selectCurrentLanguage);
  const { data: applicationMetadata } = useSelector(selectApplicationMetadata);

  const syncApplicationMetadata = useCallback(() => {
    if (!applicationMetadata) {
      return;
    }
    const { theme, language } = applicationMetadata;
    const themeForApp = getThemeMetadataFromApi(theme);
    const languageForApp = APPLICATION_LANGUAGE_TO_APP_LANGUAGE[language];
    dispatch(setThemePreference(themeForApp));
    dispatch(setLanguagePreference(languageForApp));
  }, [applicationMetadata, dispatch]);

  const handleLanguageChange = useCallback(async (code: TLanguageCode) => {
    await i18n.changeLanguage(code);
  }, []);

  const { theme } = useUniwind();

  useLayoutEffect(() => {
    if (theme !== selectedTheme) {
      Uniwind.setTheme(selectedTheme);
    }
  }, [selectedTheme, theme]);

  useEffect(() => {
    handleLanguageChange(selectedLanguage);
  }, [handleLanguageChange, selectedLanguage]);

  useEffect(() => {
    syncApplicationMetadata();
  }, [syncApplicationMetadata]);

  return (
    <>
      <AppStatusBar />
      {children}
    </>
  );
}
