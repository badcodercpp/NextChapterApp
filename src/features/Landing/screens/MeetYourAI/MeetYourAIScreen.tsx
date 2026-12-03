import {
  APP_PATTERN_ARTWORK_VARIANTS,
  AppButton,
  AppCard,
  AppIcon,
  AppMountainArtwork,
  AppPatternArtwork,
  AppScreen,
  AppText,
} from '@/components';
import { ArrowRight, Heart, Lock } from 'lucide-react-native';
import { Image, ScrollView, View } from 'react-native';

import { FEATURES } from '../../constants';
import { useMeetYourAI } from './useMeetYourAI';
import { useTranslation } from 'react-i18next';

export function MeetYourAIScreen() {
  const { submitMeetYourAI } = useMeetYourAI();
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
            {t('app.locale.screen.meetYourAIScreen.yourPersonal')}
            <AppText variant="4xl" className="font-bold text-primary">
              {' '}
              {t('app.locale.screen.meetYourAIScreen.aICompanion')}
            </AppText>
          </AppText>

          <AppText
            variant="md"
            className="mt-2 text-center text-text-secondary"
          >
            {t('app.locale.screen.meetYourAIScreen.understandingPartner')}
          </AppText>
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          {FEATURES.map((feature, index) => (
            <AppCard
              key={feature.id}
              className="mb-3 flex-row items-center overflow-hidden rounded-2xl border border-border bg-surface p-3"
            >
              <AppPatternArtwork
                variant={
                  APP_PATTERN_ARTWORK_VARIANTS[
                    index % APP_PATTERN_ARTWORK_VARIANTS.length
                  ]
                }
                icon={feature.icon}
                iconClassName="right-0 -bottom-4"
                className="w-1/3 opacity-60"
              />
              <View className="h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <AppIcon
                  icon={feature.icon}
                  size={24}
                  className="text-primary"
                />
              </View>

              <View className="ml-3 flex-1 pr-3">
                <AppText variant="lg" className="font-semibold text-text">
                  {feature.title}
                </AppText>

                <AppText variant="sm" className="text-text-secondary">
                  {feature.description}
                </AppText>
              </View>

              <AppIcon icon={Heart} size={22} className="text-primary" />
            </AppCard>
          ))}

          <AppCard
            decorated
            className="mt-1 rounded-2xl border border-primary bg-primary/25 p-4"
          >
            <AppMountainArtwork variant="hills" className="h-3/4 w-1/2" />
            <View className="">
              <View className="flex-1 flex-row">
                <View className="flex-2">
                  <AppText variant="md" className="text-text">
                    {t('app.locale.screen.meetYourAIScreen.goThroughThisAlone')}
                  </AppText>
                  <AppText variant="sm" className="mt-1 text-primary">
                    {t('app.locale.screen.meetYourAIScreen.oneStepAtATime')}
                  </AppText>
                </View>

                <View className="flex-1 justify-end items-end">
                  <Image
                    source={require('@/assets/images/landing-background.png')}
                    resizeMode="contain"
                    className="h-16 w-16 rounded-xl"
                  />
                </View>
              </View>
            </View>
          </AppCard>
        </ScrollView>

        <View className=" bg-background pt-4">
          <AppButton
            title={t('app.locale.common.continue')}
            size="lg"
            fullWidth
            onPress={submitMeetYourAI}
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
