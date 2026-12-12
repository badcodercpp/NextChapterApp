import {
  AppIcon,
  AppInput,
  AppLoadingModal,
  AppPressable,
  AppScreen,
  AppText,
} from '@/components';
import {
  Check,
  CircleCheck,
  Eye,
  EyeOff,
  Lightbulb,
  Lock,
  Mail,
  X,
} from 'lucide-react-native';
import { Controller, useWatch } from 'react-hook-form';
import { Image, View } from 'react-native';
import { PASSWORD_RULES, PASSWORD_TIPS } from './rules';

import { cn } from '@/utils';
import { useCreatePassword } from './useCreatePassword';
import { useTranslation } from 'react-i18next';

export function CreatePasswordScreen() {
  const {
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    calculatePasswordStrength,
    control,
    errors,
    submitCreatePassword,
    clearErrors,
    isPending,
  } = useCreatePassword();

  const { t } = useTranslation();

  const email = useWatch({ control, name: 'createAccount.email' });
  const atIndex = email?.lastIndexOf('@') ?? -1;
  const maskedEmail =
    atIndex > 0
      ? `${email.slice(0, 1)}***${
          atIndex > 1 ? email.slice(atIndex - 1, atIndex) : ''
        }${email.slice(atIndex)}`
      : undefined;
  const passwordInfo = calculatePasswordStrength();

  return (
    <AppScreen
      scroll
      keyboard
      safeArea={false}
      safeTop={false}
      className="bg-background"
      contentClassName="grow items-center bg-background px-4 pb-8 pt-8"
    >
      <View className="w-full max-w-md">
        <View className="items-center pb-6 pt-1">
          <Image
            source={require('@/assets/images/logo.png')}
            resizeMode="contain"
            className="h-24 w-24 rounded-3xl"
            accessibilityLabel="KhudSe logo"
          />
          <AppText
            variant="4xl"
            className="mt-6 text-center font-bold text-text"
          >
            {t('app.locale.screen.createPassword.setPassword')}
          </AppText>
          <AppText
            variant="md"
            className="mt-3 text-center text-text-secondary"
          >
            {t(
              'app.locale.screen.createPassword.createAStrongNewPasswordForYourAccount',
            )}
          </AppText>
          {maskedEmail && (
            <View className="mt-4 flex-row items-center rounded-full border border-primary bg-surface px-4 py-2">
              <AppIcon icon={Mail} size={16} className="text-primary" />
              <AppText
                variant="sm"
                className="ml-2 shrink font-semibold text-text"
              >
                {maskedEmail}
              </AppText>
            </View>
          )}
        </View>

        <View className="rounded-3xl border border-border bg-surface p-5">
          <AppText
            variant="sm"
            className="mb-2 font-semibold text-text-secondary"
          >
            {t('app.locale.screen.createPassword.newPassword')}
          </AppText>
          <Controller
            control={control}
            name="createPassword.password"
            render={({ field: { value, onBlur, onChange } }) => (
              <AppInput
                variant="v2"
                accessibilityLabel="New Password"
                placeholder={t(
                  'app.locale.screen.createPassword.enterNewPassword',
                )}
                startIcon={Lock}
                startIconClassName="text-text-secondary"
                secureTextEntry={!showPassword}
                keyboardType="default"
                autoCapitalize="none"
                autoCorrect={false}
                spellCheck={false}
                autoComplete="off"
                importantForAutofill="no"
                endIcon={showPassword ? Eye : EyeOff}
                endIconClassName="text-text-secondary"
                onEndIconPress={() => setShowPassword(prev => !prev)}
                containerClassName="rounded-[18px] border-primary-v2/30 bg-background-v2/60"
                inputClassName="text-text-v2 leading-5"
                onFocus={() => clearErrors('createPassword.password')}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors?.createPassword?.password?.message}
              />
            )}
          />

          <View
            accessible
            accessibilityLabel={`Password strength: ${passwordInfo.strength}, ${passwordInfo.score} of 5 rules met`}
            accessibilityLiveRegion="polite"
            className="mt-4 flex-row items-center"
          >
            <View className="mr-3 flex-1 flex-row gap-2">
              {Array.from({ length: 5 }).map((_, index) => (
                <View
                  key={index}
                  className={cn(
                    'h-1 flex-1 rounded-full',
                    index < passwordInfo.score ? 'bg-primary' : 'bg-border',
                  )}
                />
              ))}
            </View>
            <AppText
              variant="sm"
              className="font-semibold capitalize text-primary"
            >
              {passwordInfo.strength}
            </AppText>
          </View>

          <View className="mb-5 mt-4 flex-row flex-wrap">
            {PASSWORD_RULES.map(rule => {
              const completed = passwordInfo.rules[rule.key];
              return (
                <View
                  key={rule.key}
                  accessible
                  accessibilityLabel={`${rule.label}: ${
                    completed ? 'met' : 'not met'
                  }`}
                  className="mb-3 w-1/2 flex-row items-start pr-2"
                >
                  <View
                    className={cn(
                      'h-5 w-5 items-center justify-center rounded-full border',
                      completed
                        ? 'border-success bg-success/10'
                        : 'border-border bg-background',
                    )}
                  >
                    <AppIcon
                      icon={completed ? Check : X}
                      size={12}
                      className={
                        completed ? 'text-success' : 'text-text-secondary'
                      }
                    />
                  </View>
                  <AppText
                    variant="xs"
                    className="ml-2 flex-1 text-text-secondary"
                  >
                    {rule.label}
                  </AppText>
                </View>
              );
            })}
          </View>

          <AppText
            variant="sm"
            className="mb-2 font-semibold text-text-secondary"
          >
            {t('app.locale.screen.createPassword.confirmNewPassword')}
          </AppText>
          <Controller
            control={control}
            name="createPassword.confirmPassword"
            render={({ field: { value, onBlur, onChange } }) => (
              <AppInput
                accessibilityLabel="Confirm New Password"
                placeholder={t(
                  'app.locale.screen.createPassword.reEnterNewPassword',
                )}
                startIcon={Lock}
                startIconClassName="text-text-secondary"
                secureTextEntry={!showConfirmPassword}
                keyboardType="default"
                autoCapitalize="none"
                autoCorrect={false}
                spellCheck={false}
                autoComplete="off"
                importantForAutofill="no"
                endIcon={showConfirmPassword ? Eye : EyeOff}
                endIconClassName="text-text-secondary"
                onEndIconPress={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                containerClassName="rounded-[18px] border-primary-v2/30 bg-background-v2/60"
                inputClassName="text-text-v2 leading-5"
                onFocus={() => clearErrors('createPassword.confirmPassword')}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors?.createPassword?.confirmPassword?.message}
              />
            )}
          />

          <AppPressable
            accessibilityRole="button"
            accessibilityLabel="Continue"
            disabled={isPending}
            className="mt-5 min-h-14 flex-row items-center justify-center rounded-2xl bg-primary px-4 py-4"
            onPress={submitCreatePassword}
          >
            <AppIcon
              icon={CircleCheck}
              size={22}
              className="text-on-primary-v2"
            />
            <AppText
              variant="lg"
              className="ml-3 font-semibold text-on-primary-v2"
            >
              {t('app.locale.common.continue')}
            </AppText>
          </AppPressable>
        </View>

        <View className="mt-4 rounded-3xl border border-primary/30 bg-primary/10 p-5">
          <View className="mb-1 flex-row items-center">
            <View className="h-8 w-8 items-center justify-center rounded-full bg-primary/20">
              <AppIcon icon={Lightbulb} size={16} className="text-primary" />
            </View>
            <AppText
              variant="sm"
              className="ml-3 flex-1 font-semibold text-text"
            >
              {t('app.locale.common.tipsForAStrongPassword')}
            </AppText>
          </View>
          {PASSWORD_TIPS.map(tip => (
            <View key={tip} className="mt-2 flex-row items-start">
              <View className="mr-3 mt-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
              <AppText variant="xs" className="flex-1 text-text-secondary">
                {tip}
              </AppText>
            </View>
          ))}
        </View>
        <AppText variant="xs" className="mt-5 text-center text-text-muted">
          {t('app.locale.common.yourPrivacyIsOurPrivacy')}
        </AppText>
      </View>
      <AppLoadingModal
        visible={isPending}
        message={t(
          'app.locale.screen.createPassword.pleaseWaitAttemptingToOnboardYou',
        )}
      />
    </AppScreen>
  );
}
