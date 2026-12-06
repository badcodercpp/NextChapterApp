import {
  PasswordStrength,
  PasswordStrengthResult,
} from '@/features/Landing/screens/CreatePassword/types';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { getApiErrorMessage, mapZodErrorsToForm } from '@/utils';
import { useCallback, useState } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';

import { LandingNavigationProp } from '@/features/Landing/navigation/types';
import { LandingStackParamList } from '@/features/Landing/navigation/LandingStackParamList';
import { MasterFormData } from '@/form/types';
import { createForgotPasswordSchema } from '@/form';
import { showToast } from '@/components';
import { useResetForgottenPasswordMutation } from '@/__generated__/graphql';
import { useTranslation } from 'react-i18next';

type RecoveryStartsTodayProp = RouteProp<
  LandingStackParamList,
  'CreateForgotPassword'
>;

export function getPasswordStrength(password: string): PasswordStrengthResult {
  const rules = {
    minLength: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const score = Object.values(rules).filter(Boolean).length;

  let strength: PasswordStrength = 'weak';

  if (score <= 1) {
    strength = 'weak';
  } else if (score <= 3) {
    strength = 'fair';
  } else if (score === 4) {
    strength = 'good';
  } else {
    strength = 'strong';
  }

  return {
    strength,
    score,
    rules,
  };
}

export const useCreateForgotPassword = () => {
  const [isPending, setIsPending] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const { t } = useTranslation();

  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);

  const route = useRoute<RecoveryStartsTodayProp>();
  const { resetToken } = route.params ?? {};

  const navigation = useNavigation<LandingNavigationProp>();

  const [triggerResetForgottenPasswordMutation] =
    useResetForgottenPasswordMutation();

  const {
    control,
    formState: { errors },
    setError,
    clearErrors,
  } = useFormContext<MasterFormData>();

  const password =
    useWatch({ control, name: 'createForgotPassword.password' }) || '';
  const confirmPassword =
    useWatch({ control, name: 'createForgotPassword.confirmPassword' }) || '';

  const calculatePasswordStrength = () => {
    return getPasswordStrength(password);
  };

  const submitCreateForgotPassword = useCallback(async () => {
    if (!resetToken) {
      showToast(t('app.locale.toast.somethingWentWrong'), 'error');
      return;
    }
    setIsPending(true);
    const result = createForgotPasswordSchema.safeParse({
      password,
      confirmPassword,
    });
    if (!result.success) {
      mapZodErrorsToForm({
        error: result.error,
        setError,
        clearErrors,
        parentKey: 'createForgotPassword', // Pass your master context namespace here
      });
      setIsPending(false);
      return;
    }

    try {
      await triggerResetForgottenPasswordMutation({
        input: {
          resetToken,
          newPassword: password,
        },
      }).unwrap();
      setIsPending(false);
      navigation.navigate('Login');
    } catch (error) {
      console.log('error', error);
      showToast(getApiErrorMessage(error), 'error');
    } finally {
      setIsPending(false);
    }
  }, [
    resetToken,
    password,
    confirmPassword,
    t,
    setError,
    clearErrors,
    triggerResetForgottenPasswordMutation,
    navigation,
  ]);

  return {
    password,
    confirmPassword,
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
  };
};
