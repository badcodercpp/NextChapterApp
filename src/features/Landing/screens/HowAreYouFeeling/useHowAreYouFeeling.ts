import { LandingNavigationProp } from '@/features/Landing/navigation/types';
import { MasterFormData } from '@/form/types';
import { howAreYouFeelingSchema } from '@/form';
import { mapZodErrorsToForm } from '@/utils';
import { showToast } from '@/components';
import { useCallback } from 'react';
import { useFormContext } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';

export const useHowAreYouFeeling = () => {
  const navigation = useNavigation<LandingNavigationProp>();
  const {
    control,
    formState: { errors },
    getValues,
    setError,
    clearErrors,
  } = useFormContext<MasterFormData>();

  const submitHowAreYouFeeling = useCallback(() => {
    const howAreYouFeeling = getValues('howAreYouFeeling');
    const result = howAreYouFeelingSchema.safeParse(howAreYouFeeling);
    console.log('submitHowAreYouFeeling', { howAreYouFeeling, result });
    if (!result.success) {
      const message = result.error.issues[0]?.message;

      if (message) {
        showToast(message, 'error');
      }

      mapZodErrorsToForm({
        error: result.error,
        setError,
        clearErrors,
        parentKey: 'howAreYouFeeling', // Pass your master context namespace here
      });
      return;
    }

    navigation.navigate('WhatWouldYouLikeHelpWith');
  }, [navigation, getValues, setError, clearErrors]);

  return {
    control,
    errors,
    submitHowAreYouFeeling,
  };
};
