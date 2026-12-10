import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useStripe } from '@stripe/react-stripe-js';
import { CheckCircle, Loader2 } from 'lucide-react';
import { stripePromise } from '@/lib/stripe';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { createOrder } from '@/api/orderApi';
import { Button } from '@/components/ui/button';
import { Alert } from '@/components/ui/alert';

type PaymentFeedback = {
  status: 'checking' | 'pending' | 'unverified' | 'failed' | 'order-error';
  message: string;
};

export default function OrderCompletePage() {
  const stripe = useStripe();
  const [searchParams] = useSearchParams();
  const clientSecret = searchParams.get('payment_intent_client_secret');
  const token = useAuthStore((state) => state.token);
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const checkedSecret = useRef<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<PaymentFeedback>({
    status: 'checking',
    message: 'Checking your payment…',
  });

  useEffect(() => {
    if (!stripePromise) return;
    const showLoadError = () => setFeedback({
      status: 'unverified',
      message: 'Stripe could not load. Check the payment status before trying to pay again.',
    });
    void stripePromise.then((instance) => {
      if (!instance) showLoadError();
    }, showLoadError);
  }, []);

  useEffect(() => {
    if (!stripe || !hasHydrated || !clientSecret || checkedSecret.current === clientSecret) return;
    checkedSecret.current = clientSecret;

    const saveOrder = async () => {
      const payment = await stripe.retrievePaymentIntent(clientSecret).catch(() => null);
      const intent = payment?.paymentIntent;

      if (!intent) {
        setFeedback({
          status: 'unverified',
          message: 'We could not verify your payment. Check its status before trying to pay again.',
        });
        return;
      }
      if (intent.status === 'processing' || intent.status === 'requires_action') {
        setFeedback({
          status: 'pending',
          message: intent.status === 'requires_action'
            ? 'Your payment still needs approval. Complete the Stripe step, then check the status again.'
            : 'Your payment is still processing. Check its status again shortly.',
        });
        return;
      }
      if (intent.status !== 'succeeded') {
        setFeedback({
          status: 'failed',
          message: intent.last_payment_error?.message || 'Your payment was unsuccessful. Return to your cart to try again.',
        });
        return;
      }

      setFeedback({ status: 'checking', message: 'Payment confirmed. Saving your order…' });
      try {
        const { items, shippingAddress, getCartTotal, clearCart } = useCartStore.getState();
        if (!token || items.length === 0 || !shippingAddress) {
          throw new Error('Missing order information.');
        }
        const order = await createOrder({
          orderItems: items,
          shippingAddress,
          totalPrice: getCartTotal(),
          isPaid: true,
          paidAt: new Date().toISOString(),
          paymentResult: { id: intent.id, status: intent.status },
        }, token);
        if (!order?._id) {
          throw new Error('Missing order reference.');
        }
        clearCart();
        setOrderId(order._id);
      } catch {
        setFeedback({
          status: 'order-error',
          message: 'Stripe confirmed the payment, but we could not save your order. Check your order history or contact support before paying again.',
        });
      }
    };

    void saveOrder();
  }, [clientSecret, hasHydrated, stripe, token]);

  if (orderId) {
    return (
      <div className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
        <CheckCircle aria-hidden="true" className="h-16 w-16 text-green-700 dark:text-green-300" />
        <h1 className="text-3xl font-bold text-green-800 dark:text-green-200">Order confirmed</h1>
        <Alert variant="success" role="status">Your payment was confirmed and your order was saved.</Alert>
        <p>Order ID <span className="font-mono">{orderId}</span></p>
        <Button asChild><Link to="/products">Continue Shopping</Link></Button>
      </div>
    );
  }

  const display = !stripePromise
    ? { status: 'unverified', message: 'Checkout is unavailable. A Stripe test publishable key is required.' }
    : !clientSecret
      ? { status: 'unverified', message: 'Payment details are missing. Check your order history before trying again.' }
      : feedback;
  const canCheckAgain = Boolean(clientSecret && stripePromise) && ['pending', 'unverified'].includes(display.status);

  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-3xl font-bold">Payment and order status</h1>
      {display.status === 'checking' && <Loader2 aria-hidden="true" className="h-8 w-8 animate-spin" />}
      {display.status === 'checking' || display.status === 'pending'
        ? <Alert role="status">{display.message}</Alert>
        : <Alert variant="destructive">{display.message}</Alert>}
      {canCheckAgain && <Button onClick={() => window.location.reload()}>Check Payment Status</Button>}
      {display.status === 'failed' && <Button asChild><Link to="/cart">Return to Cart</Link></Button>}
      {(display.status === 'order-error' || display.status === 'unverified') && (
        <Button asChild variant="outline"><Link to="/profile">View Order History</Link></Button>
      )}
    </div>
  );
}
