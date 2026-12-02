// /**
//  * Sample React Native App
//  * https://github.com/facebook/react-native
//  *
//  * @format
//  */
//@ts-ignore
import './src/global.css';

import { AppStatusBar, ToastProvider } from '@/components';
import { persistor, store } from '@/state';

import { AppPrefrencesProvider } from '@/prefrences';
import { MasterFormProvider } from '@/form';
import { NetworkProvider } from '@/hooks/NetworkProvider';
import { PersistGate } from 'redux-persist/integration/react';
import { Provider } from 'react-redux';
import RootNavigator from './src/navigation/RootStack/RootNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Uniwind } from 'uniwind';
import { View } from 'react-native';
import { useGoogleAuthConfiguration } from '@/hooks/useGoogleAuthConfiguration';

// Use dark during startup; AppThemeProvider restores the user's saved choice.
Uniwind.setTheme('dark');

function App() {
  useGoogleAuthConfiguration();
  return (
    <>
      <AppStatusBar />
      <Provider store={store}>
        {/** enable this for persist */}
        <PersistGate
          loading={
            <View className="flex-1 bg-background">
              <AppStatusBar />
            </View>
          }
          persistor={persistor}
        >
          <AppPrefrencesProvider>
            <SafeAreaProvider>
              <MasterFormProvider>
                <NetworkProvider>
                  <RootNavigator />
                </NetworkProvider>
              </MasterFormProvider>
              <ToastProvider />
            </SafeAreaProvider>
          </AppPrefrencesProvider>
        </PersistGate>
      </Provider>
    </>
  );
}

export default App;
