import { loadStripe } from '@stripe/stripe-js';

const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
export const stripePromise = publishableKey?.startsWith('pk_test_')
  ? loadStripe(publishableKey)
  : null;
