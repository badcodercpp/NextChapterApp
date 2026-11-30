import i18n from '@/translation/i18n';

export const getLocaleString = (key: string) => {
  return i18n.t(key) ?? key;
};
