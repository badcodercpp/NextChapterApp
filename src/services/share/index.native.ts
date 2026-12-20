import Share from 'react-native-share';

export interface ShareOptions {
  title?: string;
  message?: string;
  url?: string;
  type?: string;
  failOnCancel: boolean;
}

export async function share(options: ShareOptions): Promise<void> {
  await Share.open({
    title: options.title,
    message: options.message,
    url: options.url,
    type: options.type,
    failOnCancel: options.failOnCancel ?? false,
  });
}
