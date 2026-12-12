/**
 * KhudSe React Native App
 * https://github.com/badcodercpp/NextChapterApp
 *
 * @format
 */

// @ts-ignore
import './src/global.css';

import { persistor, store } from '@/state';

import { AppPrefrencesProvider } from '@/prefrences';
import BootSplash from 'react-native-bootsplash';
import { GlobalFormDebugger } from '@/components/form-debugger';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { MasterFormProvider } from '@/form';
import { NetworkProvider } from '@/hooks/NetworkProvider';
import { PersistGate } from 'redux-persist/integration/react';
import { Provider } from 'react-redux';
import React from 'react';
import RootNavigator from './src/navigation/RootStack/RootNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ToastProvider } from '@/components';
import { TutorialProvider } from '@/features/tutorials';
import { Uniwind } from 'uniwind';
import { View } from 'react-native';
import { useGoogleAuthConfiguration } from '@/hooks/useGoogleAuthConfiguration';

// Use dark during startup; AppThemeProvider restores the user's saved choice.
Uniwind.setTheme('dark');

function App() {
  useGoogleAuthConfiguration();

  return (
    <Provider store={store}>
      <PersistGate
        loading={<View className="flex-1 bg-background" />}
        onBeforeLift={() => {
          return BootSplash.hide({ fade: true });
        }}
        persistor={persistor}
      >
        <AppPrefrencesProvider>
          <SafeAreaProvider>
            <TutorialProvider>
              <MasterFormProvider>
                {__DEV__ && <GlobalFormDebugger />}
                <NetworkProvider>
                  <KeyboardProvider>
                    <RootNavigator />
                  </KeyboardProvider>
                </NetworkProvider>
              </MasterFormProvider>
            </TutorialProvider>
            <ToastProvider />
          </SafeAreaProvider>
        </AppPrefrencesProvider>
      </PersistGate>
    </Provider>
  );
}

export default App;
