import { AppKeyboardAwareView } from '@/components';
import { AppScreen } from '@/components/foundation/AppScreen';
import React from 'react';
import { View } from 'react-native';

interface AppAuthenticatedLayoutProps {
  children?: React.ReactNode;
  noBottomPadding?: boolean;
  withoutScrollView?: boolean;
  backgroundClassName?: string;
  keyboard?: boolean;
}

export function AppAuthenticatedLayout({
  children,
  noBottomPadding,
  withoutScrollView,
  backgroundClassName = 'bg-background',
  keyboard = true,
}: AppAuthenticatedLayoutProps) {
  return (
    <AppScreen
      safeBottom={true}
      safeTop={false}
      className={`flex-1 ${backgroundClassName}`}
      contentClassName={`flex-1 ${backgroundClassName}`}
      safeArea={false}
      keyboard={keyboard}
    >
      {withoutScrollView ? (
        <View className="flex-1 px-4">
          <View
            className={`flex-1 ${
              !noBottomPadding ? 'pb-20' : ''
            } ${backgroundClassName}`}
          >
            {children}
          </View>
        </View>
      ) : (
        <View className="flex-1 px-4">
          <AppKeyboardAwareView
            className="flex-1"
            contentContainerClassName={`flex-grow ${backgroundClassName}`}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <View
              className={`flex-1 ${
                !noBottomPadding ? 'pb-20' : ''
              } ${backgroundClassName}`}
            >
              {children}
            </View>
          </AppKeyboardAwareView>
        </View>
      )}
    </AppScreen>
  );
}
