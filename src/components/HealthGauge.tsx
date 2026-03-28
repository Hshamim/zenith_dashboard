"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Info } from 'lucide-react';

interface HealthGaugeProps {
  score: number;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  variant?: 'radial' | 'linear';
}

export default function HealthGauge({ 
  score, 
  size = 'md', 
  showLabel = true,
  variant = 'radial'
}: HealthGaugeProps) {
  
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const colorMap = {
    healthy: 'text-emerald-500 fill-emerald-500',
    neutral: 'text-teal-500 fill-teal-500',
    atRisk: 'text-amber-500 fill-amber-500',
    critical: 'text-rose-500 fill-rose-500'
  };

  const barColorMap = {
    healthy: 'bg-emerald-500',
    neutral: 'bg-teal-500',
    atRisk: 'bg-amber-500',
    critical: 'bg-rose-500'
  };

  let state: keyof typeof colorMap = 'neutral';
  if (score >= 85) state = 'healthy';
  else if (score < 30) state = 'critical';
  else if (score < 60) state = 'atRisk';

  if (variant === 'linear') {
    return (
      <div className={cn("flex flex-col gap-1.5 w-full max-w-[120px]", size === 'sm' ? 'max-w-[100px]' : '')}>
        <div className="flex items-center justify-between text-[10px] uppercase font-black tracking-widest text-slate-400">
          <span>{state === 'atRisk' ? 'At Risk' : state}</span>
          <span className={cn(state === 'critical' ? 'text-rose-500' : 'text-slate-600 dark:text-slate-300')}>{Math.round(score)}%</span>
        </div>
        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/50 dark:border-white/5 p-px">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            className={cn("h-full rounded-full shadow-[0_0_8px_rgba(0,0,0,0.1)]", barColorMap[state])} 
          />
        </div>
      </div>
    );
  }

  const sizeClasses = {
    xs: 'h-7 w-7',
    sm: 'h-9 w-9',
    md: 'h-12 w-12',
    lg: 'h-16 w-16'
  };

  return (
    <div className="flex items-center gap-3">
      <div className={cn(
        "relative shrink-0 flex items-center justify-center rounded-xl overflow-hidden border border-slate-200/50 dark:border-white/5", 
        sizeClasses[size],
        state === 'healthy' ? 'bg-emerald-500/5' : state === 'critical' ? 'bg-rose-500/5' : 'bg-slate-50 dark:bg-slate-800/30'
      )}>
        <svg className="h-[70%] w-[70%] -rotate-90 relative z-10">
          <circle cx="50%" cy="50%" r={radius} fill="transparent" stroke="currentColor" strokeWidth="4" className="text-slate-200 dark:text-slate-800" />
          <motion.circle
            cx="50%" cy="50%" r={radius} fill="transparent" stroke="currentColor" strokeWidth="4"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            strokeLinecap="round"
            className={cn(colorMap[state])}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <span className={cn("font-black tracking-tighter", size === 'xs' ? 'text-[8px]' : size === 'sm' ? 'text-[9px]' : 'text-[11px]', colorMap[state])}>
            {Math.round(score)}
          </span>
        </div>
      </div>
      
      {showLabel && size !== 'xs' && (
        <div className="flex flex-col justify-center">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 leading-none mb-1">Sentinel Score</p>
          <p className={cn("text-xs font-black uppercase tracking-widest", state === 'critical' ? 'text-rose-500' : 'text-slate-600 dark:text-slate-300')}>
            {state === 'atRisk' ? 'At Risk' : state}
          </p>
        </div>
      )}
    </div>
  );
}
