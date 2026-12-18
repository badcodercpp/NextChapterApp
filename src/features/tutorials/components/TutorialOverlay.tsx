import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { TutorialRect, TutorialStep } from '../types/tutorial.types';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

interface TutorialOverlayProps {
  step: TutorialStep;
  rect: TutorialRect;
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onPrevious: () => void;
  onSkip: () => void;
}

const TOOLTIP_HEIGHT = 190;
const TOOLTIP_GAP = 16;
const TOOLTIP_EDGE = 24;

export function TutorialOverlay({
  step,
  rect,
  currentStep,
  totalSteps,
  onNext,
  onPrevious,
  onSkip,
}: TutorialOverlayProps) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  const overlayRef = useRef<View>(null);
  const [tooltipHeight, setTooltipHeight] = useState(TOOLTIP_HEIGHT);

  const [overlayPosition, setOverlayPosition] = useState({
    x: 0,
    y: 0,
    measured: false,
  });

  const measureOverlay = useCallback(() => {
    requestAnimationFrame(() => {
      overlayRef.current?.measureInWindow((x, y) => {
        setOverlayPosition({
          x,
          y,
          measured: true,
        });
      });
    });
  }, []);

  useEffect(() => {
    measureOverlay();
  }, [measureOverlay, width, height]);

  // Convert window coordinates into overlay-local coordinates.
  const x = rect.x - overlayPosition.x;
  const y = rect.y - overlayPosition.y;

  const right = x + rect.width;
  const bottom = y + rect.height;

  const targetWidth = rect.width;
  const targetHeight = rect.height;

  const minTop = Math.max(0, insets.top - overlayPosition.y) + TOOLTIP_EDGE;
  const maxTop = Math.max(
    minTop,
    height - overlayPosition.y - insets.bottom - tooltipHeight - TOOLTIP_EDGE,
  );
  const topPosition = y - tooltipHeight - TOOLTIP_GAP;
  const bottomPosition = bottom + TOOLTIP_GAP;
  const placement =
    step.placement === 'top'
      ? topPosition >= minTop || bottomPosition > maxTop
        ? 'top'
        : 'bottom'
      : bottomPosition <= maxTop || topPosition < minTop
      ? 'bottom'
      : 'top';

  const tooltipTop = Math.max(
    minTop,
    Math.min(maxTop, placement === 'top' ? topPosition : bottomPosition),
  );

  return (
    <View
      ref={overlayRef}
      collapsable={false}
      onLayout={measureOverlay}
      className="absolute inset-0"
      pointerEvents="box-none"
    >
      {overlayPosition.measured && (
        <>
          {/* Top dim area */}
          <View
            className="absolute left-0 top-0 bg-black/75"
            style={{
              width,
              height: Math.max(0, y),
            }}
          />

          {/* Left dim area */}
          <View
            className="absolute left-0 bg-black/75"
            style={{
              top: y,
              width: Math.max(0, x),
              height: targetHeight,
            }}
          />

          {/* Right dim area */}
          <View
            className="absolute bg-black/75"
            style={{
              left: right,
              top: y,
              width: Math.max(0, width - right),
              height: targetHeight,
            }}
          />

          {/* Bottom dim area */}
          <View
            className="absolute left-0 bg-black/75"
            style={{
              top: bottom,
              width,
              height: Math.max(0, height - bottom),
            }}
          />

          {/* Spotlight border */}
          <View
            pointerEvents="none"
            className="absolute rounded-xl border-2 border-primary"
            style={{
              left: x,
              top: y,
              width: targetWidth,
              height: targetHeight,
            }}
          />

          {/* Tooltip */}
          <View
            className="absolute left-5 right-5 rounded-xl border border-border bg-card p-5 shadow-xl"
            onLayout={event =>
              setTooltipHeight(event.nativeEvent.layout.height)
            }
            style={{
              top: tooltipTop,
            }}
          >
            {/* Header */}
            <View className="mb-3 flex-row items-center justify-between">
              <Text className="font-medium text-xs text-text-muted">
                {currentStep + 1} of {totalSteps}
              </Text>

              <Pressable onPress={onSkip} hitSlop={10}>
                <Text className="font-medium text-sm text-primary">Skip</Text>
              </Pressable>
            </View>

            {/* Title */}
            <Text className="mb-2 font-bold text-lg text-text">
              {t(step.title)}
            </Text>

            {/* Description */}
            <Text className="font-normal text-sm leading-body text-text-secondary">
              {t(step.description)}
            </Text>

            {/* Actions */}
            <View className="mt-5 flex-row items-center justify-end gap-5">
              {currentStep > 0 && (
                <Pressable onPress={onPrevious}>
                  <Text className="font-semibold text-sm text-text-secondary">
                    {t('app.locale.screen.tutorial.previous')}
                  </Text>
                </Pressable>
              )}

              <Pressable
                className="rounded-lg bg-primary px-5 py-3"
                onPress={onNext}
              >
                <Text className="font-semibold text-sm text-inverse">
                  {currentStep === totalSteps - 1
                    ? t('app.locale.screen.tutorial.gotIt')
                    : t('app.locale.screen.tutorial.next')}
                </Text>
              </Pressable>
            </View>
          </View>
        </>
      )}
    </View>
  );
}
