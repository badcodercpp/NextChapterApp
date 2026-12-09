import { Animated, Easing, Image, StyleSheet, View } from 'react-native';
import { useEffect, useRef } from 'react';

import { AppText } from '../AppText';
import LinearGradient from 'react-native-linear-gradient';
import { useTranslation } from 'react-i18next';

type Props = {
  title?: string;
  subtitle?: string;
};

const RING = 100;

export function AppScreenLoader({ title, subtitle }: Props) {
  const { t } = useTranslation();

  const titleLabel = title || t('app.locale.screen.misc.settingEverythingUp');

  const subtitleLabel =
    subtitle || t('app.locale.screen.misc.thisMayTakeAWhile');

  const spin = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const spinLoop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 1800,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );

    spinLoop.start();
    pulseLoop.start();

    return () => {
      spinLoop.stop();
      pulseLoop.stop();
    };
  }, [spin, pulse]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const glowOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.35, 0.8],
  });

  return (
    <View
      className="flex-1 items-center justify-center"
      accessibilityRole="progressbar"
      accessibilityLabel={titleLabel}
    >
      <LinearGradient
        colors={['#140F2B', '#1B1038', '#140F2B']}
        style={StyleSheet.absoluteFill}
      />

      <View
        pointerEvents="none"
        className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/20"
      />

      <View
        pointerEvents="none"
        className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-primary/20"
      />

      {/* Animated loader */}
      <View
        className="items-center justify-center"
        style={{ width: RING, height: RING }}
      >
        <Animated.View
          className="absolute h-36 w-36 rounded-full bg-primary/40"
          style={{ opacity: glowOpacity }}
        />

        <View
          className="absolute rounded-full border border-primary/30"
          style={{ width: RING, height: RING }}
        />

        <Animated.View
          className="absolute rounded-full border-2 border-transparent border-l-[#C084FC] border-t-[#C084FC]"
          style={{
            width: RING,
            height: RING,
            transform: [{ rotate }],
          }}
        />

        <View className="h-[72px] w-[72px] items-center justify-center rounded-full border border-white/15 bg-white/10">
          {/* <AppIcon icon={Flower2} size={32} className="text-primary" /> */}
          <Image
            source={require('@/assets/images/logo.png')}
            resizeMode="contain"
            className="h-12 w-12 rounded-full"
            accessibilityLabel="KhudSe logo"
          />
        </View>
      </View>

      {/* Startup message */}
      <View className="mt-12 items-center px-6">
        <AppText
          variant="xl"
          className="text-center font-semibold text-text-v2"
        >
          {titleLabel}
        </AppText>

        <AppText variant="md" className="mt-2 text-center text-text-v2">
          {subtitleLabel}
        </AppText>
      </View>
    </View>
  );
}
