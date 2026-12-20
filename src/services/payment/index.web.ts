import type { RazorpayCheckoutInput, RazorpayCheckoutResponse } from './index';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, callback: (response: any) => void) => void;
    };
  }
}

export function openRazorpayCheckout(
  input: RazorpayCheckoutInput,
): Promise<RazorpayCheckoutResponse> {
  return new Promise((resolve, reject) => {
    if (!window.Razorpay) {
      reject(new Error('Razorpay Web Checkout is not loaded.'));
      return;
    }

    const checkout = new window.Razorpay({
      key: input.keyId,
      amount: input.amount,
      currency: input.currency,
      name: input.name,
      description: input.description,
      order_id: input.orderId,
      prefill: {
        email: input.email ?? '',
        contact: input.contact ?? '',
      },
      theme: {
        color: '#6366F1',
      },
      handler: (response: RazorpayCheckoutResponse) => {
        resolve(response);
      },
      modal: {
        ondismiss: () => reject(new Error('Payment cancelled')),
      },
    });

    checkout.on('payment.failed', (response: any) => {
      reject(new Error(response.error?.description ?? 'Payment failed'));
    });

    checkout.open();
  });
}
