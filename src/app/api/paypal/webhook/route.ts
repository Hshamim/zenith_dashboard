import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db_client";
import { PAYPAL_ENV } from "@/lib/paypal-config";

/**
 * Handle PayPal Webhook events.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const eventType = body.event_type;
    const resource = body.resource;

    console.log(`[PayPal Webhook] [${PAYPAL_ENV}] Received event: ${eventType}`);

    switch (eventType) {
      case "BILLING.SUBSCRIPTION.ACTIVATED":
      case "PAYMENT.SALE.COMPLETED": {
        const email = resource.subscriber?.email_address || resource.payer?.email_address;
        
        if (email) {
          console.log(`[PayPal Webhook] Upgrading user: ${email} to pro`);
          await prisma.user.update({
            where: { email },
            data: { subscription: "pro" }
          });
        }
        break;
      }

      case "BILLING.SUBSCRIPTION.CANCELLED":
      case "BILLING.SUBSCRIPTION.EXPIRED":
      case "BILLING.SUBSCRIPTION.SUSPENDED": {
        const email = resource.subscriber?.email_address;
        if (email) {
          console.log(`[PayPal Webhook] Downgrading user: ${email} to free`);
          await prisma.user.update({
            where: { email },
            data: { subscription: "free" }
          });
        }
        break;
      }

      default:
        console.log(`[PayPal Webhook] Unhandled event type: ${eventType}`);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error("[PayPal Webhook] Error processing event:", error);
    return NextResponse.json({ error: "Webhook Error" }, { status: 400 });
  }
}
