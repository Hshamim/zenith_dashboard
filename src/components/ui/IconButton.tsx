"use client";

import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const sizes = {
  xs: { box: "h-7 w-7", icon: "h-3.5 w-3.5" },
  sm: { box: "h-8 w-8", icon: "h-4 w-4" },
  md: { box: "h-9 w-9", icon: "h-4 w-4" },
  lg: { box: "h-10 w-10", icon: "h-5 w-5" },
};

const variants = {
  ghost: {
    slate: "text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-slate-200 dark:hover:bg-white/5",
    teal: "text-teal-600 dark:text-teal-400 hover:bg-teal-500/10",
    rose: "text-slate-400 hover:text-rose-600 hover:bg-rose-500/10 dark:hover:text-rose-400",
    /** For dark surfaces such as the top bar. */
    white: "text-slate-400 hover:text-white hover:bg-white/10",
  },
  outline: {
    slate: "border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 hover:bg-slate-50 dark:hover:text-slate-200 dark:hover:bg-white/5",
    teal: "border border-teal-600 text-teal-600 hover:bg-teal-500/10",
    rose: "border border-rose-300 dark:border-rose-500/40 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10",
    white: "border border-white/20 text-white hover:bg-white/10",
  },
  solid: {
    slate: "bg-slate-900 dark:bg-slate-700 text-white hover:bg-slate-800",
    teal: "bg-teal-600 text-white hover:bg-teal-700",
    rose: "bg-rose-600 text-white hover:bg-rose-700",
    white: "bg-white text-slate-900 hover:bg-slate-50 border border-slate-200",
  },
};

const activeStyles = {
  slate: "bg-slate-100 text-slate-900 dark:bg-white/10 dark:text-white",
  teal: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
  rose: "bg-rose-500/10 text-rose-600",
  white: "bg-white/10 text-white",
};

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  /** Accessible name; also shown as the tooltip. */
  label: string;
  size?: keyof typeof sizes;
  variant?: keyof typeof variants;
  color?: keyof typeof variants['ghost'];
  /** Pressed/selected state (e.g. a toggled toolbar button). */
  active?: boolean;
  iconClassName?: string;
}

/** Shared icon-only button: consistent size, hit area, hover state and accessible label. */
export default function IconButton({
  icon: Icon, label, size = 'sm', variant = 'ghost', color = 'slate', active, className, iconClassName, type = 'button', ...props
}: IconButtonProps) {
  const s = sizes[size];
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-md transition-colors cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/40",
        "disabled:opacity-40 disabled:cursor-not-allowed",
        s.box,
        variants[variant][color],
        active && activeStyles[color],
        className
      )}
      {...props}
    >
      <Icon aria-hidden className={cn(s.icon, iconClassName)} />
    </button>
  );
}
