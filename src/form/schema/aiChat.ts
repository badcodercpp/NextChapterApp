import * as z from 'zod';

import { getLocaleString } from '@/utils';

export const aiChatSchema = z.object({
  message: z
    .string(getLocaleString('app.locale.formError.messageRequired'))
    .min(2, getLocaleString('app.locale.formError.messageTooShort')),
});
