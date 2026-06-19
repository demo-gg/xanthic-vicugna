import { Request, Response } from "express";
import Stripe from "stripe";
import { StripeWebhookEvent } from "./types";
import { paymentConfig } from "./config";

const stripe = new Stripe(paymentConfig.stripeApiKey);

export async function handleWebhook(
  req: Request,
  res: Response
): Promise<void> {
  const signature = req.headers["stripe-signature"];

  try {
    const event = stripe.webhooks.constructEvent(
      req.body,
      signature as string,
      paymentConfig.webhookSecret
    ) as StripeWebhookEvent;

    switch (event.type) {
      case "payment_intent.succeeded":
        console.log("Payment succeeded:", event.data);
        break;
      case "payment_intent.payment_failed":
        console.log("Payment failed:", event.data);
        break;
      default:
        console.log("Unhandled event type:", event.type);
    }

    res.json({ received: true });
  } catch (err) {
    res.status(400).send(`Webhook Error: ${err}`);
  }
}
