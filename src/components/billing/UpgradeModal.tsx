"use client";

import React, { useEffect, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, ShieldCheck, Zap, BarChart3, Users, Layout, Check, Crown, Lock } from 'lucide-react';
import { PayPalScriptProvider, PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';
import { useAuth } from '@/components/AuthProvider';
import { useRouter } from 'next/navigation';
import { useLayout } from '../LayoutProvider';
const PAYPAL_CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "test";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRO_FEATURES = [
  { icon: BarChart3, label: 'Advanced Analytics Dashboard', desc: 'Real-time metrics & insights' },
  { icon: Users, label: 'Customer Management', desc: 'Full CRM with neural leads' },
  { icon: Sparkles, label: 'AI-Powered Suggestions', desc: 'Smart task & workflow assistance' },
  { icon: Layout, label: 'Custom Board Views', desc: 'Personalized Kanban layouts' },
  { icon: ShieldCheck, label: 'Priority Support', desc: '24/7 enterprise-grade support' },
  { icon: Zap, label: 'Unlimited Integrations', desc: 'Connect all your tools' },
];

function PayPalCheckoutButton({ onSuccess }: { onSuccess: () => void }) {
  const [{ isPending }] = usePayPalScriptReducer();
  const { showToast } = useToast();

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
        const errorData = subscription.details?.[0] || subscription;
        throw new Error(errorData.issue || errorData.message || JSON.stringify(subscription));
      }
    } catch (err: any) {
      console.error("[PayPal SDK Error]:", err);
      showToast("Failed to initialize checkout. Please try again.", "error");
      throw err;
    }
  };

  const onApprove = async (data: any) => {
    try {
      showToast("Verifying Subscription...", "info");
      const { updateUserSubscription } = await import("@/app/billing/actions");
      await updateUserSubscription("pro");
      showToast("Welcome to the Elite! 🚀", "success");
      onSuccess();
    } catch (err: any) {
      console.error("[PayPal Approve Error]:", err);
      showToast("Subscription verification failed. Please contact support.", "error");
    }
  };

  if (isPending) {
    return (
      <div className="h-[48px] w-full bg-teal-500/5 border border-teal-500/20 rounded-none flex items-center justify-center animate-pulse">
        <span className="text-[10px] font-bold text-teal-600/70 dark:text-teal-400/70 uppercase tracking-widest flex items-center gap-2">
          <div className="h-3 w-3 border-2 border-teal-500/30 border-t-teal-500 rounded-full animate-spin" />
          Loading Secure Gateway
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-4 min-h-[120px]">
      {isPending ? (
        <div className="space-y-3 animate-pulse">
          <div className="h-14 w-full bg-slate-100 dark:bg-slate-800 rounded-none border border-slate-200 dark:border-slate-700/50" />
          <div className="h-14 w-full bg-slate-100 dark:bg-slate-800 rounded-none border border-slate-200 dark:border-slate-700/50 opacity-60" />
          <div className="flex justify-center mt-4">
            <div className="h-3 w-32 bg-slate-100 dark:bg-slate-800 rounded-none opacity-40" />
          </div>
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
            showToast("An error occurred with PayPal Checkout", "error");
          }}
        />
      )}
    </div>
  );
}

export default function UpgradeModal({ isOpen, onClose }: UpgradeModalProps) {
  const { checkSession } = useAuth();
  const router = useRouter();
  const { isUpgradeModalOpen } = useLayout();
  const [isProcessing, setIsProcessing] = useState(false);

  // Determine context
  const context = typeof isUpgradeModalOpen === 'object' ? isUpgradeModalOpen : null;
  const FeatureIcon = context?.icon || Sparkles;

  const handleEsc = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
      setIsProcessing(false); // Reset state on open
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleEsc]);

  const handleSuccess = async () => {
    setIsProcessing(true);
    await checkSession();
    // Simulate a brief delay for a better UX (prevents modal flickering)
    await new Promise(r => setTimeout(r, 1500));
    router.refresh();
    onClose();
    setIsProcessing(false);
  };

  const { layout, sidebarMode } = useLayout();
  const isVertical = layout === 'vertical';
  const isCollapsed = sidebarMode === 'collapsed';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 pointer-events-none">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={!isProcessing ? onClose : undefined}
            className={cn(
              "fixed inset-0 bg-slate-950/70 backdrop-blur-md transition-all duration-300 pointer-events-auto",
              isVertical && (isCollapsed ? "lg:left-[70px]" : "lg:left-60")
            )}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 40 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative w-full max-w-lg bg-white dark:bg-[#1a1d21] rounded-none shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden max-h-[90vh] flex flex-col pointer-events-auto"
          >
            {/* Top decorative bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-teal-500 via-cyan-500 to-teal-500 z-30" />

            {/* Subtler Crown decoration - moved to bottom right */}
            <div className="absolute -bottom-16 -right-16 opacity-[0.03] dark:opacity-[0.02] pointer-events-none group-hover:rotate-12 transition-transform duration-1000">
              <Crown className="h-64 w-64 text-teal-500" />
            </div>

            {/* Header */}
            <div className="p-8 pb-5 border-b border-slate-100 dark:border-slate-800/50 flex items-center justify-between relative z-20">
              <div className="flex items-center gap-5">
                <div className="p-4 bg-linear-to-br from-teal-500 to-cyan-600 rounded-none shadow-xl shadow-teal-500/20 flex-shrink-0 relative overflow-hidden group">
                  <FeatureIcon className="h-7 w-7 text-white relative z-10" />
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-none mb-2">
                    {context ? `Unlock ${context.name}` : "Upgrade to Pro"}
                  </h2>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-pulse" />
                    <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.15em]">
                      {context ? 'Premium Zenith Module' : 'Unlock Full Zenith Power'}
                    </p>
                  </div>
                </div>
              </div>
              <button 
                onClick={onClose}
                disabled={isProcessing}
                className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-full transition-colors text-slate-400 hover:text-slate-600 dark:hover:text-white disabled:opacity-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-7 custom-scrollbar relative z-10">
              {/* Pricing Card */}
              <div className="bg-linear-to-br from-slate-50 to-slate-100/50 dark:from-slate-900 dark:to-slate-950 rounded-none p-6 border border-slate-200/80 dark:border-slate-800 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                  <div className="grid grid-cols-3 gap-1.5">
                    {[1,2,3,4,5,6,7,8,9].map(i => (
                      <div key={i} className="h-1 w-1 bg-teal-500 rounded-full" />
                    ))}
                  </div>
                </div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-black text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-500/10 px-3 py-1 rounded-none border border-teal-500/20">
                    Most Popular
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-none">Monthly</span>
                </div>
                <div className="flex items-end justify-between mt-4">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-tight">Pro Ultra</h3>
                    <p className="text-[11px] text-slate-500 font-medium mt-1">Universal node access & AI</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">$49</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">/mo</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features Grid */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Everything included</p>
                  <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  {PRO_FEATURES.map((f, i) => {
                    const isMatching = context && f.label.toLowerCase().includes(context.name.toLowerCase());
                    return (
                      <motion.div
                        key={f.label}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={cn(
                          "flex items-center gap-3 p-3 rounded-none transition-all duration-300 group relative overflow-hidden",
                          isMatching 
                            ? "bg-teal-500/10 border border-teal-500/30 scale-[1.02] shadow-[0_0_20px_rgba(20,184,166,0.1)]" 
                            : "hover:bg-slate-50 dark:hover:bg-slate-900/50 border border-transparent"
                        )}
                      >
                        {isMatching && (
                          <div className="absolute inset-0 bg-linear-to-r from-teal-500/5 to-transparent pointer-events-none" />
                        )}
                        <div className={cn(
                          "p-2 rounded-none transition-colors shrink-0",
                          isMatching ? "bg-teal-500/20" : "bg-teal-500/10 group-hover:bg-teal-500/20"
                        )}>
                          <f.icon className={cn(
                             "h-4 w-4",
                             isMatching ? "text-teal-500" : "text-teal-600 dark:text-teal-400"
                          )} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={cn(
                            "text-[13px] font-bold",
                            isMatching ? "text-teal-900 dark:text-teal-300" : "text-slate-700 dark:text-slate-200"
                          )}>{f.label}</p>
                          <p className="text-[10px] text-slate-400 font-medium">{f.desc}</p>
                        </div>
                        <div className={cn(
                          "h-5 w-5 rounded-full flex items-center justify-center shrink-0",
                          isMatching ? "bg-teal-500 text-white" : "bg-teal-500/10"
                        )}>
                          <Check className={cn(
                            "h-3 w-3",
                            isMatching ? "text-white" : "text-teal-500"
                          )} />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* PayPal Checkout Area */}
              <div className="space-y-4 pt-2">
                <PayPalScriptProvider options={{
                  "clientId": PAYPAL_CLIENT_ID,
                  vault: true,
                  intent: "subscription",
                  currency: "USD",
                  components: "buttons",
                  "enable-funding": "venmo",
                  "disable-funding": "paylater,credit,card"
                }}>
                  <div className="bg-white dark:bg-slate-950 p-6 rounded-none border border-teal-500/10 shadow-[0_10px_40px_-15px_rgba(20,184,166,0.15)] relative">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-2">
                         <div className="w-1.5 h-1.5 bg-teal-500 rounded-full shadow-[0_0_8px_rgba(20,184,166,0.5)]" />
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Secure Multi-Node Gateway</span>
                      </div>
                      <div className="flex items-center gap-1.5 border border-teal-500/20 px-2 py-0.5 rounded-none bg-teal-500/5">
                        <span className="text-[9px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest animate-pulse">Zenith-7 Active</span>
                      </div>
                    </div>
                    <PayPalCheckoutButton onSuccess={handleSuccess} />
                  </div>
                </PayPalScriptProvider>

                <div className="flex items-center gap-3 px-4 py-4 bg-slate-50 dark:bg-slate-900/50 rounded-none border border-slate-100 dark:border-slate-800">
                  <div className="p-2 bg-teal-500/10 rounded-none">
                    <ShieldCheck className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                  </div>
                  <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest leading-relaxed">
                    End-to-end encrypted protocol • Universal sync across all instances • Cancel anytime
                  </p>
                </div>
              </div>
            </div>

            {/* Processing Overlay */}
            <AnimatePresence>
              {isProcessing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-40 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center"
                >
                  <div className="relative mb-6">
                    <div className="h-20 w-20 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />
                    <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 text-teal-500 animate-pulse" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter mb-2">
                    Verifying Credentials
                  </h3>
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest max-w-[200px] leading-relaxed">
                    Committing subscription to distributed ledger...
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
