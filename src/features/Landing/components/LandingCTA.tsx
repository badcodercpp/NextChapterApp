import { AppIcon, AppPressable, AppText } from '@/components';

import { ArrowRightIcon } from 'lucide-react-native';
import { LandingNavigationProp } from '../navigation/types';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

export function LandingCTA() {
  const navigation = useNavigation<LandingNavigationProp>();
  const { t } = useTranslation();

  return (
    <View className="mt-32 items-center px-6 pb-14">
      <AppPressable
        accessibilityRole="button"
        accessibilityLabel="Begin Your Journey"
        className="min-h-14 w-full max-w-md flex-row items-center justify-center rounded-2xl bg-primary-v2 px-4 py-4"
        onPress={() => navigation.navigate('WhatBringsYouHere')}
      >
        <AppText
          variant="lg"
          className="shrink text-center font-bold text-on-primary-v2"
        >
          {t('app.locale.screen.landing.beginYourJourney')}
        </AppText>
        <View className="ml-3">
          <AppIcon
            icon={ArrowRightIcon}
            size={22}
            className="text-on-primary-v2"
          />
        </View>
      </AppPressable>

      <View className="mt-0 flex-row flex-wrap items-center justify-center">
        <AppText variant="sm" className="text-text-muted-v2">
          {t('app.locale.screen.landing.alreadyHaveAnAccount')}
        </AppText>

        <AppPressable
          accessibilityRole="button"
          accessibilityLabel="Log In"
          className="min-h-11 justify-center px-1 py-2"
          onPress={() => navigation.navigate('Login')}
        >
          <AppText variant="md" className="font-bold text-text-v2">
            {t('app.locale.common.signIn')}
          </AppText>
        </AppPressable>
      </View>
    </View>
  );
}
