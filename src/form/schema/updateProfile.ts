import * as z from 'zod';

import { Gender } from '@/__generated__/graphql';
import { getLocaleString } from '@/utils';

export const updateProfileSchema = z.object({
  displayName: z
    .string(getLocaleString('app.locale.formError.displayNameRequired'))
    .min(2, getLocaleString('app.locale.formError.displayNameTooShort'))
    .max(100, getLocaleString('app.locale.formError.displayNameTooLong')),
  bio: z.string().optional().nullable(),
  phone: z
    .string()
    .max(15, getLocaleString('app.locale.formError.phoneTooLong'))
    .optional()
    .nullable(),
  gender: z.enum(Gender).optional().nullable(),
  locationName: z.string().optional().nullable(),
  locationLat: z.string().optional().nullable(),
  locationLong: z.string().optional().nullable(),
  dob: z.string().optional().nullable(),
});
