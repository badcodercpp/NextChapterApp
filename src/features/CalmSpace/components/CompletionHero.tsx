import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import React, { useEffect } from 'react';

import { AppCard } from '@/components/foundation/AppCard';
import { AppIcon } from '@/components/foundation/AppIcon';
import { AppText } from '@/components/foundation/AppText';
import { LucideIcon, Sparkles } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { useCalmPalette } from '../hooks/useCalmPalette';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface CompletionHeroProps {
  icon: LucideIcon;
  eyebrow: string;
  heading: string;
  subtitle: string;
}

export function CompletionHero({
  icon,
  eyebrow,
  heading,
  subtitle,
}: CompletionHeroProps) {
  const palette = useCalmPalette();
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(0.4);
  const halo = useSharedValue(0.8);
  const haloOpacity = useSharedValue(0);

  useEffect(() => {
    if (reducedMotion) {
      scale.value = 1;
      haloOpacity.value = 0.25;
      return;
    }
    scale.value = withSpring(1, { damping: 12, stiffness: 140 });
    haloOpacity.value = withDelay(
      150,
      withRepeat(
        withSequence(
          withTiming(0.35, { duration: 1400, easing: Easing.out(Easing.quad) }),
          withTiming(0.08, { duration: 1400, easing: Easing.in(Easing.quad) }),
        ),
        -1,
        true,
      ),
    );
    halo.value = withDelay(
      150,
      withRepeat(
        withSequence(
          withTiming(1.25, {
            duration: 1400,
            easing: Easing.inOut(Easing.quad),
          }),
          withTiming(0.9, {
            duration: 1400,
            easing: Easing.inOut(Easing.quad),
          }),
        ),
        -1,
        true,
      ),
    );
  }, [reducedMotion, scale, halo, haloOpacity]);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  const haloStyle = useAnimatedStyle(() => ({
    transform: [{ scale: halo.value }],
    opacity: haloOpacity.value,
  }));

  return (
    <AppCard
      lockExempt
      className="items-center overflow-hidden rounded-[28px] border border-primary-v2/40 bg-background-v2 px-5 py-5"
    >
      <View
        pointerEvents="none"
        className="absolute inset-0 bg-primary-v2/10"
      />
      <View
        pointerEvents="none"
        className="absolute -bottom-24 -right-12 h-40 w-64 rounded-full bg-primary-v2/15"
      />
      <View
        pointerEvents="none"
        className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-primary-v2/10"
      />

      <View className="h-32 w-32 items-center justify-center">
        <Animated.View
          style={[styles.halo, haloStyle, { backgroundColor: palette.primary }]}
        />
        <View className="absolute h-28 w-28 rounded-full border border-primary-v2/25" />
        <Animated.View style={iconStyle}>
          <View className="h-24 w-24 items-center justify-center rounded-full border border-primary-v2/40 bg-primary-v2/20">
            <AppIcon icon={icon} size={52} className="text-link-v2" />
          </View>
        </Animated.View>
        <View className="absolute left-1 top-5">
          <AppIcon icon={Sparkles} size={18} className="text-link-v2" />
        </View>
        <View className="absolute bottom-4 right-1">
          <AppIcon icon={Sparkles} size={14} className="text-link-v2" />
        </View>
      </View>

      <AppText
        variant="xs"
        className="mt-2 text-center font-semibold uppercase tracking-widest text-link-v2"
      >
        {eyebrow}
      </AppText>
      <AppText
        variant="2xl"
        className="mt-1 max-w-[300px] text-center font-bold leading-9 text-text-v2"
      >
        {heading}
      </AppText>
      <AppText
        variant="sm"
        className="mt-1 max-w-[300px] text-center leading-6 text-text-muted-v2"
      >
        {subtitle}
      </AppText>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  halo: {
    position: 'absolute',
    width: 144,
    height: 144,
    borderRadius: 72,
  },
});
