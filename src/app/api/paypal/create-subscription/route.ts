import { NextResponse } from "next/server";
import { PAYPAL_API_BASE, getPayPalAccessToken } from "@/lib/paypal-config";

export async function POST() {
  try {
    const accessToken = await getPayPalAccessToken();
    const url = `${PAYPAL_API_BASE}/v1/billing/subscriptions`;
    const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").trim();
    
    const requestBody = {
      plan_id: "P-6UL840874M077545XNHDDYOQ", // ZENITH PRO PLAN V2
      application_context: {
        brand_name: "Zenith SaaS",
        locale: "en-US",
        shipping_preference: "NO_SHIPPING",
        user_action: "SUBSCRIBE_NOW",
        return_url: `${appUrl}/billing?success=true`,
        cancel_url: `${appUrl}/billing?cancel=true`,
      },
    };

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(requestBody),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("Failed to create subscription:", error);
    return NextResponse.json({ error: "Failed to create subscription." }, { status: 500 });
  }
}
