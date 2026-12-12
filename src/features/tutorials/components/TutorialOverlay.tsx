import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { TutorialRect, TutorialStep } from '../types/tutorial.types';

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
  const { t } = useTranslation();

  const overlayRef = useRef<View>(null);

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

  const placement =
    step.placement === 'top' && y > TOOLTIP_HEIGHT + TOOLTIP_EDGE
      ? 'top'
      : 'bottom';

  const tooltipTop =
    placement === 'top'
      ? Math.max(TOOLTIP_EDGE, y - TOOLTIP_HEIGHT - TOOLTIP_GAP)
      : Math.min(height - TOOLTIP_HEIGHT - TOOLTIP_EDGE, bottom + TOOLTIP_GAP);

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
