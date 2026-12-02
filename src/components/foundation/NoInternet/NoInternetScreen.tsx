import { ActivityIndicator, Pressable, View } from 'react-native';
import { RefreshCw, WifiOff } from 'lucide-react-native';

import { AppText } from '@/components';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

interface NoInternetScreenProps {
  onRetry: () => void;
  isChecking: boolean;
}

export function NoInternetScreen({
  onRetry,
  isChecking,
}: NoInternetScreenProps) {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 items-center justify-center px-8">
        <View className="mb-7 h-26 w-26 items-center justify-center rounded-full bg-primary/10">
          <WifiOff size={42} color="#8B5CF6" strokeWidth={1.7} />
        </View>

        <AppText variant="2xl" className="mb-3 text-center font-bold">
          You're offline
        </AppText>

        <AppText
          variant="lg"
          className="max-w-80 text-center leading-6 text-muted-foreground"
        >
          It looks like you've lost your internet connection. Check your
          connection and try again.
        </AppText>

        <Pressable
          onPress={onRetry}
          disabled={isChecking}
          className="mt-8 h-13 min-w-40 flex-row items-center justify-center gap-2 rounded-xl bg-primary px-6 active:opacity-80 disabled:opacity-60"
        >
          {isChecking ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <RefreshCw size={18} color="#FFFFFF" />

              <AppText
                variant="sm"
                className="font-semibold text-muted-foreground"
              >
                Try again
              </AppText>
            </>
          )}
        </Pressable>

        <AppText
          variant="xs"
          className="absolute bottom-7 px-8 text-center text-muted-foreground"
        >
          The journey back to you continues when you're connected.
        </AppText>
      </View>
    </SafeAreaView>
  );
}
