import { LandingNavigationProp } from '@/features/Landing/navigation/types';
import { MasterFormData } from '@/form/types';
import { RecoveryProgram } from '@/__generated__/graphql';
import { mapZodErrorsToForm } from '@/utils';
import { showToast } from '@/components';
import { useCallback } from 'react';
import { useFormContext } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';
import { whatBringsYouHereSchema } from '@/form';

export const useWhatBringsYouHere = () => {
  const navigation = useNavigation<LandingNavigationProp>();
  const {
    control,
    formState: { errors },
    getValues,
    setError,
    clearErrors,
  } = useFormContext<MasterFormData>();

  const submitWhatBringsYouHere = useCallback(() => {
    const whatBringsYouHere = getValues('whatBringsYouHere');
    const result = whatBringsYouHereSchema.safeParse(whatBringsYouHere);
    if (!result.success) {
      const message = result.error.issues[0]?.message;

      if (message) {
        showToast(message, 'error');
      }
      mapZodErrorsToForm({
        error: result.error,
        setError,
        clearErrors,
        parentKey: 'whatBringsYouHere', // Pass your master context namespace here
      });
      return;
    }

    if (whatBringsYouHere === RecoveryProgram.Habit) {
      navigation.navigate('Habits');
      return;
    }

    navigation.navigate('HowLongHasItBeen');
  }, [setError, clearErrors, getValues, navigation]);

  return {
    control,
    errors,
    submitWhatBringsYouHere,
  };
};
