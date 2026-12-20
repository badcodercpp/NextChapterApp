export interface ShareOptions {
  title?: string;
  message?: string;
  url?: string;
  type?: string;
  failOnCancel: boolean;
}

export function share(options: ShareOptions): Promise<void>;
