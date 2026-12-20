import React from 'react';
import {
  View,
  type ViewProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

interface LinearGradientProps extends ViewProps {
  colors: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  locations?: number[];
  useAngle?: boolean;
  angle?: number;
  angleCenter?: { x: number; y: number };
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

export default function LinearGradient({
  colors,
  children,
  style,
  ...props
}: LinearGradientProps) {
  return (
    <View
      {...props}
      style={[
        style,
        {
          backgroundImage: `linear-gradient(135deg, ${colors.join(', ')})`,
        } as ViewStyle,
      ]}
    >
      {children}
    </View>
  );
}
