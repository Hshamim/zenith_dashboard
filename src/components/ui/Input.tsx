"use client";

import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const fieldBase =
  "w-full rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 " +
  "text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 " +
  "transition-colors focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 " +
  "disabled:opacity-50 disabled:cursor-not-allowed";

const sizes = {
  sm: { field: "h-9 px-3", withIcon: "pl-9", icon: "left-3 h-4 w-4" },
  md: { field: "h-10 px-3.5", withIcon: "pl-10", icon: "left-3.5 h-4 w-4" },
  lg: { field: "h-12 px-4 text-base", withIcon: "pl-11", icon: "left-4 h-5 w-5" },
};

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Optional leading icon, rendered above the field so it is never hidden by the input background. */
  icon?: LucideIcon;
  size?: keyof typeof sizes;
  /** Classes for the wrapper (use for width/margins when an icon is present). */
  wrapperClassName?: string;
  invalid?: boolean;
}

/** Shared single-line text field. */
const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { icon: Icon, size = 'md', className, wrapperClassName, invalid, ...props },
  ref
) {
  const s = sizes[size];
  const field = (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(fieldBase, s.field, Icon && s.withIcon, invalid && "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20", className)}
      {...props}
    />
  );
  if (!Icon) return wrapperClassName ? <div className={wrapperClassName}>{field}</div> : field;
  return (
    <div className={cn("relative", wrapperClassName)}>
      <Icon aria-hidden className={cn("absolute top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none z-10", s.icon)} />
      {field}
    </div>
  );
});

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

/** Shared multi-line text field. */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, invalid, rows = 4, ...props },
  ref
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={invalid || undefined}
      className={cn(fieldBase, "px-3.5 py-2.5 resize-y leading-relaxed", invalid && "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20", className)}
      {...props}
    />
  );
});

export default Input;
