"use client";

import React, { Suspense, useEffect, useState } from 'react';
import { 
  Lock,
  ShieldCheck,
  Zap,
  Calendar,
  Settings,
  ArrowRight,
  ShieldAlert,
  RefreshCcw,
  Crown,
  Check,
  BarChart3,
  Users,
  Layout,
  MessageSquare,
  Kanban,
  FolderOpen
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import PayPalButton from '@/components/billing/PayPalButton';
import Button from '@/components/ui/Button';
import { useAuth } from '@/components/AuthProvider';
import { updateUserSubscription } from './actions';

const PAYPAL_CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "test";

// ─── Error Boundary ──────────────────────────────────────────────────────────
class BillingErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
          <div className="h-16 w-16 bg-rose-500/10 rounded-full flex items-center justify-center mb-4">
            <ShieldAlert className="h-8 w-8 text-rose-500" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Billing Portal Error</h2>
          <p className="text-sm text-slate-500 max-w-xs mb-6">
            We encountered a technical issue loading your billing status.
          </p>
          <Button onClick={() => window.location.reload()} variant="outline" color="slate">
            <RefreshCcw className="h-4 w-4 mr-2" />
            Reload Portal
          </Button>
        </div>
      );
    }
    return this.props.children;
  }
}

const PRO_FEATURES = [
  { icon: BarChart3, label: "Advanced Analytics Dashboard", desc: "Real-time metrics & insights" },
  { icon: MessageSquare, label: "Email & Chat Modules", desc: "Enterprise communication suite" },
  { icon: Kanban, label: "Kanban Board", desc: "Full project management" },
  { icon: FolderOpen, label: "File Manager", desc: "Cloud storage & collaboration" },
  { icon: Users, label: "Customer Management", desc: "Full CRM with neural leads" },
  { icon: Layout, label: "AI-Powered Suggestions", desc: "Smart workflow assistance" },
];

const containerVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as any } },
};

// ─── FREE USER: Purchase View ────────────────────────────────────────────────
function PurchaseView({ onSuccess }: { onSuccess: () => Promise<void> }) {
  return (
    <motion.div
      key="purchase"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-lg"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-500/10 border border-teal-500/20 rounded-full mb-4">
          <Crown className="h-3.5 w-3.5 text-teal-500" />
          <span className="text-[11px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest">
            Zenith Premium
          </span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Upgrade Your Plan</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Unlock the full Zenith ecosystem with one plan.
        </p>
      </div>

      {/* Plan Card */}
      <div className="bg-white dark:bg-slate-900 rounded-none shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Plan Header */}
        <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-6 text-white">
          <div className="flex items-end justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-teal-100 mb-1">Pro Ultra Plan</div>
              <div className="text-2xl font-bold">Everything Included</div>
            </div>
            <div className="text-right">
              <span className="text-4xl font-black">$49</span>
              <span className="text-teal-200 text-sm ml-1">/mo</span>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="p-6">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">What you unlock</p>
          <div className="space-y-3 mb-6">
            {PRO_FEATURES.map((f) => (
              <div key={f.label} className="flex items-center gap-3">
                <div className="p-1.5 bg-teal-500/10 rounded-none shrink-0">
                  <f.icon className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">{f.label}</div>
                  <div className="text-xs text-slate-400">{f.desc}</div>
                </div>
                <Check className="h-4 w-4 text-teal-500 ml-auto shrink-0" />
              </div>
            ))}
          </div>

          {/* PayPal */}
          <PayPalScriptProvider options={{
            clientId: PAYPAL_CLIENT_ID,
            vault: true,
            intent: "subscription",
            currency: "USD",
            components: "buttons",
            "enable-funding": "venmo",
            "disable-funding": "paylater,credit,card"
          }}>
            <PayPalButton onSubscribe={onSuccess} />
          </PayPalScriptProvider>

          <div className="flex items-center gap-2 mt-4 px-3 py-2.5 bg-slate-50 dark:bg-slate-950 rounded-none border border-slate-100 dark:border-slate-800">
            <Lock className="h-3.5 w-3.5 text-teal-500 shrink-0" />
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              End-to-end encrypted · Secured by Zenith
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── PRO USER: Current Plan View ─────────────────────────────────────────────
function CurrentPlanView({ user, onReset }: { user: any; onReset: () => Promise<void> }) {
  const router = useRouter();
  const sessionID = user?.id?.slice(-8).toUpperCase() || "ZENITH-01";

  return (
    <motion.div
      key="current-plan"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-2xl"
    >
      {/* Active Plan Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-8 text-white">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2.5 rounded-xl border border-white/30 backdrop-blur-md">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-teal-100">Active Subscription</div>
                <div className="text-xl font-bold">Zenith Premium</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold uppercase tracking-widest text-teal-100 mb-0.5">Session ID</div>
              <div className="text-sm font-mono font-bold">#{sessionID}</div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight mb-1">Pro Ultra Plan</h2>
            <p className="text-teal-100 text-sm">All premium modules are active and available.</p>
          </div>
        </div>

        {/* Plan Stats */}
        <div className="grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-800 border-b border-slate-100 dark:border-slate-800">
          {[
            { icon: Zap, label: "Status", value: "Active", color: "teal" },
            { icon: Calendar, label: "Billing Cycle", value: "Monthly · $49", color: "slate" },
            { icon: Lock, label: "Security", value: "SHA-512 Pro", color: "slate" },
          ].map((s) => (
            <div key={s.label} className="p-5">
              <div className={`p-1.5 w-fit mb-2 rounded-none bg-${s.color === 'teal' ? 'teal' : 'slate'}-500/10`}>
                <s.icon className={`h-4 w-4 text-${s.color === 'teal' ? 'teal' : 'slate'}-500`} />
              </div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{s.label}</p>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Included Features */}
        <div className="p-6">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Included in your plan</p>
          <div className="grid grid-cols-2 gap-2 mb-6">
            {PRO_FEATURES.map((f) => (
              <div key={f.label} className="flex items-center gap-2 py-2 px-3 bg-teal-500/5 rounded-none border border-teal-500/10">
                <f.icon className="h-3.5 w-3.5 text-teal-500 shrink-0" />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{f.label}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
            <Button
              variant="solid"
              color="teal"
              size="lg"
              fullWidth
              onClick={() => router.push('/')}
              icon={ArrowRight}
              className="h-12 font-bold uppercase tracking-widest rounded-none"
            >
              Go to Dashboard
            </Button>
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 flex items-center gap-3">
          <ShieldAlert className="h-4 w-4 text-teal-500 animate-pulse shrink-0" />
          <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest">
            Neural Defense Protocol Active
          </span>
        </div>
      </div>

      {/* Terminate link */}
      <button
        onClick={onReset}
        className="mt-8 w-full text-center text-[10px] font-black text-slate-400 hover:text-red-400 uppercase tracking-[0.4em] transition-all flex items-center justify-center gap-3 opacity-30 hover:opacity-80 duration-500"
      >
        <div className="h-px w-6 bg-current" />
        <RefreshCcw className="h-3 w-3" />
        Terminate Subscription
        <div className="h-px w-6 bg-current" />
      </button>
    </motion.div>
  );
}

// ─── Main Billing Content ─────────────────────────────────────────────────────
function BillingContent() {
  const { user, checkSession, isLoading } = useAuth();
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);

  // Redirect unauthenticated users — must be in useEffect to avoid render-phase setState error
  useEffect(() => {
    if (!isLoading && !user) {
      router.replace('/auth/login');
    }
  }, [isLoading, user, router]);

  const isSubscribed = user?.subscription === 'pro' || user?.subscription === 'enterprise';

  const handleReset = async () => {
    setIsUpdating(true);
    await updateUserSubscription('free');
    await checkSession();
    setIsUpdating(false);
    router.refresh();
  };

  const handleSubscriptionSuccess = async () => {
    setIsUpdating(true);
    await updateUserSubscription('pro');
    await checkSession();
    setIsUpdating(false);
    router.refresh();
  };

  // Show spinner while auth loads, updating, or redirect pending
  if (isLoading || isUpdating || !user) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center">
        <div className="h-12 w-12 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin mb-4" />
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest animate-pulse">
          {isUpdating ? 'Updating subscription...' : 'Loading...'}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-start justify-center p-6 pt-10">
      <AnimatePresence mode="wait">
        {isSubscribed ? (
          <CurrentPlanView key="subscribed" user={user} onReset={handleReset} />
        ) : (
          <PurchaseView key="free" onSuccess={handleSubscriptionSuccess} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function BillingPage() {
  return (
    <BillingErrorBoundary>
      <Suspense fallback={
        <div className="min-h-[80vh] flex flex-col items-center justify-center">
          <div className="h-12 w-12 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin mb-4" />
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest animate-pulse">Loading...</div>
        </div>
      }>
        <BillingContent />
      </Suspense>
    </BillingErrorBoundary>
  );
}
