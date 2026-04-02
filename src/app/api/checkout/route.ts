import { NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { createClient } from '@/lib/supabase';

const PREMIUM_PRICE_ID = process.env.STRIPE_PREMIUM_PRICE_ID; // Must be set in .env.local

export async function POST(req: Request) {
  if (!PREMIUM_PRICE_ID) {
    return NextResponse.json(
      { error: 'Stripe configuration missing.' },
      { status: 500 }
    );
  }

  try {
    const stripe = getStripe();
    const supabase = createClient();
    const { data: { session } } = await supabase.auth.getSession();

    // Determine return URLs
    const origin = req.headers.get('origin') || 'http://localhost:3000';
    const successUrl = `${origin}/premium-success?session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${origin}/simulator`;

    // Create Checkout Session
    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [
        {
          price: PREMIUM_PRICE_ID,
          quantity: 1,
        },
      ],
      success_url: successUrl,
      cancel_url: cancelUrl,
      // Pass the Supabase user ID in client_reference_id to fulfill the order later via webhook
      client_reference_id: session?.user?.id || 'guest', 
    });

    return NextResponse.json({ sessionId: checkoutSession.id, url: checkoutSession.url });
  } catch (error: any) {
    console.error('Error creating checkout session:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
