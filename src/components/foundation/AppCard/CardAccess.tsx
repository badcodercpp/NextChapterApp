import { Pressable, View } from 'react-native';
import React, { createContext, useContext } from 'react';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { AppIcon } from '../AppIcon';
import { AppText } from '../AppText';
import { LockKeyhole } from 'lucide-react-native';
import { useCSSVariable } from 'uniwind';
import { useTranslation } from 'react-i18next';

interface CardAccess {
  locked: boolean;
  openPremium: () => void;
}

export const CardAccessContext = createContext<CardAccess | null>(null);

export function useCardAccess() {
  return useContext(CardAccessContext);
}

export function CardLockOverlay({ onPress }: { onPress: () => void }) {
  const { t } = useTranslation();
  const label = t('app.locale.premium.unlockCard');
  const background = useCSSVariable('--color-background');
  const scrim = typeof background === 'string' ? background : '#141129';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      className="absolute inset-x-0 bottom-0 max-h-full items-center justify-end overflow-hidden rounded-b-[24px] px-3 pb-3 pt-10"
    >
      <View
        pointerEvents="none"
        accessible={false}
        className="absolute inset-0"
      >
        {/* Keyed by colour so react-native-svg repaints on theme change. */}
        <Svg key={scrim} width="100%" height="100%">
          <Defs>
            <LinearGradient id="card-lock-scrim" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={scrim} stopOpacity={0} />
              <Stop offset="0.6" stopColor={scrim} stopOpacity={0.92} />
              <Stop offset="1" stopColor={scrim} stopOpacity={1} />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#card-lock-scrim)" />
        </Svg>
      </View>
      <View className="max-w-full flex-row items-center rounded-full bg-primary px-4 py-2">
        <AppIcon icon={LockKeyhole} size={16} className="text-on-primary-v2" />
        <AppText
          variant="xs"
          className="ml-2 shrink text-center font-semibold text-on-primary-v2"
        >
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}

export function CardAccessBoundary({
  children,
}: {
  children: React.ReactNode;
}) {
  const access = useCardAccess();
  if (!access?.locked) {
    return <>{children}</>;
  }

  return (
    <View className="relative">
      <View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <CardAccessContext.Provider value={null}>
          {children}
        </CardAccessContext.Provider>
      </View>
      <CardLockOverlay onPress={access.openPremium} />
    </View>
  );
}
