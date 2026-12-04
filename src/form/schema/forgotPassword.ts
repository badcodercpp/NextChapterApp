import * as z from 'zod';

import { getLocaleString } from '@/utils';

export const forgotPasswordSchema = z.object({
  email: z.email(getLocaleString('app.locale.formError.invalidEmail')),
});
