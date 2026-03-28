# PayPal Integration Skill

## When to Use This Skill
- Integrating PayPal as a payment option
- Implementing express checkout flows
- Setting up recurring billing with PayPal
- Processing refunds and payment disputes
- Handling PayPal webhooks (IPN)
- Supporting international payments
- Implementing PayPal subscriptions

## Core Concepts

### 1. Payment Products
- **PayPal Checkout**: One-time payments, express experience.
- **PayPal Subscriptions**: Recurring billing, automatic renewals.
- **PayPal Payouts**: Sending money to recipients.

### 2. Integration Methods
- **Client-Side (JS SDK)**: Smart Payment Buttons, hosted flow.
- **Server-Side (REST API)**: Full control, custom UI, advanced features.

### 3. IPN (Instant Payment Notification)
- Asynchronous payment updates.
- Verification required to ensure authenticity.

## Implementation Guide

### Server-Side Order Creation (Conceptual)
```javascript
// Example: Creating a PayPal Order
async function createOrder(amount) {
  const token = await generateAccessToken();
  const response = await fetch(`${BASE}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [{ amount: { currency_code: "USD", value: amount } }]
    })
  });
  return response.json();
}
```

### IPN / Webhooks Handling
- Use the listener URL to receive notifications from PayPal.
- **Verification**: Always verify the message with PayPal by sending it back with `cmd=_notify-validate`.
- **Handling**: Process `payment_status === 'Completed'`, `Refunded`, or `Reversed`.

### Subscription Management
- Create Product -> Create Plan -> Create Subscription.
- Use `actions.subscription.create` on the client or the Server-Side API.

## Testing & Debugging
- Use **PayPal Sandbox** for all development.
- Check the **IPN Simulator** in the PayPal Developer Dashboard.
- Monitor the **Webhook Events** log.

## Error Handling
- Wrap API calls in try-catch.
- Handle `RESOURCE_NOT_FOUND`, `AUTHORIZATION_ERROR`, and network timeouts.
