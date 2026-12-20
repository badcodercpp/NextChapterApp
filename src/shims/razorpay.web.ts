export interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name?: string;
  description?: string;
  order_id?: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  notes?: Record<string, string>;
  theme?: {
    color?: string;
  };
}

export default class Razorpay {
  constructor(_options: RazorpayOptions) {
    throw new Error('Use Razorpay Web Checkout for browser payments.');
  }

  open() {
    throw new Error('Native Razorpay SDK is not available on web.');
  }
}
