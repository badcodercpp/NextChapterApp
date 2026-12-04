import * as z from 'zod';

import { getLocaleString } from '@/utils';

export const todaysQuestionAnswerSchema = z.object({
  answer: z
    .string(getLocaleString('app.locale.formError.answerRequired'))
    .min(2, getLocaleString('app.locale.formError.answerTooShort')),
});
