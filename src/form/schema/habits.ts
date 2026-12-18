import * as z from 'zod';

import { RecoveryReasonHabit } from '@/__generated__/graphql';

export const habitsSchema = z
  .array(z.enum(RecoveryReasonHabit))
  .min(1, 'Please select at least one habit');
