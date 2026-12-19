import { APP_HOSTED_URL } from '@env';

export type AppWebViewType = 'privacy' | 'terms';

export interface AppWebViewConfig {
  title: string;
  url: string;
}

export const appWebViewConfig: Record<AppWebViewType, AppWebViewConfig> = {
  privacy: {
    title: 'Privacy Policy',
    url: `${APP_HOSTED_URL}/privacy`,
  },
  terms: {
    title: 'Terms & Conditions',
    url: `${APP_HOSTED_URL}/terms`,
  },
};
