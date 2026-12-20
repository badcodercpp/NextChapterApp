export interface ShareOptions {
  title?: string;
  message?: string;
  url?: string;
  type?: string;
  failOnCancel: boolean;
}

export async function share(options: ShareOptions): Promise<void> {
  const { title, message, url } = options;

  if (navigator.share) {
    await navigator.share({
      title,
      text: message,
      url,
    });
    return;
  }

  const content = [message, url].filter(Boolean).join('\n');

  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(content);
    return;
  }

  throw new Error('Sharing is not supported in this browser.');
}
