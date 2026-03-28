"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AIInsightCardProps {
  title: string;
  description: string;
  trend?: 'up' | 'down' | 'neutral';
  impact?: string;
  className?: string;
}

export default function AIInsightCard({ 
  title, 
  description, 
  trend = 'up', 
  impact, 
  className 
}: AIInsightCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className={cn(
        "bg-white/80 dark:bg-[#1e2227]/90 backdrop-blur-md border border-teal-500/30 rounded-lg p-5 shadow-lg shadow-teal-500/5 max-w-[280px] relative overflow-hidden group hover:border-teal-500/60 transition-all",
        className
      )}
    >
      {/* Pulse Indicator */}
      <div className="absolute top-4 right-4 h-2 w-2">
        <div className="absolute inset-0 rounded-full bg-teal-500 animate-ping opacity-75" />
        <div className="relative h-full w-full rounded-full bg-teal-500" />
      </div>

      <div className="flex items-center gap-2 mb-3">
        <div className="p-1.5 bg-teal-500/10 rounded-lg text-teal-600 dark:text-teal-400">
          <Sparkles className="h-4 w-4" />
        </div>
        <span className="text-[10px] font-black text-teal-600 dark:text-teal-400 uppercase tracking-[0.2em]">Predictive Signal</span>
      </div>

      <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5 leading-snug">
        {title}
      </h3>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
        {description}
      </p>

      <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-1.5">
          {trend === 'up' ? (
            <TrendingUp className="h-3 w-3 text-emerald-500" />
          ) : trend === 'down' ? (
            <TrendingDown className="h-3 w-3 text-rose-500" />
          ) : (
            <ArrowRight className="h-3 w-3 text-slate-400" />
          )}
          <span className={cn(
            "text-[10px] font-bold uppercase tracking-wider",
            trend === 'up' ? "text-emerald-500" : trend === 'down' ? "text-rose-500" : "text-slate-400"
          )}>
            {impact || 'Stable'}
          </span>
        </div>
        <button className="text-[10px] font-black text-teal-600 dark:text-teal-400 uppercase tracking-widest hover:translate-x-1 transition-transform flex items-center gap-1">
          Apply <ArrowRight className="h-3 w-3" />
        </button>
      </div>

      {/* Background Decorative Gradient */}
      <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-teal-500/5 rounded-full blur-2xl group-hover:bg-teal-500/10 transition-all" />
    </motion.div>
  );
}
