import {
  AppButton,
  AppIcon,
  AppInput,
  AppLoadingModal,
  AppScreen,
  AppText,
} from '@/components';
import { ArrowRight, Lock, Mail } from 'lucide-react-native';
import { Image, ScrollView, View } from 'react-native';

import { Controller } from 'react-hook-form';
import { useForgotPassword } from './useForgotPassword';
import { useTranslation } from 'react-i18next';

export function ForgotPasswordScreen() {
  const {
    control,
    errors,
    clearErrors,
    isPending,
    submitRequestChangePassword,
  } = useForgotPassword();
  const { t } = useTranslation();

  return (
    <AppScreen
      keyboard
      safeBottom={true}
      safeTop={false}
      className="flex-1 bg-background"
      contentClassName="flex-1 bg-background"
      safeArea={false}
    >
      <View className="mt-4 items-center mb-4">
        <Image
          source={require('@/assets/images/logo.png')}
          resizeMode="contain"
          className="mb-4 h-24 w-24 rounded-3xl"
          accessibilityLabel="KhudSe logo"
        />
        <AppText variant="4xl" className="text-center text-text">
          {t('app.locale.screen.forgotPassword.forgotYour')}
          <AppText variant="4xl" className="text-primary">
            {' '}
            {t('app.locale.screen.forgotPassword.password')}
          </AppText>
        </AppText>

        <AppText variant="sm" className="mt-2 text-center text-text-secondary">
          {t('app.locale.screen.forgotPassword.noWorries')}
        </AppText>

        <AppText variant="sm" className="text-center text-text-secondary">
          {t('app.locale.screen.forgotPassword.sendYouAVerificationCode')}
        </AppText>
      </View>
      <View className="flex-1 px-4">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <Controller
            control={control}
            name="forgotPassword.email"
            render={({ field: { value, onBlur, onChange } }) => (
              <View className="mt-4">
                <AppText variant="sm" className="mb-3 text-text">
                  {t('app.locale.common.emailAddress')}
                </AppText>

                <AppInput
                  placeholder={t(
                    'app.locale.screen.forgotPassword.enterYourEmailAddress',
                  )}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  startIcon={Mail}
                  onFocus={() => {
                    clearErrors('forgotPassword.email');
                  }}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  error={errors?.forgotPassword?.email?.message}
                  containerClassName="rounded-[18px] border-primary-v2/30 bg-background-v2/60"
                  inputClassName="text-text-v2 leading-5"
                />
              </View>
            )}
          />

          <View className="mt-3 flex-row justify-center items-start px-2">
            <AppIcon icon={Lock} size={16} className="text-primary" />
            <AppText variant="sm" className="text-center pl-2 text-text-muted ">
              {t('app.locale.screen.forgotPassword.nDigitVerificationCode')}
            </AppText>
          </View>
        </ScrollView>
        <View className=" bg-background pt-2">
          <View className="mt-2 items-center justify-center">
            <AppButton
              title={t('app.locale.common.sendOtp')}
              size="lg"
              fullWidth
              rightIcon={ArrowRight}
              className="mt-0"
              onPress={submitRequestChangePassword}
            />
          </View>
          <View className="mt-2 flex-row justify-center items-center">
            <AppIcon icon={Lock} size={16} className="text-primary" />
            <AppText variant="sm" className="px-1 text-center text-text-muted ">
              {t('app.locale.common.yourPrivacyIsOurPrivacy')}
            </AppText>
          </View>
        </View>
      </View>
      <AppLoadingModal
        visible={isPending}
        message={t('app.locale.screen.forgotPassword.sendingOtpToYourEmail')}
      />
    </AppScreen>
  );
}
