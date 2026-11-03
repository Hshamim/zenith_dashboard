"use client";

import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  icon?: LucideIcon;
  /** Hide the text and show only the icon (label is still used as the accessible name). */
  iconOnly?: boolean;
}

interface SegmentedControlProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: SegmentedOption<T>[];
  /** Accessible name for the group. */
  label: string;
  size?: 'sm' | 'md';
  fullWidth?: boolean;
  className?: string;
}

/** Shared toggle group for mutually exclusive views (Day/Week/Month, grid/list, …). */
export default function SegmentedControl<T extends string>({
  value, onChange, options, label, size = 'sm', fullWidth, className,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn("inline-flex items-center gap-1 rounded-md bg-slate-100 dark:bg-slate-800/60 p-1", fullWidth && "flex w-full", className)}
    >
      {options.map(opt => {
        const selected = opt.value === value;
        const Icon = opt.icon;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={opt.iconOnly ? opt.label : undefined}
            title={opt.iconOnly ? opt.label : undefined}
            onClick={() => onChange(opt.value)}
            className={cn(
              "inline-flex items-center justify-center gap-1.5 rounded font-semibold transition-colors cursor-pointer",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/40",
              size === 'sm' ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm",
              opt.iconOnly && (size === 'sm' ? "px-2" : "px-2.5"),
              fullWidth && "flex-1",
              selected
                ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm"
                : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
            )}
          >
            {Icon && <Icon aria-hidden className="h-4 w-4" />}
            {!opt.iconOnly && opt.label}
          </button>
        );
      })}
    </div>
  );
}
