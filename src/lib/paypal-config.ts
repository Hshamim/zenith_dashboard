/**
 * PayPal Configuration Utility
 * Centralizes environment switching and API base URLs.
 */

export const PAYPAL_ENV = process.env.PAYPAL_ENV || "sandbox";

export const PAYPAL_API_BASE = PAYPAL_ENV === "live" 
  ? "https://api-m.paypal.com" 
  : "https://api-m.sandbox.paypal.com";

export const PAYPAL_AUTH = Buffer.from(
  (process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "") + ":" + (process.env.PAYPAL_CLIENT_SECRET || "")
).toString("base64");

/**
 * Generate an OAuth 2.0 access token for PayPal.
 */
export async function getPayPalAccessToken() {
  const response = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
    method: "POST",
    body: "grant_type=client_credentials",
    headers: {
      Authorization: `Basic ${PAYPAL_AUTH}`,
    },
  });

  const data = await response.json();
  return data.access_token;
}
