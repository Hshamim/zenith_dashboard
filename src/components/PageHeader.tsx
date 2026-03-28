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
    <div className={cn("flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8", className)}>
      <div className="space-y-1.5">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          {title}
        </h1>
        {subtitle && (
          <div className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-2xl">
            {subtitle}
          </div>
        )}
      </div>
      
      {actions && (
        <div className="flex items-center gap-3">
          {actions}
        </div>
      )}

      <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 uppercase tracking-wide pt-1">
        <Home className="h-3.5 w-3.5" />
        {breadcrumbs.map((crumb, index) => (
          <React.Fragment key={crumb}>
            <ChevronRight className="h-3 w-3 text-slate-400" />
            <span className={index === breadcrumbs.length - 1 ? "text-slate-900 dark:text-slate-100" : "hover:text-slate-700 dark:hover:text-slate-300 cursor-pointer transition-colors"}>
              {crumb}
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
