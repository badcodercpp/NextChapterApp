export const PASSWORD_RULES = [
  {
    key: 'minLength',
    label: 'At least 8 characters long',
  },
  {
    key: 'uppercase',
    label: 'Include uppercase letter',
  },
  {
    key: 'lowercase',
    label: 'Include lowercase letter',
  },
  {
    key: 'number',
    label: 'Include at least one number',
  },
  {
    key: 'special',
    label: 'Include at least one special char',
  },
] as const;

export const PASSWORD_TIPS = [
  'Use a mix of letters, numbers & symbols',
  'Avoid using personal info like your name or birthday',
  "Don't reuse passwords from other accounts",
] as const;
