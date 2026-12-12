import {
  APP_PATTERN_ARTWORK_VARIANTS,
  AppButton,
  AppCard,
  AppIcon,
  AppPatternArtwork,
  AppPressable,
  AppScreen,
  AppText,
} from '@/components';
import { ArrowRight, Check, Lock } from 'lucide-react-native';
import { Image, ScrollView, View } from 'react-native';

import { Controller } from 'react-hook-form';
import { GOALS } from '../../constants';
import { cn } from '@/utils';
import { useTranslation } from 'react-i18next';
import { useWhatWouldYouLikeHelpWith } from './useWhatWouldYouLikeHelpWith';

export function WhatWouldYouLikeHelpWithScreen() {
  const { control, submitWhatWouldYouLikeHelpWith } =
    useWhatWouldYouLikeHelpWith();
  const { t } = useTranslation();

  return (
    <AppScreen
      safeBottom={true}
      safeTop={false}
      className="flex-1 bg-background"
      contentClassName="flex-1 bg-background"
      safeArea={false}
    >
      <View className="flex-1 px-4">
        <View className="mb-4 mt-4 items-center">
          <Image
            source={require('@/assets/images/logo.png')}
            resizeMode="contain"
            className="mb-4 h-24 w-24 rounded-3xl"
            accessibilityLabel="KhudSe logo"
          />
          <AppText variant="4xl" className="text-center font-bold text-text">
            {t(
              'app.locale.screen.whatWouldYouLikeHelpWithScreen.whatWouldYouLike',
            )}
          </AppText>
          <AppText variant="4xl" className="text-center font-bold text-primary">
            {t('app.locale.screen.whatWouldYouLikeHelpWithScreen.help')}
            <AppText variant="4xl" className="font-bold text-text">
              {' '}
              {t('app.locale.screen.whatWouldYouLikeHelpWithScreen.with')}
            </AppText>
          </AppText>
          <AppText
            variant="sm"
            className="mt-2 text-center text-text-secondary"
          >
            {t(
              'app.locale.screen.whatWouldYouLikeHelpWithScreen.chooseWhatMatters',
            )}
          </AppText>
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <Controller
            control={control}
            name="whatWouldYouLikeHelpWith"
            render={({ field: { value, onChange } }) => (
              <View className="flex-1">
                {GOALS.map((goal, index) => {
                  const selected = value?.includes(goal.id);

                  return (
                    <AppPressable
                      key={goal.id}
                      className="mb-3"
                      onPress={() => {
                        const currentValues = value ?? [];

                        const updatedValues = currentValues.includes(goal.id)
                          ? currentValues.filter(id => id !== goal.id)
                          : [...currentValues, goal.id];

                        onChange(updatedValues);
                      }}
                    >
                      <AppCard
                        className={cn(
                          'flex-row items-center overflow-hidden rounded-2xl border p-3',
                          selected
                            ? 'border-primary bg-primary/25'
                            : 'border-border bg-surface',
                        )}
                      >
                        <AppPatternArtwork
                          variant={
                            APP_PATTERN_ARTWORK_VARIANTS[
                              index % APP_PATTERN_ARTWORK_VARIANTS.length
                            ]
                          }
                          icon={goal.icon}
                          iconClassName="right-0 -bottom-4"
                          className="w-1/3 opacity-60"
                        />
                        <View className="h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                          <AppIcon
                            icon={goal.icon}
                            size={24}
                            className="text-primary"
                          />
                        </View>

                        <View className="ml-3 flex-1 pr-9">
                          <AppText
                            variant="lg"
                            className="font-semibold text-text"
                          >
                            {goal.title}
                          </AppText>
                          <AppText variant="sm" className="text-text-secondary">
                            {goal.subtitle}
                          </AppText>
                        </View>

                        <View
                          className={cn(
                            'absolute right-3 h-7 w-7 items-center justify-center rounded-full',
                            selected ? 'bg-primary' : 'border-2 border-divider',
                          )}
                        >
                          {selected && (
                            <AppIcon
                              icon={Check}
                              size={16}
                              className="text-on-primary-v2"
                            />
                          )}
                        </View>
                      </AppCard>
                    </AppPressable>
                  );
                })}
              </View>
            )}
          />
        </ScrollView>

        <View className=" bg-background pt-4">
          <AppButton
            title={t('app.locale.common.continue')}
            size="lg"
            fullWidth
            onPress={submitWhatWouldYouLikeHelpWith}
            rightIcon={ArrowRight}
          />

          <View className="mt-2 flex-row justify-center items-center">
            <AppIcon icon={Lock} size={16} className="text-primary" />
            <AppText variant="sm" className="px-1 text-center text-text-muted ">
              {t('app.locale.common.yourPrivacyIsOurPrivacy')}
            </AppText>
          </View>
        </View>
      </View>
    </AppScreen>
  );
}
