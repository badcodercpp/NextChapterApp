import {
  AppButton,
  AppCard,
  AppIcon,
  AppLoadingModal,
  AppOtpTimer,
  AppPressable,
  AppScreen,
  AppText,
} from '@/components';
import { ArrowRight, Clock3, Lock, ShieldCheck } from 'lucide-react-native';
import { Image, ScrollView, TextInput, View } from 'react-native';

import { Controller } from 'react-hook-form';
import { LandingNavigationProp } from '../../navigation/types';
import { cn } from '@/utils';
import { t } from 'i18next';
import { useNavigation } from '@react-navigation/native';
import { useRef } from 'react';
import { useVerifyIdentity } from './useVerifyIdentity';

export function VerifyIdentityScreen() {
  const navigation = useNavigation<LandingNavigationProp>();

  const { control, otp, maskedEmail, isPending, submitRequestChangePassword } =
    useVerifyIdentity();

  const inputRefs = useRef<Array<TextInput | null>>([]);

  return (
    <AppScreen
      safeBottom={true}
      safeTop={false}
      keyboard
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
          {t('app.locale.screen.verifyIdentityScreen.verifyYour')}
          <AppText variant="4xl" className="text-primary">
            {' '}
            {t('app.locale.screen.verifyIdentityScreen.identity')}
          </AppText>
        </AppText>

        <AppText variant="sm" className="mt-2 text-center text-text-secondary">
          {t('app.locale.screen.verifyIdentityScreen.nDigitVerificationCode')}
        </AppText>

        <AppText variant="sm" className="text-center text-text-secondary">
          {maskedEmail}
        </AppText>
      </View>
      <View className="flex-1 px-4">
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <View className="mt-4">
            {/* OTP */}

            <Controller
              control={control}
              name="verifyIdentity.otp"
              render={({ field: { value, onChange } }) => (
                <View className="flex-row justify-between">
                  {otp.map((digit, index) => (
                    <View
                      key={index}
                      className={cn(
                        'h-16 w-16 items-center justify-center rounded-2xl border bg-surface',
                        digit ? 'border-primary' : 'border-primary/50',
                      )}
                    >
                      <TextInput
                        ref={ref => {
                          inputRefs.current[index] = ref;
                        }}
                        value={value[index]}
                        keyboardType="number-pad"
                        maxLength={1}
                        cursorColor="#A855F7"
                        selectionColor="#A855F7"
                        className="w-full text-center text-3xl text-text"
                        onChangeText={text => {
                          const val = text.replace(/[^0-9]/g, '');

                          const next = [...value];

                          next[index] = val;

                          onChange(next);

                          if (value && index < 5) {
                            inputRefs.current[index + 1]?.focus();
                          }
                        }}
                        onKeyPress={({ nativeEvent }) => {
                          if (
                            nativeEvent.key === 'Backspace' &&
                            !otp[index] &&
                            index > 0
                          ) {
                            inputRefs.current[index - 1]?.focus();
                          }
                        }}
                      />
                    </View>
                  ))}
                </View>
              )}
            />

            <View className="mt-4 flex-1 items-end">
              <AppOtpTimer minute={2} second={0} />
            </View>

            <View className="mt-2 items-center flex-row justify-center">
              <AppIcon icon={Clock3} size={22} className="mr-2 text-primary" />
              <AppText variant="md" className="mt-3 mb-3 text-text-secondary">
                {t('app.locale.screen.verifyIdentityScreen.codeWillExpireIn')}
              </AppText>
              <View className="flex-row items-center ml-2">
                <AppText variant="md" className="text-primary">
                  {t('app.locale.screen.verifyIdentityScreen.nMinute')}
                </AppText>
              </View>
            </View>
          </View>

          <AppCard
            decorated
            className="mt-2 flex-row rounded-2xl border border-border bg-surface p-5"
          >
            <AppIcon
              icon={ShieldCheck}
              size={28}
              className="mr-4 mt-1 text-primary"
            />

            <AppText variant="md" className="flex-1 text-text-secondary">
              {t('app.locale.screen.verifyIdentityScreen.didntReceiveTheCode')}
            </AppText>
          </AppCard>
        </ScrollView>
        <View className="bg-background pt-2">
          <View className="mt-2 items-center justify-center">
            <AppButton
              title={t('app.locale.screen.verifyIdentityScreen.verifyOtp')}
              size="lg"
              fullWidth
              rightIcon={ArrowRight}
              className="mt-0"
              onPress={submitRequestChangePassword}
            />
          </View>
          <View className="mt-2 flex-row items-center justify-center">
            <AppText variant="xl" className="text-text-secondary">
              {t('app.locale.screen.verifyIdentityScreen.rememberYourPassword')}
            </AppText>

            <AppPressable
              className="ml-2"
              onPress={() => {
                navigation.navigate('Login');
              }}
            >
              <AppText
                variant="xl"
                className="font-semibold text-primary underline"
              >
                {t('app.locale.common.signIn')}
              </AppText>
            </AppPressable>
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
        message={t(
          'app.locale.screen.verifyIdentityScreen.waitVerifyingYourEmail',
        )}
      />
    </AppScreen>
  );
}
