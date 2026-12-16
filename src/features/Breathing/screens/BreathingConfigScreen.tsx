import {
  AnimationStyleSelector,
  CustomPatternEditor,
  DurationSelector,
  PreviewBreathingVisual,
  SafetyNotice,
} from '../components';
import {
  AppBottomSheet,
  AppButton,
  AppIcon,
  AppPressable,
  AppScreen,
  AppText,
  AppToggleRow,
} from '@/components';
import {
  BREATHING_EXERCISE_ICONS,
  applyHoldPreference,
  getBreathingExercise,
  patternHasHolds,
} from '../data';
import {
  Check,
  ChevronRight,
  Clock3,
  Music,
  Settings2,
  ShieldAlert,
  Volume2,
  VolumeX,
  Vibrate,
  Wind,
  X,
} from 'lucide-react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import {
  selectBreathingPreferences,
  selectCustomBreathingPattern,
} from '@/state/selectors';
import {
  setCustomBreathingPattern,
  updateBreathingPreferences,
} from '@/state/slices/local/breathing';
import { useDispatch, useSelector } from 'react-redux';

import type { AppDispatch } from '@/state';
import { BreathingRoutes } from '../navigation/BreathingRoutes';
import type { BreathingStackParamList } from '../navigation/BreathingStackParamList';
import {
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { useTranslation } from 'react-i18next';

type Props = NativeStackScreenProps<
  BreathingStackParamList,
  typeof BreathingRoutes.BreathingConfig
>;

export function BreathingConfigScreen({ navigation, route }: Props) {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const { width } = useWindowDimensions();
  const exercise = getBreathingExercise(route.params.exerciseId);
  const preferences = useSelector(selectBreathingPreferences);
  const customPattern = useSelector(selectCustomBreathingPattern);
  const [settings, setSettings] = useState(false);

  const basePattern = exercise.isCustom ? customPattern : exercise.pattern;
  const holdsAvailable = patternHasHolds(basePattern);
  const pattern = useMemo(
    () =>
      exercise.holdsOptional
        ? applyHoldPreference(basePattern, preferences.includeHolds)
        : basePattern,
    [basePattern, exercise.holdsOptional, preferences.includeHolds],
  );
  const ExerciseIcon = BREATHING_EXERCISE_ICONS[exercise.id];
  const visualSize = Math.min(width * 0.62, 240);
  const patternSummary = [
    pattern.inhaleSeconds,
    pattern.holdSeconds,
    pattern.exhaleSeconds,
    pattern.restSeconds,
  ]
    .filter((seconds, index) => index === 0 || seconds > 0)
    .join('–');

  const start = () =>
    navigation.navigate(BreathingRoutes.BreathingPlayer, {
      config: {
        exerciseId: exercise.id,
        pattern,
        durationSeconds: preferences.durationMinutes * 60,
        animationStyle: preferences.animationStyle,
        voiceGuidance: preferences.voiceGuidance,
        hapticFeedback: preferences.hapticFeedback,
        ambientSound: preferences.ambientSound,
      },
    });

  const togglePreference = (
    preference: 'voiceGuidance' | 'hapticFeedback' | 'ambientSound',
  ) =>
    dispatch(
      updateBreathingPreferences({
        [preference]: !preferences[preference],
      }),
    );

  return (
    <AppScreen safeArea={false} safeTop safeBottom className="bg-background-v2">
      <View pointerEvents="none" className="absolute inset-0 bg-primary-v2/5" />
      <View
        pointerEvents="none"
        className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-primary-v2/10"
      />
      <View
        pointerEvents="none"
        className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-primary-v2/10"
      />

      <View style={styles.screen}>
        <View style={styles.header}>
          <AppPressable
            accessibilityRole="button"
            accessibilityLabel={t('app.locale.common.close')}
            onPress={() => navigation.goBack()}
            className="h-11 w-11 items-center justify-center rounded-full bg-background-v2/70"
          >
            <AppIcon icon={X} size={22} className="text-text-v2" />
          </AppPressable>
          <View className="flex-row items-center">
            <AppPressable
              accessibilityRole="button"
              accessibilityState={{ selected: preferences.ambientSound }}
              accessibilityLabel={t('app.locale.breathing.config.ambient')}
              onPress={() => togglePreference('ambientSound')}
              className="h-11 w-11 items-center justify-center rounded-full bg-background-v2/70"
            >
              <AppIcon
                icon={preferences.ambientSound ? Volume2 : VolumeX}
                size={20}
                className={
                  preferences.ambientSound
                    ? 'text-link-v2'
                    : 'text-text-muted-v2'
                }
              />
            </AppPressable>
            <AppPressable
              accessibilityRole="button"
              accessibilityLabel={t('app.locale.breathing.player.settings')}
              onPress={() => setSettings(true)}
              className="ml-2 h-11 w-11 items-center justify-center rounded-full bg-background-v2/70"
            >
              <AppIcon icon={Settings2} size={20} className="text-text-v2" />
            </AppPressable>
          </View>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.hero}>
            <View
              style={{ width: visualSize, height: visualSize }}
              className="items-center justify-center"
            >
              <PreviewBreathingVisual
                style={preferences.animationStyle}
                pattern={pattern}
                size={visualSize}
              />
              <View pointerEvents="none" style={styles.visualIcon}>
                <AppIcon
                  icon={Wind}
                  size={40}
                  className={
                    preferences.animationStyle === 'orb'
                      ? 'text-on-primary-v2'
                      : 'text-link-v2'
                  }
                />
              </View>
            </View>
            <AppText
              variant="3xl"
              className="mt-1 text-center font-bold text-text-v2"
            >
              {t('app.locale.breathing.instruction.getReady')}
            </AppText>
            <AppText
              variant="sm"
              className="mt-1 max-w-[340px] text-center leading-5 text-text-muted-v2"
              numberOfLines={2}
            >
              {t(`app.locale.breathing.exercise.${exercise.id}.description`)}
            </AppText>
          </View>

          <View className="mt-4 flex-row items-stretch rounded-[24px] border border-primary-v2/20 bg-background-v2/65 px-2 py-3">
            <AppPressable
              accessibilityRole="button"
              accessibilityLabel={t('app.locale.breathing.config.duration')}
              onPress={() => setSettings(true)}
              className="flex-1 items-center justify-center px-1"
            >
              <AppIcon icon={Clock3} size={21} className="text-link-v2" />
              <AppText
                variant="md"
                className="mt-1 font-bold text-text-v2"
                numberOfLines={1}
              >
                {preferences.durationMinutes} {t('app.locale.breathing.min')}
              </AppText>
              <AppText
                variant="xs"
                className="text-center text-text-muted-v2"
                numberOfLines={1}
              >
                {t('app.locale.breathing.config.duration')}
              </AppText>
            </AppPressable>
            <View className="bg-primary-v2/20" style={styles.divider} />
            <View className="flex-1 items-center justify-center px-1">
              <AppIcon icon={Wind} size={22} className="text-link-v2" />
              <AppText
                variant="md"
                className="mt-1 font-bold text-text-v2"
                numberOfLines={1}
              >
                {patternSummary}
              </AppText>
              <AppText
                variant="xs"
                className="text-center text-text-muted-v2"
                numberOfLines={1}
              >
                {t('app.locale.breathing.phase.inhale')} ·{' '}
                {t('app.locale.breathing.phase.exhale')}
              </AppText>
            </View>
            <View className="bg-primary-v2/20" style={styles.divider} />
            <View className="flex-1 items-center justify-center px-1">
              <AppIcon icon={ExerciseIcon} size={22} className="text-link-v2" />
              <AppText
                variant="sm"
                className="mt-1 text-center font-bold text-text-v2"
                numberOfLines={2}
              >
                {t(`app.locale.breathing.exercise.${exercise.id}.name`)}
              </AppText>
              <AppText
                variant="xs"
                className="text-center text-text-muted-v2"
                numberOfLines={1}
              >
                {t(`app.locale.breathing.level.${exercise.level}`)}
              </AppText>
            </View>
          </View>

          <View className="mt-4 flex-row flex-wrap items-stretch rounded-[24px] border border-primary-v2/20 bg-background-v2/65 p-1.5">
            <AppPressable
              accessibilityRole="button"
              accessibilityLabel={t(
                'app.locale.breathing.config.animationStyle',
              )}
              onPress={() => setSettings(true)}
              className="w-1/2 items-center justify-center rounded-2xl px-2 py-2"
            >
              <View className="h-10 w-10 items-center justify-center rounded-full bg-primary-v2/15">
                <AppIcon icon={Settings2} size={19} className="text-link-v2" />
              </View>
              <AppText
                variant="xs"
                className="mt-1 text-center text-text-v2"
                numberOfLines={2}
              >
                {t('app.locale.breathing.config.animationStyle')}
              </AppText>
              <AppText
                variant="xs"
                className="text-center text-link-v2"
                numberOfLines={1}
              >
                {t(
                  `app.locale.breathing.animation.${preferences.animationStyle}`,
                )}
              </AppText>
            </AppPressable>

            <AppPressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: preferences.voiceGuidance }}
              accessibilityLabel={t('app.locale.breathing.config.voice')}
              onPress={() => togglePreference('voiceGuidance')}
              className="w-1/2 items-center justify-center rounded-2xl px-2 py-2"
            >
              {preferences.voiceGuidance && (
                <View pointerEvents="none" className="absolute right-3 top-3">
                  <AppIcon icon={Check} size={20} className="text-link-v2" />
                </View>
              )}
              <View className="h-10 w-10 items-center justify-center rounded-full bg-primary-v2/15">
                <AppIcon
                  icon={Volume2}
                  size={19}
                  className={
                    preferences.voiceGuidance
                      ? 'text-link-v2'
                      : 'text-text-muted-v2'
                  }
                />
              </View>
              <AppText
                variant="xs"
                className="mt-1 text-center text-text-v2"
                numberOfLines={2}
              >
                {t('app.locale.breathing.config.voice')}
              </AppText>
            </AppPressable>

            <AppPressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: preferences.hapticFeedback }}
              accessibilityLabel={t('app.locale.breathing.config.haptics')}
              onPress={() => togglePreference('hapticFeedback')}
              className="w-1/2 items-center justify-center rounded-2xl px-2 py-2"
            >
              {preferences.hapticFeedback && (
                <View pointerEvents="none" className="absolute right-3 top-3">
                  <AppIcon icon={Check} size={20} className="text-link-v2" />
                </View>
              )}
              <View className="h-10 w-10 items-center justify-center rounded-full bg-primary-v2/15">
                <AppIcon
                  icon={Vibrate}
                  size={19}
                  className={
                    preferences.hapticFeedback
                      ? 'text-link-v2'
                      : 'text-text-muted-v2'
                  }
                />
              </View>
              <AppText
                variant="xs"
                className="mt-1 text-center text-text-v2"
                numberOfLines={2}
              >
                {t('app.locale.breathing.config.haptics')}
              </AppText>
            </AppPressable>

            <AppPressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: preferences.ambientSound }}
              accessibilityLabel={t('app.locale.breathing.config.ambient')}
              onPress={() => togglePreference('ambientSound')}
              className="w-1/2 items-center justify-center rounded-2xl px-2 py-2"
            >
              {preferences.ambientSound && (
                <View pointerEvents="none" className="absolute right-3 top-3">
                  <AppIcon icon={Check} size={20} className="text-link-v2" />
                </View>
              )}
              <View className="h-10 w-10 items-center justify-center rounded-full bg-primary-v2/15">
                <AppIcon
                  icon={Music}
                  size={19}
                  className={
                    preferences.ambientSound
                      ? 'text-link-v2'
                      : 'text-text-muted-v2'
                  }
                />
              </View>
              <AppText
                variant="xs"
                className="mt-1 text-center text-text-v2"
                numberOfLines={2}
              >
                {t('app.locale.breathing.config.ambient')}
              </AppText>
            </AppPressable>
          </View>

          <View className="mt-3 flex-row items-start px-1">
            <AppIcon
              icon={ShieldAlert}
              size={16}
              className="mt-0.5 text-link-v2"
            />
            <AppText
              variant="xs"
              className="ml-2 flex-1 leading-4 text-text-muted-v2"
            >
              {t('app.locale.breathing.safety.message')}
            </AppText>
          </View>
        </ScrollView>

        <View className="px-5 pb-2 pt-2">
          <AppButton
            title={t('app.locale.breathing.startBreathing')}
            size="lg"
            fullWidth
            rightIcon={ChevronRight}
            className="rounded-full bg-primary-v2 py-4"
            onPress={start}
          />
        </View>
      </View>

      <AppBottomSheet
        visible={settings}
        onClose={() => setSettings(false)}
        title={t('app.locale.breathing.config.title')}
        scrollable
      >
        {exercise.isCustom && (
          <View className="mb-5">
            <AppText variant="md" className="mb-2 font-semibold text-text-v2">
              {t('app.locale.breathing.config.customPattern')}
            </AppText>
            <CustomPatternEditor
              value={customPattern}
              onChange={next => dispatch(setCustomBreathingPattern(next))}
            />
          </View>
        )}

        <AppText variant="md" className="mb-2 font-semibold text-text-v2">
          {t('app.locale.breathing.config.duration')}
        </AppText>
        <DurationSelector
          value={preferences.durationMinutes}
          onChange={durationMinutes =>
            dispatch(updateBreathingPreferences({ durationMinutes }))
          }
        />

        <AppText variant="md" className="mb-2 mt-5 font-semibold text-text-v2">
          {t('app.locale.breathing.config.animationStyle')}
        </AppText>
        <AnimationStyleSelector
          value={preferences.animationStyle}
          pattern={pattern}
          onChange={animationStyle =>
            dispatch(updateBreathingPreferences({ animationStyle }))
          }
        />

        <AppText variant="md" className="mb-2 mt-5 font-semibold text-text-v2">
          {t('app.locale.breathing.config.preferences')}
        </AppText>
        <View className="gap-2">
          <AppToggleRow
            icon={Volume2}
            label={t('app.locale.breathing.config.voice')}
            description={t('app.locale.breathing.config.voiceHint')}
            value={preferences.voiceGuidance}
            onValueChange={voiceGuidance =>
              dispatch(updateBreathingPreferences({ voiceGuidance }))
            }
          />
          <AppToggleRow
            icon={Vibrate}
            label={t('app.locale.breathing.config.haptics')}
            description={t('app.locale.breathing.config.hapticsHint')}
            value={preferences.hapticFeedback}
            onValueChange={hapticFeedback =>
              dispatch(updateBreathingPreferences({ hapticFeedback }))
            }
          />
          <AppToggleRow
            icon={Music}
            label={t('app.locale.breathing.config.ambient')}
            description={t('app.locale.breathing.config.ambientHint')}
            value={preferences.ambientSound}
            onValueChange={ambientSound =>
              dispatch(updateBreathingPreferences({ ambientSound }))
            }
          />
          {exercise.holdsOptional && (
            <AppToggleRow
              icon={Clock3}
              label={t('app.locale.breathing.config.holds')}
              description={t('app.locale.breathing.config.holdsHint')}
              value={preferences.includeHolds && holdsAvailable}
              disabled={!holdsAvailable}
              onValueChange={includeHolds =>
                dispatch(updateBreathingPreferences({ includeHolds }))
              }
            />
          )}
        </View>
        <View className="mt-5">
          <SafetyNotice />
        </View>
      </AppBottomSheet>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    minHeight: 0,
  },
  header: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  scroll: {
    flex: 1,
    minHeight: 0,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 8,
  },
  hero: {
    alignItems: 'center',
  },
  visualIcon: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: {
    width: StyleSheet.hairlineWidth,
    marginVertical: 6,
  },
});
