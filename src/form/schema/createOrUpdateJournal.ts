import * as z from 'zod';

import { getLocaleString } from '@/utils';

export const createOrUpdateJournalSchema = z.object({
  title: z
    .string(getLocaleString('app.locale.formError.titleRequired'))
    .min(2, getLocaleString('app.locale.formError.titleTooShort')),
  content: z
    .string(getLocaleString('app.locale.formError.contentRequired'))
    .min(2, getLocaleString('app.locale.formError.contentTooShort')),
});
