import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set');
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2023-10-16', // Always use a recent, specific API version
  appInfo: {
    name: 'AU Property Pathfinder',
    version: '0.1.0',
  },
});
