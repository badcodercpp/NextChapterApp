import * as z from 'zod';

import { aiChatSchema } from '@/form/schema/aiChat';
import { createAccountSchema } from '@/form/schema/createAccount';
import { createForgotPasswordSchema } from '@/form/schema/createForgotPassword';
import { createOrUpdateJournalSchema } from '@/form/schema/createOrUpdateJournal';
import { createPasswordSchema } from '@/form/schema/createPassword';
import { forgotPasswordSchema } from '@/form/schema/forgotPassword';
import { habitsSchema } from '@/form/schema/habits';
import { howAreYouFeelingSchema } from '@/form/schema/howAreYouFeeling';
import { howLongHasItBeenSchema } from '@/form/schema/howLongHasItBeen';
import { loginSchema } from '@/form/schema/login';
import { sessionReflectionSchema } from '@/form/schema/sessionReflection';
import { todaysQuestionAnswerSchema } from '@/form/schema/todaysQuestionAnswer';
import { todaysQuestionFollowupSchema } from '@/form/schema/todaysQuestionFollowup';
import { updateProfileSchema } from '@/form/schema/updateProfile';
import { verifyEmailSchema } from '@/form/schema/verifyEmail';
import { verifyIdentitySchema } from '@/form/schema/verifyIdentity';
import { whatBringsYouHereSchema } from '@/form/schema/whatBringsYouHere';
import { whatWouldYouLikeHelpWithSchema } from '@/form/schema/whatWouldYouLikeHelpWith';

export const masterSchema = z.object({
  login: loginSchema,
  whatBringsYouHere: whatBringsYouHereSchema,
  howLongHasItBeen: howLongHasItBeenSchema,
  howAreYouFeeling: howAreYouFeelingSchema,
  whatWouldYouLikeHelpWith: whatWouldYouLikeHelpWithSchema,
  createAccount: createAccountSchema,
  createPassword: createPasswordSchema,
  createForgotPassword: createForgotPasswordSchema,
  verifyEmail: verifyEmailSchema,
  forgotPassword: forgotPasswordSchema,
  verifyIdentity: verifyIdentitySchema,
  updateProfile: updateProfileSchema,
  aiChat: aiChatSchema,
  createOrUpdateJournal: createOrUpdateJournalSchema,
  todaysQuestionAnswer: todaysQuestionAnswerSchema,
  todaysQuestionFollowup: todaysQuestionFollowupSchema,
  sessionReflection: sessionReflectionSchema,
  habits: habitsSchema,
});
