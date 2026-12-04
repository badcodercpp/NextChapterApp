import {
  AppIcon,
  AppLoadingModal,
  AppOtpTimer,
  AppPressable,
  AppScreen,
  AppText,
} from '@/components';
import {
  Clock3,
  Delete,
  Mail,
  ShieldCheck,
  Smartphone,
} from 'lucide-react-native';
import { TextInput, View } from 'react-native';
import { useRef, useState } from 'react';

import { Controller } from 'react-hook-form';
import { cn } from '@/utils';
import { useTranslation } from 'react-i18next';
import { useVerifyEmail } from './useVerifyEmail';

const KEYPAD = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'delete'];

export function VerifyEmailScreen() {
  const {
    control,
    otp,
    maskedEmail,
    submitVerifyEmail,
    navigation,
    clearErrors,
    isPending,
  } = useVerifyEmail();
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const { t } = useTranslation();

  return (
    <AppScreen
      scroll
      safeArea={false}
      safeTop={false}
      className="bg-background"
      contentClassName="grow items-center bg-background px-5 pb-8 pt-2"
    >
      <View className="w-full max-w-md">
        <View className="items-center pb-6 pt-6">
          <View className="h-20 w-20 items-center justify-center rounded-3xl bg-primary">
            <AppIcon
              icon={Smartphone}
              size={34}
              className="text-on-primary-v2"
            />
            <View className="absolute -right-1 -top-1 h-6 w-6 items-center justify-center rounded-full border-2 border-background bg-success">
              <AppText variant="xs" className="font-bold text-white">
                {otp.length}
              </AppText>
            </View>
          </View>
          <AppText
            variant="4xl"
            className="mt-6 text-center font-bold text-text"
          >
            {t('app.locale.screen.verifyEmailScreen.enterOtp')}
          </AppText>
          <AppText
            variant="sm"
            className="mt-3 text-center text-text-secondary"
          >
            {t('app.locale.screen.verifyEmailScreen.weSent')} {otp.length}{' '}
            {t('app.locale.screen.verifyEmailScreen.nDigitCode')}
          </AppText>
          <View className="mt-4 max-w-full flex-row items-center rounded-full border border-primary bg-surface px-3">
            <AppIcon icon={Mail} size={16} className="text-primary" />
            <AppText
              variant="sm"
              className="ml-2 shrink font-semibold text-text"
            >
              {maskedEmail}
            </AppText>
            <AppPressable
              accessibilityRole="button"
              accessibilityLabel="Change email"
              className="min-h-11 justify-center pl-2"
              onPress={() => navigation.navigate('CreateAccount')}
            >
              <AppText
                variant="sm"
                className="font-semibold text-text-secondary"
              >
                {t('app.locale.screen.verifyEmailScreen.changeEmail')}
              </AppText>
            </AppPressable>
          </View>
        </View>

        <Controller
          control={control}
          name="verifyEmail.otp"
          render={({
            field: { value, onChange, onBlur },
            fieldState: { error },
          }) => {
            const focusDigit = (index: number) => {
              setActiveIndex(index);
              inputRefs.current[index]?.focus();
            };

            const enterDigits = (text: string, index: number) => {
              const digits = text
                .replace(/[^0-9]/g, '')
                .slice(0, value.length - index);
              if (text && !digits) {
                return;
              }
              const next = [...value];
              if (!digits) {
                next[index] = '';
              } else {
                digits.split('').forEach((digit, offset) => {
                  next[index + offset] = digit;
                });
              }
              clearErrors('verifyEmail.otp');
              onChange(next);
              focusDigit(Math.min(index + digits.length, value.length - 1));
            };

            const deleteDigit = (index: number) => {
              const target = value[index] || index === 0 ? index : index - 1;
              const next = [...value];
              next[target] = '';
              clearErrors('verifyEmail.otp');
              onChange(next);
              focusDigit(target);
            };

            return (
              <>
                <View className="flex-row justify-center gap-3">
                  {value.map((digit, index) => (
                    <View
                      key={index}
                      className={cn(
                        'h-16 max-w-16 flex-1 items-center justify-center rounded-2xl border bg-surface',
                        digit ? 'border-primary' : 'border-primary/50',
                        index === activeIndex && 'border-2 border-primary',
                        error && 'border-error',
                      )}
                    >
                      <TextInput
                        ref={ref => {
                          inputRefs.current[index] = ref;
                        }}
                        accessibilityLabel={`OTP digit ${index + 1}`}
                        value={digit}
                        keyboardType="number-pad"
                        showSoftInputOnFocus={false}
                        autoComplete="one-time-code"
                        textContentType="oneTimeCode"
                        maxLength={value.length}
                        selection={{ start: 0, end: digit.length }}
                        selectionColorClassName="accent-primary"
                        className="h-full w-full text-center text-2xl text-text"
                        onFocus={() => setActiveIndex(index)}
                        onBlur={onBlur}
                        onChangeText={text => enterDigits(text, index)}
                        onKeyPress={({ nativeEvent }) => {
                          if (nativeEvent.key === 'Backspace' && !digit) {
                            deleteDigit(index);
                          }
                        }}
                      />
                    </View>
                  ))}
                </View>
                {error && (
                  <AppText
                    accessibilityRole="alert"
                    variant="sm"
                    className="mt-2 text-center text-error"
                  >
                    {error.message ||
                      t(
                        'app.locale.screen.misc.pleaseEnterCompleteVerificationCode',
                      )}
                  </AppText>
                )}

                <View className="my-5 flex-row items-center justify-center">
                  <View className="mr-2">
                    <AppIcon
                      icon={Clock3}
                      size={18}
                      className="text-text-secondary"
                    />
                  </View>
                  <AppOtpTimer
                    minute={2}
                    second={0}
                    textClassName="font-semibold text-primary"
                  />
                </View>
                <AppPressable
                  accessibilityRole="button"
                  accessibilityLabel="Verify OTP"
                  className="min-h-14 flex-row items-center justify-center rounded-2xl bg-primary px-4 py-4"
                  onPress={submitVerifyEmail}
                >
                  <AppIcon
                    icon={ShieldCheck}
                    size={22}
                    className="text-on-primary-v2"
                  />
                  <AppText
                    variant="lg"
                    className="ml-3 font-semibold text-on-primary-v2"
                  >
                    {t('app.locale.screen.verifyEmailScreen.verifyOtp')}
                  </AppText>
                </AppPressable>
                <AppText
                  variant="xs"
                  className="mt-4 text-center text-text-secondary"
                >
                  {t('app.locale.screen.verifyEmailScreen.didntReceiveTheCode')}
                </AppText>
                <View className="my-5 flex-row items-center">
                  <View className="h-px flex-1 bg-border" />
                  <AppText variant="xs" className="mx-3 text-text-secondary">
                    {t('app.locale.screen.verifyEmailScreen.orEnterManually')}
                  </AppText>
                  <View className="h-px flex-1 bg-border" />
                </View>

                <View className="flex-row flex-wrap justify-between gap-y-3">
                  {KEYPAD.map((key, index) =>
                    key ? (
                      <AppPressable
                        key={key}
                        accessibilityRole="button"
                        accessibilityLabel={
                          key === 'delete' ? 'Delete digit' : `Enter ${key}`
                        }
                        className={cn(
                          'h-14 w-[31%] items-center justify-center rounded-2xl border border-border bg-surface',
                          key === 'delete' && 'border-primary',
                        )}
                        onPress={() =>
                          key === 'delete'
                            ? deleteDigit(activeIndex)
                            : enterDigits(key, activeIndex)
                        }
                      >
                        {key === 'delete' ? (
                          <AppIcon
                            icon={Delete}
                            size={22}
                            className="text-primary"
                          />
                        ) : (
                          <AppText
                            variant="xl"
                            className="font-semibold text-text"
                          >
                            {key}
                          </AppText>
                        )}
                      </AppPressable>
                    ) : (
                      <View key={`empty-${index}`} className="h-14 w-[31%]" />
                    ),
                  )}
                </View>
              </>
            );
          }}
        />
      </View>
      <AppLoadingModal
        visible={isPending}
        message={t(
          'app.locale.screen.verifyEmailScreen.waitVerifyingYourEmail',
        )}
      />
    </AppScreen>
  );
}
