// src/providers/NetworkProvider.tsx

import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import React, {
  PropsWithChildren,
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { StyleSheet, View } from 'react-native';

import { NoInternetScreen } from '@/components';

interface NetworkContextValue {
  isConnected: boolean;
  isInternetReachable: boolean | null;
  isOffline: boolean;
  isChecking: boolean;
  retryConnection: () => Promise<void>;
}

export const NetworkContext = createContext<NetworkContextValue | null>(null);

export function NetworkProvider({ children }: PropsWithChildren) {
  const [networkState, setNetworkState] = useState<NetInfoState | null>(null);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setNetworkState(state);
      setIsChecking(false);
    });

    return unsubscribe;
  }, []);

  const retryConnection = useCallback(async () => {
    try {
      setIsChecking(true);

      const state = await NetInfo.fetch();
      setNetworkState(state);
    } catch (error) {
      console.warn('Unable to check network connection:', error);
    } finally {
      setIsChecking(false);
    }
  }, []);

  const isConnected = networkState?.isConnected === true;
  const isInternetReachable = networkState?.isInternetReachable ?? null;

  const isOffline =
    networkState !== null &&
    (networkState.isConnected === false ||
      networkState.isInternetReachable === false);

  const value = useMemo<NetworkContextValue>(
    () => ({
      isConnected,
      isInternetReachable,
      isOffline,
      isChecking,
      retryConnection,
    }),
    [isConnected, isInternetReachable, isOffline, isChecking, retryConnection],
  );

  return (
    <NetworkContext.Provider value={value}>
      <View style={styles.container}>
        {children}

        {isOffline && (
          <View style={styles.overlay}>
            <NoInternetScreen
              onRetry={retryConnection}
              isChecking={isChecking}
            />
          </View>
        )}
      </View>
    </NetworkContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 9999,
    elevation: 9999,
  },
});
