import {
  DefaultValues,
  FormProvider,
  UseFormReset,
  useForm,
} from 'react-hook-form';
import React, { useCallback } from 'react';

import { MasterFormData } from '@/form/types';
import { masterSchema } from '@/form/schema';
import { zodResolver } from '@hookform/resolvers/zod';
// import {
//   RecoveryProgram,
//   RecoveryReasonCurrentFeeling,
//   RecoveryReasonEndGoal,
//   RecoveryReasonTimeline,
// } from '@/__generated__/graphql';

const DEFAULT_VALUES: DefaultValues<MasterFormData> = {
  // whatBringsYouHere: RecoveryProgram.Breakup,
  // howLongHasItBeen: RecoveryReasonTimeline.Today,
  // howAreYouFeeling: [
  //   RecoveryReasonCurrentFeeling.Heartbroken,
  //   RecoveryReasonCurrentFeeling.Lonely,
  //   RecoveryReasonCurrentFeeling.Numb,
  // ],
  // whatWouldYouLikeHelpWith: [
  //   RecoveryReasonEndGoal.Overthinking,
  //   RecoveryReasonEndGoal.Sleep,
  //   RecoveryReasonEndGoal.Heal,
  // ],
  howAreYouFeeling: [],
  whatWouldYouLikeHelpWith: [],
  habits: [],
  verifyEmail: {
    otp: ['', '', '', ''],
  },
  verifyIdentity: {
    otp: ['', '', '', ''],
  },
  aiChat: {
    message: '',
  },
  createOrUpdateJournal: {
    title: '',
    content: '',
  },
  todaysQuestionAnswer: {
    answer: '',
  },
  todaysQuestionFollowup: {
    answer: '',
  },
  sessionReflection: {
    realization: '',
    feeling: '',
    need: '',
    action: '',
    userMessage: '',
  },
};

// Entire app Form
export function MasterFormProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const methods = useForm<MasterFormData>({
    resolver: zodResolver(masterSchema),
    mode: 'onTouched',
    defaultValues: DEFAULT_VALUES,
  });
  const { reset: resetForm } = methods;

  // Screens reset only their own section. Merge that over the defaults so
  // every other section keeps a value instead of becoming undefined.
  const reset = useCallback<UseFormReset<MasterFormData>>(
    (values, keepStateOptions) =>
      resetForm(
        values && typeof values !== 'function'
          ? { ...DEFAULT_VALUES, ...values }
          : values,
        keepStateOptions,
      ),
    [resetForm],
  );

  return (
    <FormProvider {...methods} reset={reset}>
      {children}
    </FormProvider>
  );
}
