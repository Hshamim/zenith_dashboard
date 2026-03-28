import { NextRequest, NextResponse } from "next/server";
import { PAYPAL_API_BASE, getPayPalAccessToken } from "@/lib/paypal-config";

/**
 * Process a refund for a specific capture.
 * Following the paypal-integration skill for standardized refund workflows.
 */
export async function POST(req: NextRequest) {
  try {
    const { captureId, amount, note } = await req.json();

    if (!captureId) {
      return NextResponse.json({ error: "Missing captureId" }, { status: 400 });
    }

    const accessToken = await getPayPalAccessToken();
    const url = `${PAYPAL_API_BASE}/v2/payments/captures/${captureId}/refund`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        amount: amount ? {
          value: amount,
          currency_code: "USD"
        } : undefined,
        note_to_payer: note || "Refund processed by Zenith SaaS"
      }),
    });

    const data = await response.json();
    
    if (response.status === 201 || response.status === 200) {
        return NextResponse.json({ success: true, ...data });
    } else {
        console.error("[PayPal Refund] API Error:", data);
        return NextResponse.json(data, { status: response.status });
    }
  } catch (error) {
    console.error("[PayPal Refund] Error:", error);
    return NextResponse.json({ error: "Failed to process refund" }, { status: 500 });
  }
}
