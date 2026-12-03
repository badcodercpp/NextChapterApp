import {
  getApiErrorMessage,
  mapZodErrorsToForm,
  maskEmailFixed,
} from '@/utils';
import { useCallback, useState } from 'react';

import { LandingNavigationProp } from '@/features/Landing/navigation/types';
import { MasterFormData } from '@/form/types';
import { showToast } from '@/components';
import { useFormContext } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { useVerifyForgotPasswordOtpMutation } from '@/__generated__/graphql';
import { verifyIdentitySchema } from '@/form';

export const useVerifyIdentity = () => {
  const [isPending, setIsPending] = useState<boolean>(false);
  const {
    control,
    formState: { errors },
    setError,
    clearErrors,
    getValues,
  } = useFormContext<MasterFormData>();
  const navigation = useNavigation<LandingNavigationProp>();

  const [triggerVerifyForgotPasswordOtpMutation] =
    useVerifyForgotPasswordOtpMutation();

  const otp = getValues('verifyIdentity.otp') || [];
  const email = getValues('forgotPassword.email') || '';
  const maskedEmail = maskEmailFixed(email);

  const submitRequestChangePassword = useCallback(async () => {
    const finalEmail = getValues('forgotPassword.email') || '';
    const finalOtp = getValues('verifyIdentity.otp') || [];
    setIsPending(true);
    const result = verifyIdentitySchema.safeParse({ otp: finalOtp });
    if (!result.success) {
      mapZodErrorsToForm({
        error: result.error,
        setError,
        clearErrors,
        parentKey: 'verifyIdentity', // Pass your master context namespace here
      });
      setIsPending(false);
      return;
    }

    try {
      const data = await triggerVerifyForgotPasswordOtpMutation({
        input: {
          email: finalEmail,
          otp: finalOtp.join(''),
        },
      }).unwrap();
      setIsPending(false);

      navigation.replace('CreateForgotPassword', {
        resetToken: data?.verifyForgotPasswordOtp?.resetToken ?? '',
      });
    } catch (error) {
      console.log('error', error);
      showToast(getApiErrorMessage(error), 'error');
    } finally {
      setIsPending(false);
    }
  }, [
    getValues,
    setError,
    clearErrors,
    triggerVerifyForgotPasswordOtpMutation,
    navigation,
  ]);

  return {
    control,
    errors,
    otp,
    email,
    maskedEmail,
    isPending,
    submitRequestChangePassword,
  };
};
