import { PaymentConfig } from "./types";

function loadConfig(): PaymentConfig {
  const apiKey = process.env.STRIPE_API_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!apiKey || !webhookSecret) {
    throw new Error(
      "Missing required environment variables: STRIPE_API_KEY, STRIPE_WEBHOOK_SECRET"
    );
  }

  return {
    stripeApiKey: apiKey,
    webhookSecret: webhookSecret,
    apiVersion: "2024-04-10",
    environment: (process.env.NODE_ENV as "sandbox" | "production") || "sandbox",
  };
}

export const paymentConfig = loadConfig();
