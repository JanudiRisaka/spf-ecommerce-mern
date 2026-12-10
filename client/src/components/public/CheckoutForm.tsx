// ----------------- START OF FINAL CheckoutForm.tsx -----------------
import { useState } from 'react';
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

export default function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();

  const [message, setMessage] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements || !isReady || isLoading) return;

    setMessage(null);
    setIsLoading(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: { return_url: `${window.location.origin}/order/complete` },
      });
      if (error) {
        setMessage(error.message || 'Payment could not be confirmed. Please try again.');
      }
    } catch {
      setMessage('Payment could not be confirmed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form id="payment-form" onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement
        id="payment-element"
        onReady={() => {
          setIsReady(true);
          setMessage(null);
        }}
        onLoadError={({ error }) => {
          setIsReady(false);
          setMessage(error.message || 'The payment form could not load. Please refresh to try again.');
        }}
      />
      {!isReady && !message && <p role="status" className="text-sm">Loading the payment form…</p>}
      <Button type="submit" disabled={isLoading || !stripe || !elements || !isReady} id="submit" className="w-full">
        <span id="button-text">
          {isLoading && <Loader2 aria-hidden="true" className="inline animate-spin" />}
          {isLoading ? 'Confirming payment…' : 'Pay now'}
        </span>
      </Button>
      {message && <Alert variant="destructive" id="payment-message">{message}</Alert>}
    </form>
  );
}
// ----------------- END OF FINAL CheckoutForm.tsx -----------------
