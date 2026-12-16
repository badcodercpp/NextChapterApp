import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { PanResponder, StyleSheet, View } from 'react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';

import { AppSliderProps } from './types';
import { cn } from '@/utils';
import { useCSSVariable } from 'uniwind';

const THUMB_SIZE = 22;
const TRACK_HEIGHT = 6;

const toColor = (value: unknown, fallback: string) =>
  typeof value === 'string' ? value : fallback;

export function AppSlider({
  value,
  minimumValue = 0,
  maximumValue = 1,
  step,
  disabled = false,
  onValueChange,
  onSlidingStart,
  onSlidingComplete,
  className,
  trackClassName,
  accessibilityLabel,
  thumbVisible = true,
}: AppSliderProps) {
  const [trackWidth, setTrackWidth] = useState(0);
  const trackRef = useRef<View>(null);
  const trackPageX = useRef(0);
  const sliding = useRef(false);
  const latest = useRef(value);
  const progress = useSharedValue(0);

  const [primary, onPrimary] = useCSSVariable([
    '--color-primary-v2',
    '--color-on-primary-v2',
  ]);
  const primaryColor = toColor(primary, '#7c3aed');
  const thumbColor = toColor(onPrimary, '#ffffff');

  const range = Math.max(maximumValue - minimumValue, Number.EPSILON);
  const toRatio = (v: number) =>
    Math.min(1, Math.max(0, (v - minimumValue) / range));

  useEffect(() => {
    if (!sliding.current) {
      latest.current = value;
      progress.value = withTiming(toRatio(value), { duration: 120 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, minimumValue, maximumValue]);

  const callbacks = useRef({
    onValueChange,
    onSlidingStart,
    onSlidingComplete,
  });
  callbacks.current = { onValueChange, onSlidingStart, onSlidingComplete };

  const panResponder = useMemo(() => {
    const valueFromPageX = (pageX: number) => {
      if (trackWidth <= 0) {
        return latest.current;
      }
      const ratio = Math.min(
        1,
        Math.max(0, (pageX - trackPageX.current) / trackWidth),
      );
      let next = minimumValue + ratio * range;
      if (step && step > 0) {
        next = Math.round(next / step) * step;
      }
      return Math.min(maximumValue, Math.max(minimumValue, next));
    };

    const update = (pageX: number) => {
      const next = valueFromPageX(pageX);
      latest.current = next;
      progress.value = toRatio(next);
      callbacks.current.onValueChange?.(next);
    };

    const finish = () => {
      sliding.current = false;
      callbacks.current.onSlidingComplete?.(latest.current);
    };

    return PanResponder.create({
      onStartShouldSetPanResponder: () => !disabled,
      onMoveShouldSetPanResponder: () => !disabled,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: evt => {
        sliding.current = true;
        callbacks.current.onSlidingStart?.();
        const pageX = evt.nativeEvent.pageX;
        trackRef.current?.measureInWindow(x => {
          trackPageX.current = x;
          update(pageX);
        });
      },
      onPanResponderMove: (_evt, gesture) => update(gesture.moveX),
      onPanResponderRelease: (evt, gesture) => {
        update(gesture.moveX || evt.nativeEvent.pageX);
        finish();
      },
      onPanResponderTerminate: finish,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackWidth, disabled, minimumValue, maximumValue, step]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: progress.value * trackWidth - THUMB_SIZE / 2 }],
  }));

  return (
    <View
      {...panResponder.panHandlers}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{
        min: minimumValue,
        max: maximumValue,
        now: value,
      }}
      className={cn('justify-center py-3', disabled && 'opacity-50', className)}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <View
        ref={trackRef}
        onLayout={event => setTrackWidth(event.nativeEvent.layout.width)}
        className={cn(
          'w-full overflow-hidden rounded-full bg-primary-v2/20',
          trackClassName,
        )}
        style={{ height: TRACK_HEIGHT }}
      >
        <Animated.View
          style={[
            fillStyle,
            { height: TRACK_HEIGHT, backgroundColor: primaryColor },
          ]}
        />
      </View>
      {thumbVisible && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.thumb,
            thumbStyle,
            { backgroundColor: thumbColor, borderColor: primaryColor },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  thumb: {
    position: 'absolute',
    left: 0,
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    borderWidth: 3,
  },
});
