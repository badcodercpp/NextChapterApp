import {
  AppHeroArtwork,
  AppIcon,
  AppInput,
  AppMountainArtwork,
  AppPressable,
  AppScreen,
  AppText,
} from '@/components';
import { Info, Mail, User, UserPlus } from 'lucide-react-native';
import { usePreventBackNavigation, useScreenHeader } from '@/navigation/hooks';

import { AuthHeader } from '@/features/Landing/components/AuthHeader';
import { Controller } from 'react-hook-form';
import { GoogleAuthButton } from '@/features/Landing/components/GoogleAuthButton';
import { View } from 'react-native';
import { useCreateAccount } from './useCreateAccount';
import useGoogleSignIn from '@/hooks/useGoogleSignIn';
import { useTranslation } from 'react-i18next';

export function CreateAccountScreen() {
  const { control, errors, submitCreateAccount, navigation, clearErrors } =
    useCreateAccount();
  const { t } = useTranslation();
  const { doGoogleOnboard, isGoogleRegisterLoading } = useGoogleSignIn();

  useScreenHeader({
    headerShown: true,
    backDisabled: isGoogleRegisterLoading,
  });
  usePreventBackNavigation(isGoogleRegisterLoading);

  return (
    <AppScreen
      scroll
      keyboard
      safeArea={false}
      safeTop={false}
      className="bg-background-v2"
      contentClassName="grow items-center bg-background-v2 px-4 pb-8 pt-4"
    >
      <View className="w-full max-w-md">
        <AuthHeader
          title={t('app.locale.screen.createAccount.createAccount')}
          subtitle={t(
            'app.locale.screen.createAccount.beginYourHealingJourneyToday',
          )}
        />

        <View className="overflow-hidden rounded-3xl border border-primary-v2/25 bg-surface-v2 p-5">
          <AppHeroArtwork />
          <AppMountainArtwork className="h-1/2 w-1/2" />
          <View className="mb-6 flex-row rounded-2xl border border-border-v2 bg-input-v2 p-1">
            <AppPressable
              accessibilityRole="tab"
              accessibilityLabel="Sign In"
              accessibilityState={{ selected: false }}
              disabled={isGoogleRegisterLoading}
              className="min-h-11 flex-1 items-center justify-center px-2 py-3"
              onPress={() => navigation.replace('Login')}
            >
              <AppText
                variant="sm"
                className="text-center font-semibold text-text-muted-v2"
              >
                {t('app.locale.common.signIn')}
              </AppText>
            </AppPressable>
            <View
              accessibilityRole="tab"
              accessibilityLabel="Create Account"
              accessibilityState={{ selected: true }}
              className="min-h-11 flex-1 items-center justify-center rounded-xl bg-primary-v2 px-2 py-3"
            >
              <AppText
                variant="sm"
                className="text-center font-semibold text-on-primary-v2"
              >
                {t('app.locale.screen.createAccount.createAccount')}
              </AppText>
            </View>
          </View>

          <AppText
            variant="sm"
            className="mb-2 font-semibold text-text-muted-v2"
          >
            {t('app.locale.common.fullName')}
          </AppText>
          <Controller
            control={control}
            name="createAccount.fullName"
            render={({ field: { value, onBlur, onChange } }) => (
              <AppInput
                variant="v2"
                accessibilityLabel="Full Name"
                placeholder={t(
                  'app.locale.screen.createAccount.enterYourFullName',
                )}
                startIcon={User}
                startIconClassName="text-text-muted-v2"
                autoComplete="name"
                autoCapitalize="words"
                disabled={isGoogleRegisterLoading}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                className="mb-4"
                containerClassName="rounded-[18px] border-primary-v2/30 bg-background-v2/60"
                inputClassName="text-text-v2 leading-5"
                error={errors?.createAccount?.fullName?.message}
                onFocus={() => clearErrors('createAccount.fullName')}
              />
            )}
          />

          <AppText
            variant="sm"
            className="mb-2 font-semibold text-text-muted-v2"
          >
            {t('app.locale.common.emailAddress')}
          </AppText>
          <Controller
            control={control}
            name="createAccount.email"
            render={({ field: { value, onBlur, onChange } }) => (
              <AppInput
                variant="v2"
                accessibilityLabel="Email Address"
                placeholder={t(
                  'app.locale.screen.createAccount.enterYourEmailAddress',
                )}
                startIcon={Mail}
                startIconClassName="text-text-muted-v2"
                keyboardType="email-address"
                autoComplete="email"
                autoCapitalize="none"
                autoCorrect={false}
                disabled={isGoogleRegisterLoading}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                containerClassName="rounded-[18px] border-primary-v2/30 bg-background-v2/60"
                inputClassName="text-text-v2 leading-5"
                error={errors?.createAccount?.email?.message}
                onFocus={() => clearErrors('createAccount.email')}
              />
            )}
          />

          <View className="mb-5 mt-3 flex-row items-center">
            <AppIcon icon={Info} size={16} className="text-link-v2" />
            <AppText variant="xs" className="ml-2 flex-1 text-text-muted-v2">
              {t(
                'app.locale.screen.createAccount.weWillSendAVerificationCodeToThisEmail',
              )}
            </AppText>
          </View>

          <AppPressable
            accessibilityRole="button"
            accessibilityLabel="Continue to password"
            disabled={isGoogleRegisterLoading}
            className="min-h-14 flex-row items-center justify-center rounded-2xl bg-primary-v2 px-4 py-4"
            onPress={submitCreateAccount}
          >
            <AppIcon icon={UserPlus} size={22} className="text-on-primary-v2" />
            <AppText
              variant="lg"
              className="ml-3 font-semibold text-on-primary-v2"
            >
              {t('app.locale.common.continue')}
            </AppText>
          </AppPressable>

          <View className="my-5 flex-row items-center">
            <View className="h-px flex-1 bg-border-v2" />
            <AppText variant="sm" className="mx-3 text-text-muted-v2">
              {t('app.locale.screen.createAccount.orSignUpWith')}
            </AppText>
            <View className="h-px flex-1 bg-border-v2" />
          </View>
          <GoogleAuthButton
            loading={isGoogleRegisterLoading}
            disabled={isGoogleRegisterLoading}
            onPress={doGoogleOnboard}
          />
        </View>

        <View className="mt-5 flex-row flex-wrap items-center justify-center">
          <AppText variant="sm" className="text-text-muted-v2">
            {t('app.locale.screen.createAccount.alreadyHaveAnAccount')}
          </AppText>
          <AppPressable
            accessibilityRole="button"
            accessibilityLabel="Log in"
            disabled={isGoogleRegisterLoading}
            className="min-h-11 justify-center px-1 py-2"
            onPress={() => navigation.navigate('Login')}
          >
            <AppText variant="sm" className="font-semibold text-link-v2">
              {t('app.locale.common.signIn')}
            </AppText>
          </AppPressable>
        </View>
        <AppText variant="xs" className="mt-5 text-center text-text-muted-v2">
          {t('app.locale.common.yourPrivacyIsOurPrivacy')}
        </AppText>
      </View>
    </AppScreen>
  );
}
