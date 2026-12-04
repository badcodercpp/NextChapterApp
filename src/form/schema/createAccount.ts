import * as z from 'zod';

import { getLocaleString } from '@/utils';

export const createAccountSchema = z.object({
  email: z.email(getLocaleString('app.locale.formError.invalidEmail')),
  fullName: z
    .string(getLocaleString('app.locale.formError.nameRequired'))
    .min(3, getLocaleString('app.locale.formError.nameTooShort')),
});
