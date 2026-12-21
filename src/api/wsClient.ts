import { BE_API_URL } from '@env';
import { createClient } from 'graphql-ws';
import { store } from '@/state';

interface BaseApiState {
  app: {
    authtoken: {
      accessToken?: string | null;
    };
  };
}

const WS_API_URL = BE_API_URL.replace(/^http/, 'ws');

export const wsClient = createClient({
  url: WS_API_URL,

  lazy: true,

  retryAttempts: 5,

  connectionParams: () => {
    const state = store.getState() as BaseApiState;
    const accessToken = state.app.authtoken.accessToken;

    console.log('wsClient connectionParams called. Access Token:', accessToken);

    return {
      Authorization: accessToken ? `Bearer ${accessToken}` : '',
    };
  },
});
