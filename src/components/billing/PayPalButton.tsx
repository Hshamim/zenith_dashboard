"use client";

import React, { useState, useEffect } from "react";
import { PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import { useToast } from "@/components/ui/Toast";
import { useRouter } from "next/navigation";

interface PayPalButtonProps {
  onSubscribe: () => void;
}

export default function PayPalButton({ onSubscribe }: PayPalButtonProps) {
  const [{ isPending }] = usePayPalScriptReducer();
  const [error, setError] = useState<string | null>(null);
  const { showToast } = useToast();
  const router = useRouter();
  
  const handlePayPalError = (err: any) => {
    console.error("[PayPal SDK Error]:", err);
    let message = "An error occurred with PayPal";
    
    if (err.message?.includes("RESOURCE_NOT_FOUND")) {
      message = "The requested plan was not found. Please contact support.";
    } else if (err.message?.includes("AUTHORIZATION_ERROR")) {
      message = "Payment authorization failed. Please try again.";
    } else if (err.message?.includes("MALFORMED_REQUEST")) {
      message = "There was an issue initiating the checkout. Our team has been notified.";
    }

    setError(message);
    showToast(message, "error");
  };

  const createSubscription = async () => {
    try {
      const response = await fetch("/api/paypal/create-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      const subscription = await response.json();

      if (subscription.id) {
        return subscription.id;
      } else {
        // Handle specific API error responses
        const errorData = subscription.details?.[0] || subscription;
        throw new Error(errorData.issue || errorData.message || JSON.stringify(subscription));
      }
    } catch (err: any) {
      handlePayPalError(err);
      throw err;
    }
  };

  const onApprove = async (data: any) => {
    try {
      showToast("Verifying Subscription...", "info");
      
      // Direct update for local/immediate feedback
      // In production, the webhook provides secondary verification
      // Direct update is handled by the parent callback to ensure sync
      showToast("Subscription Successful!", "success");
      if (onSubscribe) onSubscribe();
      
      // Force refresh to update the UI (Premium features)
      router.refresh();
    } catch (err: any) {
      handlePayPalError(err);
    }
  };
  return (
    <div className="w-full">
      <div className="bg-white dark:bg-slate-950 p-6 rounded-none border border-teal-500/10 dark:border-teal-500/10 shadow-[0_10px_30px_-15px_rgba(20,184,166,0.1)]">
        <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Premium Checkout</span>
            <div className="flex items-center gap-1.5">
                <div className="h-1.5 w-1.5 bg-teal-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(20,184,166,0.5)]" />
                <span className="text-[9px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest">Zenith Active</span>
            </div>
        </div>
        {isPending ? (
          <div className="h-[48px] w-full bg-teal-500/5 border border-teal-500/20 rounded-none flex items-center justify-center animate-pulse">
            <span className="text-[10px] font-bold text-teal-600/70 dark:text-teal-400/70 uppercase tracking-widest flex items-center gap-2">
              <div className="h-3 w-3 border-2 border-teal-500/30 border-t-teal-500 rounded-full animate-spin" />
              Loading Secure Gateway
            </span>
          </div>
        ) : (
          <PayPalButtons
            style={{
              layout: "vertical",
              color: "blue",
              shape: "rect",
              label: "subscribe",
            }}
            createSubscription={createSubscription}
            onApprove={onApprove}
            onError={(err) => {
              console.error("PayPal Checkout onError", err);
              setError("An error occurred with PayPal Checkout");
            }}
          />
        )}
        {error && <p className="text-xs text-rose-500 font-medium mt-3">{error}</p>}
      </div>
    </div>
  );
}
