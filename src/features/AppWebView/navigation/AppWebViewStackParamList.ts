import { AppWebViewRoutes } from './AppWebViewRoutes';

export type AppWebViewStackParamList = {
  [AppWebViewRoutes.AppWebViewStack]: {
    type: 'privacy' | 'terms';
  };
};
