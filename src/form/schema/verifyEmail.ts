import * as z from 'zod';

import { getLocaleString } from '@/utils';

export const verifyEmailSchema = z.object({
  otp: z.array(
    z
      .string(getLocaleString('app.locale.formError.otpRequired'))
      .min(1, getLocaleString('app.locale.formError.otpRequired')),
  ),
});
