import * as z from 'zod';

import { getLocaleString } from '@/utils';

export const sessionReflectionSchema = z.object({
  realization: z
    .string(getLocaleString('app.locale.formError.realizationRequired'))
    .min(2, getLocaleString('app.locale.formError.realizationTooShort')),
  feeling: z
    .string(getLocaleString('app.locale.formError.feelingRequired'))
    .min(2, getLocaleString('app.locale.formError.feelingTooShort')),
  need: z
    .string(getLocaleString('app.locale.formError.needRequired'))
    .min(2, getLocaleString('app.locale.formError.needTooShort')),
  action: z
    .string(getLocaleString('app.locale.formError.actionRequired'))
    .min(2, getLocaleString('app.locale.formError.actionTooShort')),
  userMessage: z
    .string(getLocaleString('app.locale.formError.userMessageRequired'))
    .min(2, getLocaleString('app.locale.formError.userMessageTooShort')),
});
