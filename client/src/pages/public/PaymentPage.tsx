// ----------------- START OF FINAL, CORRECTED PaymentPage.tsx -----------------

import { useState, useEffect } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { StripeElementsOptions } from '@stripe/stripe-js';
import { stripePromise } from '@/lib/stripe';
import { apiUrl } from '@/lib/api';
import CheckoutForm from '@/components/public/CheckoutForm';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import axios from 'axios';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert } from '@/components/ui/alert';
import { Link } from 'react-router-dom';
import { CreditCard } from 'lucide-react';
import { DummyCard } from '@/components/public/DummyCard';  // <-- Correct import

export default function PaymentPage() {
  const [clientSecret, setClientSecret] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const { getCartTotal, getTotalItems } = useCartStore();
  const token = useAuthStore((state) => state.token);
  const hasHydrated = useAuthStore((state) => state._hasHydrated);

  const cartTotal = getCartTotal();
  const totalItems = getTotalItems();
  const shipping = cartTotal > 100 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const finalTotal = cartTotal + shipping + tax;

  // State to control DummyCard dialog visibility
  const [showDummyCard, setShowDummyCard] = useState(false);

  useEffect(() => {
    if (!stripePromise) return;
    const showLoadError = () => setPaymentError('Stripe could not load. Refresh the page to try again.');
    void stripePromise.then((instance) => {
      if (!instance) showLoadError();
    }, showLoadError);
  }, []);

  useEffect(() => {
    if (!stripePromise || !hasHydrated || !token || totalItems === 0) return;

    const controller = new AbortController();
    setClientSecret('');
    setPaymentError('');
    axios.post<{ clientSecret: string }>(
      apiUrl('/api/v1/payment/create-payment-intent'),
      { amount: Math.round(finalTotal * 100) },
      { headers: { Authorization: `Bearer ${token}` }, signal: controller.signal }
    ).then(({ data }) => {
      if (controller.signal.aborted) return;
      if (typeof data?.clientSecret !== 'string' || !data.clientSecret.trim()) {
        setPaymentError('No payment session was returned. Return to your cart and try again.');
        return;
      }
      setClientSecret(data.clientSecret);
    }).catch((error: unknown) => {
      if (controller.signal.aborted) return;
      setPaymentError(axios.isAxiosError(error) && error.response?.status === 503
        ? 'Checkout is unavailable. Check the API and Stripe test configuration.'
        : 'Could not start checkout. Please return to your cart and try again.');
    });

    return () => controller.abort();
  }, [hasHydrated, token, finalTotal, totalItems]);

  const checkoutMessage = !stripePromise
    ? 'Checkout is disabled. A Stripe test publishable key is required.'
    : hasHydrated && (!token || totalItems === 0)
      ? 'Sign in and add products to your cart to check out.'
      : paymentError;

  const appearance = { theme: 'stripe' as const };
  const options: StripeElementsOptions = { clientSecret, appearance };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Confirm and Pay</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Order Summary */}
        <div>
          <Card>
            <CardHeader><CardTitle>Order Summary</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between"><span>Subtotal ({totalItems} items)</span><span>${cartTotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? <span className="text-green-600">Free</span> : `$${shipping.toFixed(2)}`}</span></div>
              <div className="flex justify-between"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
              <Separator />
              <div className="flex justify-between text-lg font-semibold"><span>Total</span><span className="text-primary">${finalTotal.toFixed(2)}</span></div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Form */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Payment Details</h2>
          {checkoutMessage ? (
            <div className="space-y-3">
              <Alert variant="destructive">{checkoutMessage}</Alert>
              <Button asChild variant="outline"><Link to="/cart">Return to Cart</Link></Button>
            </div>
          ) : clientSecret ? (
            <Elements options={options} stripe={stripePromise} key={clientSecret}>
              <CheckoutForm />
            </Elements>
          ) : (
            <p role="status" className="rounded-lg border p-6 text-sm">Preparing your payment…</p>
          )}
          <div className="mt-6 flex items-center justify-center gap-2">
            <p className="text-sm text-muted-foreground">Need a test card?</p>
            <Button variant="outline" onClick={() => setShowDummyCard(true)}>
              <CreditCard className="mr-2 h-4 w-4" />
              Show Dummy Card
            </Button>
          </div>
        </div>
      </div>

      {/* Render DummyCard with proper props */}
      <DummyCard
        isOpen={showDummyCard}
        onClose={() => setShowDummyCard(false)}
      />
    </div>
  );
}
// ----------------- END OF FINAL, CORRECTED PaymentPage.tsx -----------------
