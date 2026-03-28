"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, LucideIcon } from 'lucide-react';

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'success' | 'info' | 'error' | 'warning';
  title: string;
}

const icons: Record<string, LucideIcon> = {
  success: CheckCircle2,
  info: Info,
  error: AlertCircle,
  warning: AlertTriangle,
};

export default function Alert({ 
  children, 
  className, 
  variant = 'info', 
  title,
  ...props 
}: AlertProps) {
  
  const variants = {
    success: "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20 text-emerald-800 dark:text-emerald-400 icon:text-emerald-500",
    info: "bg-teal-50 dark:bg-teal-500/10 border-teal-200 dark:border-teal-500/20 text-teal-800 dark:text-teal-400 icon:text-teal-600",
    error: "bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/20 text-rose-800 dark:text-rose-400 icon:text-rose-500",
    warning: "bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20 text-amber-800 dark:text-amber-400 icon:text-amber-500",
  };

  const Icon = icons[variant];

  return (
    <div 
      className={cn(
        "p-4 border rounded-md flex items-start gap-3 transition-all animate-in fade-in slide-in-from-top-1",
        variants[variant],
        className
      )}
      {...props}
    >
      <Icon className="h-5 w-5 mt-0.5 shrink-0" />
      <div>
        <p className="text-sm font-bold">{title}</p>
        <p className="text-xs opacity-80">{children}</p>
      </div>
    </div>
  );
}
