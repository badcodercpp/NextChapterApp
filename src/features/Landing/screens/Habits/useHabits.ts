import { LandingNavigationProp } from '@/features/Landing/navigation/types';
import { MasterFormData } from '@/form/types';
import { habitsSchema } from '@/form';
import { mapZodErrorsToForm } from '@/utils';
import { showToast } from '@/components';
import { useCallback } from 'react';
import { useFormContext } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';

export const useHabits = () => {
  const navigation = useNavigation<LandingNavigationProp>();
  const {
    control,
    formState: { errors },
    getValues,
    setError,
    clearErrors,
  } = useFormContext<MasterFormData>();

  const submitHabits = useCallback(() => {
    const habits = getValues('habits');
    const result = habitsSchema.safeParse(habits);
    if (!result.success) {
      const message = result.error.issues[0]?.message;

      if (message) {
        showToast(message, 'error');
      }

      mapZodErrorsToForm({
        error: result.error,
        setError,
        clearErrors,
        parentKey: 'habits', // Pass your master context namespace here
      });
      return;
    }

    navigation.navigate('HowLongHasItBeen');
  }, [navigation, getValues, setError, clearErrors]);

  return {
    control,
    errors,
    submitHabits,
  };
};
