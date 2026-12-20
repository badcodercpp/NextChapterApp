/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BE_API_URL: string;
  readonly VITE_GOOGLE_WEB_CLIENT_ID: string;
  readonly VITE_GOOGLE_IOS_CLIENT_ID: string;
  readonly VITE_GOOGLE_ANDROID_CLIENT_ID: string;
  readonly VITE_IPFY_API_URL: string;
  readonly VITE_ANDROID_PACKAGE_ID: string;
  readonly VITE_IOS_APP_STORE_URL: string;
  readonly VITE_SUPPORT_EMAIL: string;
  readonly VITE_APP_DISPLAY_NAME: string;
  readonly VITE_FORCE_TUTORIAL: string;
  readonly VITE_APP_HOSTED_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
