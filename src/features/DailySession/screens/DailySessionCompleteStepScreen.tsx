import {
  AppAuthenticatedLayout,
  AppButton,
  AppCard,
  AppIcon,
  AppText,
} from '@/components';
import { ArrowRight, BadgeCheck, Heart, Sparkles } from 'lucide-react-native';

import { HomeRoutes } from '@/features/home/navigation/HomeRoutes';
import React from 'react';
import { SessionProgress } from '../components';
import { TabRoutes } from '@/navigation/Tab/TabRoutes';
import { View } from 'react-native';
import { useTabNavigation } from '@/navigation/Tab/hooks/useTabNavigation';
import { useTranslation } from 'react-i18next';

export function DailySessionCompleteStepScreen() {
  const navigation = useTabNavigation();

  const { t } = useTranslation();

  return (
    <AppAuthenticatedLayout noBottomPadding keyboard={false}>
      <View className="mt-5">
        <SessionProgress currentStep={'COMPLETED'} />
      </View>
      <View className="mt-6">
        <AppCard className="items-center overflow-hidden rounded-[28px] border border-primary-v2/40 bg-background-v2 px-5 py-7">
          <View
            pointerEvents="none"
            className="absolute inset-0 bg-primary-v2/10"
          />
          <View
            pointerEvents="none"
            className="absolute -bottom-24 -right-12 h-40 w-64 rounded-full bg-primary-v2/15"
          />
          <View className="h-20 w-20 items-center justify-center rounded-full bg-primary-v2/20">
            <AppIcon icon={BadgeCheck} size={56} className="text-link-v2" />
          </View>
          <AppText
            variant="xs"
            className="mt-4 text-center font-semibold uppercase tracking-widest text-link-v2"
          >
            {t('app.locale.screen.misc.dailySessionComplete')}
          </AppText>
          <AppText
            variant="xl"
            className="mt-3 max-w-[280px] text-center font-bold leading-8 text-text-v2"
          >
            {t('app.locale.screen.misc.youShowedUpForYourselfToday')}
          </AppText>
          <AppText
            variant="sm"
            className="mt-3 max-w-[290px] text-center leading-6 text-text-muted-v2"
          >
            {t('app.locale.screen.misc.recognizeTheCareAndEffort')}
          </AppText>
        </AppCard>
      </View>

      <View className="mt-4">
        <AppCard
          decorated
          className="overflow-hidden rounded-[24px] border border-primary-v2/30 bg-background-v2 p-4"
        >
          <View
            pointerEvents="none"
            className="absolute inset-0 bg-primary-v2/10"
          />
          <View className="flex-row items-center">
            <View className="h-11 w-11 items-center justify-center rounded-[14px] bg-primary-v2/20">
              <AppIcon icon={Sparkles} size={26} className="text-link-v2" />
            </View>
            <View className="ml-3 flex-1 border-l border-primary-v2/30 pl-3">
              <AppText variant="md" className="font-semibold text-link-v2">
                {t('app.locale.screen.misc.aMomentWorthNoticing')}
              </AppText>
              <AppText
                variant="sm"
                className="mt-1 leading-5 text-text-muted-v2"
              >
                {t('app.locale.screen.misc.youMadeSpaceToReflect')}
              </AppText>
            </View>
          </View>
        </AppCard>
      </View>

      <View className="mt-4">
        <AppCard
          decorated
          className="rounded-[24px] border border-primary-v2/25 bg-background-v2 p-4"
        >
          <View className="flex-row items-center">
            <View className="h-10 w-10 items-center justify-center rounded-[14px] bg-primary-v2/15">
              <AppIcon icon={Heart} size={24} className="text-success" />
            </View>
            <AppText
              variant="sm"
              className="ml-3 flex-1 border-l border-primary-v2/30 pl-3 leading-5 text-text-v2"
            >
              {t('app.locale.screen.misc.progressIsNotAlwaysVisible')}
            </AppText>
          </View>
        </AppCard>
        <View className="mt-5 mb-8">
          <AppButton
            title="Finish"
            variant="primary"
            size="lg"
            fullWidth
            rightIcon={ArrowRight}
            className="rounded-[20px] bg-primary-v2"
            onPress={() =>
              navigation.navigate(TabRoutes.Home, { screen: HomeRoutes.Home })
            }
          />
        </View>
      </View>
    </AppAuthenticatedLayout>
  );
}
