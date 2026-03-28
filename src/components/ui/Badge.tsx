"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'solid' | 'soft' | 'pill';
  color?: 'teal' | 'emerald' | 'amber' | 'rose' | 'slate';
}

export default function Badge({ 
  children, 
  className, 
  variant = 'soft', 
  color = 'teal', 
  ...props 
}: BadgeProps) {
  
  const colors = {
    teal: variant === 'solid' ? "bg-teal-600 text-white" : "bg-teal-500/10 text-teal-600 dark:text-teal-400",
    emerald: variant === 'solid' ? "bg-emerald-600 text-white" : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    amber: variant === 'solid' ? "bg-amber-600 text-white" : "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    rose: variant === 'solid' ? "bg-rose-600 text-white" : "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    slate: variant === 'solid' ? "bg-slate-800 text-white" : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400",
  };

  return (
    <span 
      className={cn(
        "inline-flex items-center px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
        variant === 'pill' ? "rounded-full px-3 py-1 bg-slate-800 text-white font-extrabold" : "rounded",
        colors[color],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
