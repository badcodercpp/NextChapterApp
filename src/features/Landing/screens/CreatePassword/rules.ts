import { getLocaleString } from '@/utils';

export const PASSWORD_RULES = [
  {
    key: 'minLength',
    label: getLocaleString('app.locale.passwordrules.minLength'),
  },
  {
    key: 'uppercase',
    label: getLocaleString('app.locale.passwordrules.uppercase'),
  },
  {
    key: 'lowercase',
    label: getLocaleString('app.locale.passwordrules.lowercase'),
  },
  {
    key: 'number',
    label: getLocaleString('app.locale.passwordrules.number'),
  },
  {
    key: 'special',
    label: getLocaleString('app.locale.passwordrules.special'),
  },
] as const;

export const PASSWORD_TIPS = [
  getLocaleString('app.locale.passwordtips.mixOfLetters'),
  getLocaleString('app.locale.passwordtips.avoidUsingPersonalInfo'),
  getLocaleString('app.locale.passwordtips.dontReusePasswords'),
] as const;
