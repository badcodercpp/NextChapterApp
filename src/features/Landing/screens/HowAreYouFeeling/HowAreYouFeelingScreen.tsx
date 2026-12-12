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
import { Image, LayoutChangeEvent, ScrollView, View } from 'react-native';

import { Controller } from 'react-hook-form';
import { FEELINGS } from '../../constants';
import { cn } from '@/utils';
import { useHowAreYouFeeling } from './useHowAreYouFeeling';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export function HowAreYouFeelingScreen() {
  const [cardHeight, setCardHeight] = useState(0);

  const { control, submitHowAreYouFeeling } = useHowAreYouFeeling();

  const { t } = useTranslation();

  const handleLayout = (e: LayoutChangeEvent) => {
    const { height } = e.nativeEvent.layout;
    setCardHeight(prev => Math.max(prev, height));
  };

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
            {t('app.locale.screen.howAreYouFeelingScreen.howAreYou')}
            <AppText variant="4xl" className="font-bold text-primary">
              {' '}
              {t('app.locale.screen.howAreYouFeelingScreen.feeling')}
            </AppText>
          </AppText>
          <AppText variant="4xl" className="text-center font-bold text-text">
            {t('app.locale.screen.howAreYouFeelingScreen.today')}
          </AppText>
          <AppText
            variant="sm"
            className="mt-2 text-center text-text-secondary"
          >
            {t('app.locale.screen.howAreYouFeelingScreen.yourFeelingsMatter')}
          </AppText>
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <View className="flex-1">
            <Controller
              control={control}
              name="howAreYouFeeling"
              render={({ field: { value, onChange } }) => (
                <View className="flex-row flex-wrap justify-between">
                  {FEELINGS.map((item, index) => {
                    const selected = value?.includes(item.id);

                    return (
                      <AppPressable
                        key={item.id}
                        className="mb-3 w-[48.5%]"
                        onPress={() => {
                          const currentValues = value ?? [];

                          const updatedValues = currentValues.includes(item.id)
                            ? currentValues.filter(id => id !== item.id)
                            : [...currentValues, item.id];

                          onChange(updatedValues);
                        }}
                      >
                        <AppCard
                          className={cn(
                            'overflow-hidden rounded-2xl border p-3',
                            selected
                              ? 'border-primary bg-primary/25'
                              : 'border-border bg-surface',
                          )}
                          onLayout={handleLayout}
                          style={
                            cardHeight ? { height: cardHeight } : undefined
                          }
                        >
                          <AppPatternArtwork
                            variant={
                              APP_PATTERN_ARTWORK_VARIANTS[
                                index % APP_PATTERN_ARTWORK_VARIANTS.length
                              ]
                            }
                            className="w-2/5 opacity-60"
                          />
                          <View
                            className={cn(
                              'absolute right-2 top-2 h-6 w-6 items-center justify-center rounded-full',
                              selected
                                ? 'bg-primary'
                                : 'border-2 border-divider',
                            )}
                          >
                            {selected && (
                              <AppIcon
                                icon={Check}
                                size={14}
                                className="text-on-primary-v2"
                              />
                            )}
                          </View>

                          <View className="h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                            <AppText className="text-2xl leading-h2">
                              {item.emoji}
                            </AppText>
                          </View>
                          <AppText
                            variant="lg"
                            className="mt-2 font-semibold text-text"
                          >
                            {item.title}
                          </AppText>
                          <AppText
                            variant="xs"
                            className="mt-0.5 text-text-secondary"
                          >
                            {item.subtitle}
                          </AppText>
                        </AppCard>
                      </AppPressable>
                    );
                  })}
                </View>
              )}
            />
          </View>
        </ScrollView>

        <View className=" bg-background pt-4">
          <AppButton
            title={t('app.locale.common.continue')}
            size="lg"
            fullWidth
            onPress={submitHowAreYouFeeling}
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
