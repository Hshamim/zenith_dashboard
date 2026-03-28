"use client";

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Download, Home, ShoppingBag, Zap, ShieldCheck } from 'lucide-react';
import Button from '@/components/ui/Button';

function SuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderID = searchParams.get('orderID');
  const [countdown, setCountdown] = useState(6);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);

    const redirect = setTimeout(() => {
      router.push('/billing?subscribed=true');
    }, 6000);

    return () => {
      clearInterval(timer);
      clearTimeout(redirect);
    };
  }, [router]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full text-center"
      >
        <div className="mb-8 flex justify-center">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 12, stiffness: 200 }}
            className="h-24 w-24 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20"
          >
            <CheckCircle2 className="h-12 w-12 text-white" />
          </motion.div>
        </div>

        <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Payment Successful!</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8">
          Thank you for your purchase. Your account has been upgraded and is now active.
        </p>

        <div className="bg-white dark:bg-[#1a1d21] rounded-lg shadow-xl border border-slate-200 dark:border-white/5 p-8 mb-8 text-left space-y-4 relative overflow-hidden">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-white/5">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Order ID</span>
            <span className="text-xs font-mono font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-white/5 px-2 py-1 rounded">
              {orderID || 'PAYPAL-SIM-12345'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Plan Activated</span>
            <div className="flex items-center gap-2">
              <Zap className="h-3 w-3 text-emerald-500" />
              <span className="text-xs font-bold text-slate-900 dark:text-white">Zenith Pro Ultra</span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Security Status</span>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-3 w-3 text-blue-500" />
              <span className="text-xs font-bold text-slate-900 dark:text-white">Verified Secure</span>
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-8">
            <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">
                <span>Finalizing your portal</span>
                <span>{Math.round(((6 - countdown) / 6) * 100)}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: `${((6 - countdown) / 6) * 100}%` }}
                    transition={{ ease: "linear", duration: 1 }}
                    className="h-full bg-emerald-500"
                />
            </div>
            <p className="text-[10px] font-black text-teal-500 uppercase tracking-[0.2em] animate-pulse">
                Redirecting to your elite dashboard in {countdown}s...
            </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button 
            fullWidth 
            onClick={() => router.push('/billing?subscribed=true')}
            icon={ShoppingBag}
          >
            Go to Billing
          </Button>
          <Button 
            variant="outline"
            fullWidth 
            onClick={() => router.push('/')}
            icon={Home}
          >
            Dashboard
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Processing Payment...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
