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
  KeyRound,
  Lightbulb,
  Lock,
  X,
} from 'lucide-react-native';
import {
  PASSWORD_RULES,
  PASSWORD_TIPS,
} from '@/features/Landing/screens/CreatePassword/rules';

import { Controller } from 'react-hook-form';
import { View } from 'react-native';
import { cn } from '@/utils';
import { useCreateForgotPassword } from './useCreateForgotPassword';
import { useTranslation } from 'react-i18next';

export function CreateForgotPasswordScreen() {
  const {
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    calculatePasswordStrength,
    control,
    errors,
    submitCreateForgotPassword,
    clearErrors,
    isPending,
  } = useCreateForgotPassword();

  const { t } = useTranslation();

  const passwordInfo = calculatePasswordStrength();

  return (
    <AppScreen
      scroll
      keyboard
      safeArea={false}
      safeTop={false}
      className="bg-background-v2"
      contentClassName="grow items-center bg-background-v2 px-4 pb-8 pt-8"
    >
      <View className="w-full max-w-md">
        <View className="items-center pb-6 pt-1">
          <View className="h-24 w-24 items-center justify-center rounded-3xl bg-primary-v2">
            <AppIcon icon={KeyRound} size={40} className="text-on-primary-v2" />
          </View>
          <AppText
            variant="4xl"
            className="mt-6 text-center font-bold text-text-v2"
          >
            {t('app.locale.screen.createForgotPassword.setPassword')}
          </AppText>
          <AppText variant="md" className="mt-3 text-center text-text-muted-v2">
            {t(
              'app.locale.screen.createForgotPassword.createAStrongNewPasswordForYourAccount',
            )}
          </AppText>
        </View>

        <View className="rounded-3xl border border-border-v2 bg-surface-v2 p-5">
          <AppText
            variant="sm"
            className="mb-2 font-semibold text-text-muted-v2"
          >
            {t('app.locale.screen.createForgotPassword.newPassword')}
          </AppText>
          <Controller
            control={control}
            name="createForgotPassword.password"
            render={({ field: { value, onBlur, onChange } }) => (
              <AppInput
                variant="v2"
                accessibilityLabel="New Password"
                placeholder={t(
                  'app.locale.screen.createForgotPassword.enterNewPassword',
                )}
                startIcon={Lock}
                startIconClassName="text-text-muted-v2"
                secureTextEntry={!showPassword}
                endIcon={showPassword ? Eye : EyeOff}
                endIconClassName="text-text-muted-v2"
                onEndIconPress={() => setShowPassword(!showPassword)}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="new-password"
                containerClassName="min-h-14 rounded-2xl bg-input-v2"
                inputClassName="text-text-v2"
                onFocus={() => clearErrors('createForgotPassword.password')}
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors?.createForgotPassword?.password?.message}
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
                    index < passwordInfo.score
                      ? 'bg-primary-v2'
                      : 'bg-border-v2',
                  )}
                />
              ))}
            </View>
            <AppText
              variant="sm"
              className="font-semibold capitalize text-link-v2"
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
                        : 'border-border-v2 bg-input-v2',
                    )}
                  >
                    <AppIcon
                      icon={completed ? Check : X}
                      size={12}
                      className={
                        completed ? 'text-success' : 'text-text-muted-v2'
                      }
                    />
                  </View>
                  <AppText
                    variant="xs"
                    className="ml-2 flex-1 text-text-muted-v2"
                  >
                    {rule.label}
                  </AppText>
                </View>
              );
            })}
          </View>

          <AppText
            variant="sm"
            className="mb-2 font-semibold text-text-muted-v2"
          >
            {t('app.locale.screen.createForgotPassword.confirmNewPassword')}
          </AppText>
          <Controller
            control={control}
            name="createForgotPassword.confirmPassword"
            render={({ field: { value, onBlur, onChange } }) => (
              <AppInput
                variant="v2"
                accessibilityLabel="Confirm New Password"
                placeholder={t(
                  'app.locale.screen.createForgotPassword.reEnterNewPassword',
                )}
                startIcon={Lock}
                startIconClassName="text-text-muted-v2"
                secureTextEntry={!showConfirmPassword}
                endIcon={showConfirmPassword ? Eye : EyeOff}
                endIconClassName="text-text-muted-v2"
                onEndIconPress={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="new-password"
                containerClassName="min-h-14 rounded-2xl bg-input-v2"
                inputClassName="text-text-v2"
                onFocus={() =>
                  clearErrors('createForgotPassword.confirmPassword')
                }
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
                error={errors?.createForgotPassword?.confirmPassword?.message}
              />
            )}
          />

          <AppPressable
            accessibilityRole="button"
            accessibilityLabel="Continue"
            disabled={isPending}
            className="mt-5 min-h-14 flex-row items-center justify-center rounded-2xl bg-primary-v2 px-4 py-4"
            onPress={submitCreateForgotPassword}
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

        <View className="mt-4 rounded-3xl border border-info/40 bg-surface-v2 p-4">
          <View className="mb-3 flex-row items-center">
            <AppIcon icon={Lightbulb} size={18} className="text-info" />
            <AppText
              variant="sm"
              className="ml-2 flex-1 font-semibold text-info"
            >
              {t('app.locale.common.tipsForAStrongPassword')}
            </AppText>
          </View>
          {PASSWORD_TIPS.map(tip => (
            <View key={tip} className="mb-2 flex-row items-start">
              <View className="mr-2 mt-2 h-1 w-1 rounded-full bg-info" />
              <AppText variant="xs" className="flex-1 text-text-muted-v2">
                {tip}
              </AppText>
            </View>
          ))}
        </View>
        <AppText variant="xs" className="mt-5 text-center text-text-muted-v2">
          {t('app.locale.common.yourPrivacyIsOurPrivacy')}
        </AppText>
      </View>
      <AppLoadingModal
        visible={isPending}
        message={t(
          'app.locale.screen.createForgotPassword.pleaseWaitChangingYourPassword',
        )}
      />
    </AppScreen>
  );
}
