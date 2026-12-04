import * as z from 'zod';

import { getLocaleString } from '@/utils';

export const loginSchema = z.object({
  email: z.email(getLocaleString('app.locale.formError.invalidEmail')),
  password: z
    .string(getLocaleString('app.locale.formError.passwordRequired'))
    .min(6, getLocaleString('app.locale.formError.passwordTooShort')),
});
