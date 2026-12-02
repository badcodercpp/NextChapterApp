import { Image, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { useCSSVariable } from 'uniwind';

export function LandingBackground() {
  const background = useCSSVariable('--color-background-v2');

  if (typeof background !== 'string') {
    throw new Error(
      'The landing background color must be defined in global.css',
    );
  }

  return (
    <View
      pointerEvents="none"
      accessible={false}
      className="absolute bottom-0 left-0 right-0 h-[65%] overflow-hidden"
    >
      <Image
        source={require('@/assets/images/landing-background.png')}
        resizeMode="cover"
        className="absolute inset-0 h-full w-full"
        style={{
          transform: [{ scale: 1.05 }],
        }}
      />

      <View className="absolute inset-0">
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient
              id="landing-artwork-fade"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <Stop offset="0%" stopColor={background} stopOpacity={1} />
              <Stop offset="18%" stopColor={background} stopOpacity={0} />
              <Stop offset="65%" stopColor={background} stopOpacity={0} />
              <Stop offset="85%" stopColor={background} stopOpacity={0.8} />
              <Stop offset="100%" stopColor={background} stopOpacity={1} />
            </LinearGradient>
          </Defs>

          <Rect width="100%" height="100%" fill="url(#landing-artwork-fade)" />
        </Svg>
      </View>
    </View>
  );
}
