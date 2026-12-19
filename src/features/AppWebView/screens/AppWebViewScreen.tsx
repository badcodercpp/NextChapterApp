import { AppWebViewType, appWebViewConfig } from './webview.types';
import React, { useState } from 'react';

import { APP_HOSTED_URL } from '@env';
import { AppText } from '@/components';
import { View } from 'react-native';
import WebView from 'react-native-webview';
import { useTranslation } from 'react-i18next';

interface AppWebViewScreenProps {
  route: {
    params: {
      type: AppWebViewType;
    };
  };
}

export function AppWebViewScreen({ route }: AppWebViewScreenProps) {
  const { type } = route?.params || {};
  const { t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(true);

  const config = appWebViewConfig?.[type];

  return (
    <View className="flex-1 bg-background">
      <WebView
        source={{ uri: config?.url ?? APP_HOSTED_URL }}
        startInLoadingState
        javaScriptEnabled
        domStorageEnabled
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        // eslint-disable-next-line react-native/no-inline-styles
        style={{ flex: 1 }}
        renderLoading={() => (
          <View className="flex-1 items-center justify-center">
            <AppText>{t('app.locale.appWebView.loading')}</AppText>
          </View>
        )}
        renderError={() => (
          <View className="flex-1 items-center justify-center p-6">
            <AppText className="text-xl font-semibold">
              {t('app.locale.appWebView.comingSoon')}
            </AppText>
            <AppText className="text-center text-muted-foreground mt-2">
              {t('app.locale.appWebView.comingSoonMessage')}
            </AppText>
          </View>
        )}
      />
      {loading && (
        <View className="absolute inset-0 items-center justify-center bg-background">
          <AppText>{t('app.locale.appWebView.loading')}</AppText>
        </View>
      )}
    </View>
  );
}
