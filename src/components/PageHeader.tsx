"use client";

import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title?: string;
  subtitle?: string | React.ReactNode;
  breadcrumbs?: string[];
  actions?: React.ReactNode;
  className?: string;
}

export default function PageHeader({
  title = "Dashboard",
  subtitle,
  breadcrumbs = ["Zenith", "Dashboard"],
  actions,
  className
}: PageHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
        <Home className="h-3.5 w-3.5" />
        {breadcrumbs.map((crumb, index) => (
          <React.Fragment key={crumb}>
            <ChevronRight className="h-3 w-3 text-slate-400 dark:text-slate-600" />
            <span
              aria-current={index === breadcrumbs.length - 1 ? "page" : undefined}
              className={index === breadcrumbs.length - 1 ? "text-slate-900 dark:text-slate-100" : "hover:text-slate-700 dark:hover:text-slate-300 transition-colors"}
            >
              {crumb}
            </span>
          </React.Fragment>
        ))}
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <div className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">
              {subtitle}
            </div>
          )}
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
