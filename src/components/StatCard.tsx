"use client";

import React from 'react';
import { 
  ArrowUpRight, 
  ArrowDownRight,
  LucideIcon 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { premiumVariants } from '@/lib/animations';

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  isPositive: boolean;
  icon: LucideIcon;
}

export default function StatCard({ title, value, trend, isPositive, icon: Icon }: StatCardProps) {
  return (
    <motion.div
      variants={premiumVariants.fadeInUp}
      whileHover={premiumVariants.hoverCard.hover}
      whileTap={premiumVariants.hoverCard.tap}
      className="bg-white dark:bg-[#32363b] p-6 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:shadow-teal-500/10 transition-shadow duration-300 cursor-default group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-teal-500/10 rounded-md">
          <Icon className="h-5 w-5 text-teal-600 dark:text-teal-400" />
        </div>
        <div className={cn(
          "flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full",
          isPositive ? "bg-emerald-500/10 text-emerald-600" : "bg-rose-500/10 text-rose-600"
        )}>
          {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {trend}
        </div>
      </div>
      
      <div>
        <h3 className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-1">{title}</h3>
        <p className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{value}</p>
      </div>
      
      <div className="mt-4 pt-4 border-t border-slate-50 dark:border-slate-700/50 flex items-center gap-2">
        <span className={cn(
          "text-xs font-bold",
          isPositive ? "text-emerald-500" : "text-rose-500"
        )}>
          {isPositive ? "+" : ""}{trend}
        </span>
        <span className="text-[11px] text-slate-400 font-medium tracking-tight">From last month</span>
      </div>
    </motion.div>
  );
}
