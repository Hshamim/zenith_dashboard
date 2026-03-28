"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'ghost' | 'soft';
  color?: 'teal' | 'emerald' | 'rose' | 'slate' | 'white';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  isLoading?: boolean;
  fullWidth?: boolean;
}

export default function Button({ 
  children, 
  className, 
  variant = 'solid', 
  color = 'teal', 
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  isLoading = false,
  fullWidth = false,
  ...props 
}: ButtonProps) {
  
  const isIconOnly = !children && Icon;
  const baseStyles = "inline-flex items-center justify-center gap-2 rounded-none font-bold transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 cursor-pointer";

  const sizes = {
    xs: isIconOnly ? "w-8 h-8 p-0" : "px-2.5 py-1.5 text-[10px] uppercase tracking-wider",
    sm: isIconOnly ? "w-9 h-9 p-0" : "px-4 py-2 text-xs uppercase tracking-widest",
    md: isIconOnly ? "w-10 h-10 p-0" : "px-6 py-2.5 text-sm",
    lg: isIconOnly ? "w-12 h-12 p-0" : "px-8 py-3 text-sm font-bold uppercase tracking-widest",
    xl: isIconOnly ? "w-14 h-14 p-0" : "px-10 py-4 text-base font-bold uppercase tracking-[0.2em] shadow-2xl",
  };

  const variants = {
    solid: {
      teal: "bg-teal-600 hover:bg-teal-700 text-white shadow-sm border border-teal-500/20",
      emerald: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm border border-emerald-500/20",
      rose: "bg-rose-600 hover:bg-rose-700 text-white shadow-sm border border-rose-500/20",
      slate: "bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white shadow-sm border border-slate-700/50",
      white: "bg-white hover:bg-slate-50 text-slate-900 shadow-sm border border-slate-200",
    },
    soft: {
      teal: "bg-teal-500/10 text-teal-600 hover:bg-teal-500/20 dark:bg-teal-400/10 dark:text-teal-400 dark:hover:bg-teal-400/20",
      emerald: "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 dark:bg-emerald-400/10 dark:text-emerald-400 dark:hover:bg-emerald-400/20",
      rose: "bg-rose-500/10 text-rose-600 hover:bg-rose-500/20 dark:bg-rose-400/10 dark:text-rose-400 dark:hover:bg-rose-400/20",
      slate: "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-400 dark:hover:bg-white/10",
      white: "bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm",
    },
    outline: {
      teal: "border-2 border-teal-600 text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-500/10",
      emerald: "border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10",
      rose: "border-2 border-rose-600 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10",
      slate: "border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-teal-600 hover:bg-slate-50 dark:hover:bg-slate-800",
      white: "border border-white/20 text-white hover:bg-white/10",
    },
    ghost: {
      teal: "text-teal-600 hover:bg-teal-50 dark:text-teal-400 dark:hover:bg-teal-400/10",
      emerald: "text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-400/10",
      rose: "text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-400/10",
      slate: "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 dark:hover:bg-white/5",
      white: "text-slate-500 dark:text-white/60 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/5 dark:hover:bg-white/10",
    }
  };

  return (
    <button 
      className={cn(
        baseStyles,
        sizes[size],
        variants[variant][color as keyof typeof variants['solid']],
        fullWidth && "w-full",
        className
      )}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className={cn(size === 'xs' ? 'h-3.5 w-3.5' : 'h-4 w-4')} />}
          {children}
          {Icon && iconPosition === 'right' && <Icon className={cn(size === 'xs' ? 'h-3.5 w-3.5' : 'h-4 w-4')} />}
        </>
      )}
    </button>
  );
}

