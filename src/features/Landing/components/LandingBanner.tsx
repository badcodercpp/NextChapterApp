import { APP_DISPLAY_NAME } from '@env';
import AppLogo from '@/assets/icons/svg/app_logo.svg';
import { AppText } from '@/components';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

export function LandingBanner() {
  const { t } = useTranslation();
  return (
    <View className="items-center px-6 pb-12 pt-2">
      <View
        className="h-24 w-24 overflow-hidden rounded-full"
        accessible
        accessibilityLabel="KhudSe logo"
      >
        <AppLogo width="100%" height="100%" />
      </View>

      <View className="mt-6 items-center">
        <AppText variant="5xl" className="text-center text-text-v2 font-bold">
          {APP_DISPLAY_NAME}
        </AppText>

        <AppText
          variant="lg"
          className="mt-0 text-center font-semibold text-text-muted-v2"
        >
          {t('app.locale.common.appTagLine')}
        </AppText>
      </View>

      <View className="mt-14 w-full max-w-md items-center">
        <AppText
          variant="2xl"
          accessibilityLabel="Every ending is the beginning of your next chapter."
          className="text-center leading-title text-text-v2"
        >
          {t('app.locale.screen.landing.aiCompanion')}
        </AppText>

        <AppText variant="md" className="mt-2 text-center text-text-muted-v2">
          {t('app.locale.screen.landing.healGrowMoveForward')}
        </AppText>
      </View>
    </View>
  );
}
