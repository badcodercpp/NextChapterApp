import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

import type { MeditationArtworkStyle } from '../types';
import React from 'react';
import { View } from 'react-native';
import { cn } from '@/utils';
import { useCalmPalette } from '@/features/CalmSpace/hooks/useCalmPalette';

interface MeditationArtworkProps {
  style: MeditationArtworkStyle;
  className?: string;
  /** Rounded corners are applied by the parent; this just fills it. */
  size?: number;
}

/**
 * Original, theme-aware generative artwork. Every style is drawn from the
 * primary colour so it stays consistent with the app and needs no licensed
 * imagery.
 */
export function MeditationArtwork({
  style,
  className,
  size,
}: MeditationArtworkProps) {
  const palette = useCalmPalette();
  const id = `art-${style}`;
  const primary = palette.primary;
  const surface = palette.surface;

  return (
    <View
      pointerEvents="none"
      accessible={false}
      className={cn('overflow-hidden', className)}
      style={size ? { width: size, height: size } : undefined}
    >
      {/* Keyed by colour so react-native-svg repaints on theme change. */}
      <Svg
        key={`${primary}-${surface}`}
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
      >
        <Defs>
          <LinearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={primary} stopOpacity={0.55} />
            <Stop offset="1" stopColor={surface} stopOpacity={1} />
          </LinearGradient>
          <RadialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={primary} stopOpacity={0.9} />
            <Stop offset="1" stopColor={primary} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width="100" height="100" fill={`url(#${id}-bg)`} />

        {style === 'dawn' && (
          <>
            <Circle cx={50} cy={62} r={34} fill={`url(#${id}-glow)`} />
            <Circle cx={50} cy={62} r={16} fill={primary} fillOpacity={0.9} />
            <Path
              d="M-5 78 C20 66 40 70 60 80 C80 90 95 84 105 78 L105 105 L-5 105 Z"
              fill={surface}
              fillOpacity={0.9}
            />
            <Path
              d="M-5 88 C25 80 50 92 75 86 C90 82 100 86 105 90 L105 105 L-5 105 Z"
              fill={primary}
              fillOpacity={0.35}
            />
          </>
        )}

        {style === 'dusk' && (
          <>
            {[70, 56, 42, 28].map((r, index) => (
              <Circle
                key={r}
                cx={30}
                cy={30}
                r={r}
                fill={primary}
                fillOpacity={0.08 + index * 0.06}
              />
            ))}
            <Circle cx={72} cy={66} r={9} fill={primary} fillOpacity={0.85} />
            <Circle cx={72} cy={66} r={16} fill={`url(#${id}-glow)`} />
          </>
        )}

        {style === 'ocean' && (
          <>
            {[0, 1, 2, 3, 4].map(index => (
              <Path
                key={index}
                d={`M-5 ${50 + index * 12} C20 ${42 + index * 12} 35 ${
                  58 + index * 12
                } 55 ${50 + index * 12} C75 ${42 + index * 12} 90 ${
                  58 + index * 12
                } 105 ${50 + index * 12} L105 105 L-5 105 Z`}
                fill={primary}
                fillOpacity={0.12 + index * 0.1}
              />
            ))}
            <Circle cx={74} cy={24} r={10} fill={primary} fillOpacity={0.5} />
          </>
        )}

        {style === 'moon' && (
          <>
            <Circle cx={64} cy={36} r={20} fill={primary} fillOpacity={0.9} />
            <Circle cx={72} cy={30} r={18} fill={surface} fillOpacity={0.95} />
            {[
              [14, 20, 1.6],
              [30, 12, 1.1],
              [22, 48, 1.3],
              [86, 70, 1.4],
              [40, 80, 1.0],
              [10, 70, 1.2],
            ].map(([cx, cy, r]) => (
              <Circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r={r}
                fill={primary}
                fillOpacity={0.7}
              />
            ))}
            <Ellipse
              cx={50}
              cy={104}
              rx={70}
              ry={22}
              fill={primary}
              fillOpacity={0.25}
            />
          </>
        )}

        {style === 'bloom' && (
          <>
            {[0, 60, 120, 180, 240, 300].map(angle => (
              <Ellipse
                key={angle}
                cx={50}
                cy={34}
                rx={10}
                ry={26}
                fill={primary}
                fillOpacity={0.35}
                transform={`rotate(${angle} 50 56)`}
              />
            ))}
            <Circle cx={50} cy={56} r={10} fill={primary} fillOpacity={0.95} />
          </>
        )}

        {style === 'horizon' && (
          <>
            <Rect
              x={0}
              y={54}
              width={100}
              height={46}
              fill={primary}
              fillOpacity={0.22}
            />
            <Path
              d="M-5 54 L105 54"
              stroke={primary}
              strokeOpacity={0.6}
              strokeWidth={0.8}
            />
            <Circle cx={50} cy={54} r={18} fill={`url(#${id}-glow)`} />
            <Path
              d="M0 54 A50 18 0 0 1 100 54 Z"
              fill={primary}
              fillOpacity={0.6}
            />
            <Path
              d="M-5 72 C25 64 45 78 70 70 C85 66 95 70 105 68 L105 105 L-5 105 Z"
              fill={surface}
              fillOpacity={0.7}
            />
          </>
        )}

        {style === 'mist' && (
          <>
            {[
              [20, 30, 30, 12],
              [68, 44, 36, 14],
              [34, 66, 40, 12],
              [78, 84, 34, 10],
            ].map(([cx, cy, rx, ry], index) => (
              <Ellipse
                key={index}
                cx={cx}
                cy={cy}
                rx={rx}
                ry={ry}
                fill={primary}
                fillOpacity={0.14 + index * 0.08}
              />
            ))}
            <Path
              d="M-5 92 L20 70 L34 82 L52 60 L70 78 L86 66 L105 86 L105 105 L-5 105 Z"
              fill={surface}
              fillOpacity={0.85}
            />
          </>
        )}

        {style === 'ember' && (
          <>
            <Circle cx={50} cy={70} r={40} fill={`url(#${id}-glow)`} />
            <Path
              d="M50 24 C60 40 70 46 66 62 C63 74 54 80 50 82 C46 80 37 74 34 62 C30 46 40 40 50 24 Z"
              fill={primary}
              fillOpacity={0.9}
            />
            <Path
              d="M50 44 C55 52 60 56 58 64 C56 70 52 73 50 74 C48 73 44 70 42 64 C40 56 45 52 50 44 Z"
              fill={surface}
              fillOpacity={0.75}
            />
          </>
        )}
      </Svg>
    </View>
  );
}
