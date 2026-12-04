import { AppInput, AppText } from '@/components';
import { Controller, useFormContext } from 'react-hook-form';
import { Mail, Pencil, Phone } from 'lucide-react-native';

import { MasterFormData } from '@/form/types';
import { View } from 'react-native';
import { selectMe } from '@/state/selectors';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

interface ContactSectionProps {}

export function ContactSection({}: ContactSectionProps) {
  const {
    control,
    formState: { errors },
    clearErrors,
  } = useFormContext<MasterFormData>();

  const { t } = useTranslation();

  const { data: me } = useSelector(selectMe);

  return (
    <View className="w-full">
      {/* Section Header */}
      <View className="mb-4 flex-row items-center">
        <View className="mr-3 h-9 w-1.5 rounded-full bg-primary-v2" />

        <AppText
          variant="md"
          className="font-semibold uppercase tracking-[2.5px] text-text-muted-v2"
        >
          {t('app.locale.screen.misc.contact')}
        </AppText>
      </View>

      {/* Mobile Number */}
      <AppText variant="md" className="mb-2 px-2 text-text-v2">
        {t('app.locale.screen.misc.mobileNumber')}
      </AppText>

      <Controller
        control={control}
        name="updateProfile.phone"
        render={({ field: { onChange, onBlur, value } }) => (
          <AppInput
            placeholder={t('app.locale.screen.misc.enterMobileNumber')}
            value={value ?? ''}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors?.updateProfile?.phone?.message}
            onFocus={() => {
              clearErrors('updateProfile.phone');
            }}
            startIcon={Phone}
            endIcon={Pencil}
            inputClassName="text-text-muted-v2"
            containerClassName="min-h-[64px] rounded-[24px] border-border-v2 bg-surface-v2/60 px-4"
            className="mb-6"
          />
        )}
      />

      {/* Email */}
      <AppText variant="md" className="mb-2 px-2 text-text-v2">
        {t('app.locale.screen.misc.emailAddress')}
      </AppText>
      <AppInput
        value={me?.email}
        startIcon={Mail}
        disabled={true}
        inputClassName="text-text-muted-v2"
        containerClassName="min-h-[64px] rounded-[24px] border-border-v2 bg-surface-v2/60 px-4"
      />
    </View>
  );
}
