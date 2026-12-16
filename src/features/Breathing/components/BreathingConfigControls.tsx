import {
  BREATHING_ANIMATION_STYLES,
  BREATHING_DURATIONS_MINUTES,
  BreathingAnimationStyle,
  BreathingDurationMinutes,
  BreathingPattern,
} from '../types';
import { AppIcon, AppPressable, AppText } from '@/components';
import { Minus, Plus, ShieldAlert } from 'lucide-react-native';

import { CUSTOM_PATTERN_LIMITS } from '../data';
import { PreviewBreathingVisual } from './BreathingVisual';
import React from 'react';
import { View } from 'react-native';
import { cn } from '@/utils';
import { useTranslation } from 'react-i18next';

interface DurationSelectorProps {
  value: BreathingDurationMinutes;
  onChange(value: BreathingDurationMinutes): void;
}

export function DurationSelector({ value, onChange }: DurationSelectorProps) {
  const { t } = useTranslation();
  return (
    <View className="flex-row justify-between">
      {BREATHING_DURATIONS_MINUTES.map(minutes => {
        const selected = minutes === value;
        return (
          <AppPressable
            key={minutes}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={t('app.locale.calm.minutesShort', {
              count: minutes,
            })}
            onPress={() => onChange(minutes)}
            className={cn(
              'h-16 flex-1 items-center justify-center rounded-[18px] border',
              selected
                ? 'border-primary-v2 bg-primary-v2/20'
                : 'border-primary-v2/25 bg-background-v2',
              minutes !==
                BREATHING_DURATIONS_MINUTES[
                  BREATHING_DURATIONS_MINUTES.length - 1
                ] && 'mr-2',
            )}
          >
            <AppText
              variant="xl"
              className={cn(
                'font-bold',
                selected ? 'text-link-v2' : 'text-text-v2',
              )}
            >
              {minutes}
            </AppText>
            <AppText variant="xs" className="text-text-muted-v2">
              {t('app.locale.breathing.min')}
            </AppText>
          </AppPressable>
        );
      })}
    </View>
  );
}

interface AnimationStyleSelectorProps {
  value: BreathingAnimationStyle;
  pattern: BreathingPattern;
  onChange(value: BreathingAnimationStyle): void;
}

export function AnimationStyleSelector({
  value,
  pattern,
  onChange,
}: AnimationStyleSelectorProps) {
  const { t } = useTranslation();
  return (
    <View className="flex-row justify-between">
      {BREATHING_ANIMATION_STYLES.map((style, index) => {
        const selected = style === value;
        return (
          <AppPressable
            key={style}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={t(`app.locale.breathing.animation.${style}`)}
            onPress={() => onChange(style)}
            className={cn(
              'flex-1 items-center rounded-[20px] border py-3',
              selected
                ? 'border-primary-v2 bg-primary-v2/20'
                : 'border-primary-v2/25 bg-background-v2',
              index < BREATHING_ANIMATION_STYLES.length - 1 && 'mr-2',
            )}
          >
            <PreviewBreathingVisual
              style={style}
              pattern={pattern}
              size={56}
              active={selected}
            />
            <AppText
              variant="xs"
              className={cn(
                'mt-2 font-semibold',
                selected ? 'text-link-v2' : 'text-text-v2',
              )}
            >
              {t(`app.locale.breathing.animation.${style}`)}
            </AppText>
          </AppPressable>
        );
      })}
    </View>
  );
}

interface StepperProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange(value: number): void;
}

function Stepper({ label, value, min, max, onChange }: StepperProps) {
  return (
    <View className="flex-row items-center justify-between py-2">
      <AppText variant="md" className="text-text-v2">
        {label}
      </AppText>
      <View className="flex-row items-center">
        <AppPressable
          accessibilityRole="button"
          accessibilityLabel={`${label} -`}
          disabled={value <= min}
          onPress={() => onChange(Math.max(min, value - 1))}
          className="h-9 w-9 items-center justify-center rounded-full border border-primary-v2/30"
        >
          <AppIcon icon={Minus} size={16} className="text-link-v2" />
        </AppPressable>
        <AppText
          variant="lg"
          className="w-12 text-center font-bold text-text-v2"
        >
          {value}s
        </AppText>
        <AppPressable
          accessibilityRole="button"
          accessibilityLabel={`${label} +`}
          disabled={value >= max}
          onPress={() => onChange(Math.min(max, value + 1))}
          className="h-9 w-9 items-center justify-center rounded-full border border-primary-v2/30"
        >
          <AppIcon icon={Plus} size={16} className="text-link-v2" />
        </AppPressable>
      </View>
    </View>
  );
}

interface CustomPatternEditorProps {
  value: BreathingPattern;
  onChange(value: BreathingPattern): void;
}

export function CustomPatternEditor({
  value,
  onChange,
}: CustomPatternEditorProps) {
  const { t } = useTranslation();
  const limits = CUSTOM_PATTERN_LIMITS;
  return (
    <View className="rounded-[22px] border border-primary-v2/25 bg-background-v2 px-4 py-2">
      <Stepper
        label={t('app.locale.breathing.phase.inhale')}
        value={value.inhaleSeconds}
        min={limits.inhaleSeconds.min}
        max={limits.inhaleSeconds.max}
        onChange={inhaleSeconds => onChange({ ...value, inhaleSeconds })}
      />
      <Stepper
        label={t('app.locale.breathing.phase.hold')}
        value={value.holdSeconds}
        min={limits.holdSeconds.min}
        max={limits.holdSeconds.max}
        onChange={holdSeconds => onChange({ ...value, holdSeconds })}
      />
      <Stepper
        label={t('app.locale.breathing.phase.exhale')}
        value={value.exhaleSeconds}
        min={limits.exhaleSeconds.min}
        max={limits.exhaleSeconds.max}
        onChange={exhaleSeconds => onChange({ ...value, exhaleSeconds })}
      />
      <Stepper
        label={t('app.locale.breathing.phase.rest')}
        value={value.restSeconds}
        min={limits.restSeconds.min}
        max={limits.restSeconds.max}
        onChange={restSeconds => onChange({ ...value, restSeconds })}
      />
    </View>
  );
}

export function SafetyNotice() {
  const { t } = useTranslation();
  return (
    <View
      accessibilityRole="text"
      className="flex-row rounded-[20px] border border-primary-v2/20 bg-primary-v2/5 p-4"
    >
      <AppIcon icon={ShieldAlert} size={18} className="mt-0.5 text-link-v2" />
      <View className="ml-3 flex-1">
        <AppText variant="sm" className="leading-5 text-text-v2">
          {t('app.locale.breathing.safety.message')}
        </AppText>
        <AppText variant="xs" className="mt-2 leading-4 text-text-muted-v2">
          {t('app.locale.breathing.safety.conditions')}
        </AppText>
      </View>
    </View>
  );
}
