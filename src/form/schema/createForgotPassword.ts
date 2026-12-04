import * as z from 'zod';

import { getLocaleString } from '@/utils';

export const forgotPasswordValidation = z
  .string()
  .min(8, getLocaleString('app.locale.formError.passwordTooShort'))
  .max(20, getLocaleString('app.locale.formError.passwordTooLong'))
  .regex(/[A-Z]/, getLocaleString('app.locale.formError.passwordUppercase'))
  .regex(/[a-z]/, getLocaleString('app.locale.formError.passwordLowercase'))
  .regex(/[0-9]/, getLocaleString('app.locale.formError.passwordNumber'))
  .regex(
    /[^A-Za-z0-9]/,
    getLocaleString('app.locale.formError.passwordSpecialChar'),
  );

export const createForgotPasswordSchema = z
  .object({
    password: forgotPasswordValidation,
    confirmPassword: forgotPasswordValidation,
  })
  .refine(data => data.password === data.confirmPassword, {
    message: getLocaleString('app.locale.formError.passwordsMustMatch'),
    path: ['confirmPassword'], // Assigns the error to the confirm field
  });
