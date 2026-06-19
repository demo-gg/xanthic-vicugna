export interface PaymentConfig {
  stripeApiKey: string;
  webhookSecret: string;
  apiVersion: string;
  environment: "sandbox" | "production";
}

export interface PaymentIntentRequest {
  amount: number;
  currency: string;
  customerId?: string;
  description?: string;
  statementDescriptor?: string;
}

export interface PaymentResponse {
  success: boolean;
  transactionId: string;
  status: string;
  amount: number;
  currency: string;
  timestamp: Date;
}

export interface StripeWebhookEvent {
  id: string;
  type: string;
  object: string;
  data: Record<string, unknown>;
}
