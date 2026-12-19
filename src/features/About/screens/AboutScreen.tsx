import { AppCard, AppIcon, AppText } from '@/components';
import {
  Heart,
  HeartHandshake,
  UserRound,
  UsersRound,
} from 'lucide-react-native';
import { ScrollView, View } from 'react-native';

import { APP_DISPLAY_NAME } from '@env';
import React from 'react';
import { useTranslation } from 'react-i18next';

type Founder = {
  name: string;
  role: string;
  description: string;
  number: string;
};

function FounderCard({ founder }: { founder: Founder }) {
  return (
    <AppCard className="p-5 gap-4">
      <View className="flex-row items-center gap-3">
        <View className="h-14 w-14 rounded-2xl bg-secondary items-center justify-center">
          <AppIcon icon={UserRound} size={26} />
        </View>

        <View className="flex-1 gap-1">
          <AppText className="text-lg font-semibold">{founder.name}</AppText>
          <AppText className="text-sm">{founder.role}</AppText>
        </View>

        <View className="h-8 w-8 rounded-full bg-secondary items-center justify-center">
          <AppText className="text-sm font-semibold">{founder.number}</AppText>
        </View>
      </View>

      <View className="h-px bg-border" />

      <AppText className="text-sm leading-6">{founder.description}</AppText>
    </AppCard>
  );
}

export function AboutScreen() {
  const { t } = useTranslation();

  const founders: Founder[] = [
    {
      name: 'AJ',
      role: t('app.locale.about.founder'),
      description: t('app.locale.about.founderDescription'),
      number: '01',
    },
    {
      name: 'Nasbeer',
      role: t('app.locale.about.coFounderDesignExperience'),
      description: t('app.locale.about.coFounderDesignExperienceDescription'),
      number: '02',
    },
    {
      name: 'Alex',
      role: t('app.locale.about.coFounderMotivationSupport'),
      description: t('app.locale.about.coFounderMotivationSupportDescription'),
      number: '03',
    },
  ];

  return (
    <ScrollView
      className="flex-1 bg-background"
      // eslint-disable-next-line react-native/no-inline-styles
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero */}
      <View className="items-center py-8 gap-3">
        <View className="h-20 w-20 rounded-3xl bg-secondary items-center justify-center">
          <AppIcon icon={HeartHandshake} size={38} />
        </View>

        <AppText className="text-3xl font-bold text-center">
          {t('app.locale.about.thePeopleBehind')} {APP_DISPLAY_NAME}
        </AppText>

        <View className="h-1 w-12 rounded-full bg-primary" />

        <AppText className="text-sm text-center leading-6">
          {t('app.locale.about.builtWithEmpathy')}
        </AppText>
      </View>

      {/* Founders */}
      <View className="gap-3">
        <View className="flex-row items-center gap-3 mb-1">
          <View className="h-10 w-10 rounded-xl bg-secondary items-center justify-center">
            <AppIcon icon={UsersRound} size={21} />
          </View>

          <AppText className="text-xl font-semibold">Our founders</AppText>
        </View>

        {founders.map(founder => (
          <FounderCard key={founder.name} founder={founder} />
        ))}
      </View>

      {/* Closing */}
      <AppCard className="mt-8 p-6 items-center gap-3">
        <View className="h-12 w-12 rounded-full bg-secondary items-center justify-center">
          <AppIcon icon={Heart} size={23} />
        </View>

        <AppText className="text-2xl font-bold text-center">
          {t('app.locale.about.aLittleMoreYouEveryDay')}
        </AppText>

        <AppText className="text-md text-center leading-6">
          {t('app.locale.about.weAreNotHereBecause')}
        </AppText>

        <View className="h-px w-full bg-border my-1" />

        <AppText className="text-sm font-semibold">
          {t('app.locale.about.withLove')} {APP_DISPLAY_NAME} ❤️
        </AppText>
      </AppCard>
    </ScrollView>
  );
}
