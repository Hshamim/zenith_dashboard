"use client";

import React from 'react';
import { cn } from '@/lib/utils';

export const Table = ({ children, className, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
  <div className="w-full overflow-auto rounded-lg">
    <table className={cn("w-full text-left border-collapse", className)} {...props}>
      {children}
    </table>
  </div>
);

export const TableHeader = ({ children, className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
  <thead className={cn("bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800", className)} {...props}>
    {children}
  </thead>
);

export const TableBody = ({ children, className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
  <tbody className={cn("", className)} {...props}>
    {children}
  </tbody>
);

export const TableRow = ({ children, className, striped, ...props }: React.HTMLAttributes<HTMLTableRowElement> & { striped?: boolean }) => (
  <tr 
    className={cn(
      "border-b border-slate-100 dark:border-slate-800 last:border-0 transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-800/30",
      striped && "odd:bg-white dark:odd:bg-transparent even:bg-slate-50/30 dark:even:bg-slate-800/20",
      className
    )} 
    {...props}
  >
    {children}
  </tr>
);

export const TableHead = ({ children, className, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) => (
  <th className={cn("px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest", className)} {...props}>
    {children}
  </th>
);

export const TableCell = ({ children, className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) => (
  <td className={cn("px-6 py-4 text-xs font-bold text-slate-700 dark:text-slate-300", className)} {...props}>
    {children}
  </td>
);
