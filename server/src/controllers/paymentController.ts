import { Request, Response } from 'express';
import Stripe from 'stripe';

export const createPaymentIntent = async (req: Request, res: Response) => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !/^(sk|rk)_test_/.test(key)) {
    res.status(503).json({ message: 'Checkout requires a Stripe test secret key.' });
    return;
  }

  const { amount } = req.body ?? {};
  if (!Number.isSafeInteger(amount) || amount <= 0) {
    res.status(400).json({ message: 'Amount must be a positive integer in cents.' });
    return;
  }

  try {
    const stripe = new Stripe(key);
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
    });

    res.status(200).json({ clientSecret: paymentIntent.client_secret });
  } catch (error: any) {
    res.status(400).json({ error: { message: error.message } });
  }
};