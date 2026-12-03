import { getApiErrorMessage, mapZodErrorsToForm } from '@/utils';
import { useCallback, useState } from 'react';

import { LandingNavigationProp } from '@/features/Landing/navigation/types';
import { MasterFormData } from '@/form/types';
import { forgotPasswordSchema } from '@/form';
import { showToast } from '@/components';
import { useFormContext } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { useRequestForgotPasswordOtpMutation } from '@/__generated__/graphql';

export const useForgotPassword = () => {
  const [isPending, setIsPending] = useState<boolean>(false);
  const {
    control,
    formState: { errors },
    getValues,
    clearErrors,
    setError,
  } = useFormContext<MasterFormData>();
  const navigation = useNavigation<LandingNavigationProp>();

  const [triggerRequestForgotPasswordOtpMutation] =
    useRequestForgotPasswordOtpMutation();

  const submitRequestChangePassword = useCallback(async () => {
    setIsPending(true);
    const email = getValues('forgotPassword.email');
    const result = forgotPasswordSchema.safeParse({ email });
    if (!result.success) {
      mapZodErrorsToForm({
        error: result.error,
        setError,
        clearErrors,
        parentKey: 'forgotPassword', // Pass your master context namespace here
      });
      setIsPending(false);
      return;
    }

    try {
      await triggerRequestForgotPasswordOtpMutation({
        input: {
          email,
        },
      }).unwrap();
      setIsPending(false);

      navigation.replace('VerifyIdentity');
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
    triggerRequestForgotPasswordOtpMutation,
    navigation,
  ]);

  return {
    control,
    errors,
    clearErrors,
    isPending,
    submitRequestChangePassword,
  };
};
