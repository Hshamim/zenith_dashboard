"use client";

import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { 
  Download, 
  Search, 
  Filter, 
  ShieldCheck, 
  UserPlus, 
  FileEdit, 
  Trash2,
  LogIn
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';

// Dummy Audit Log Data
const auditLogs = [
  { id: 'al_01', user: 'Shamim', email: 'shamim@zenith.com', action: 'User Login', resource: 'Authentication', date: 'Mar 17, 2026, 09:12 AM', ip: '192.168.1.42', icon: LogIn, color: 'emerald' },
  { id: 'al_02', user: 'Alex Rivera', email: 'alex@example.com', action: 'Exported Revenue Report', resource: 'Analytics Dashboard', date: 'Mar 16, 2026, 14:30 PM', ip: '192.168.1.105', icon: Download, color: 'indigo' },
  { id: 'al_03', user: 'System', email: 'system@zenith.local', action: 'Automated Backup', resource: 'Database', date: 'Mar 16, 2026, 03:00 AM', ip: '10.0.0.1', icon: ShieldCheck, color: 'slate' },
  { id: 'al_04', user: 'Shamim', email: 'shamim@zenith.com', action: 'Changed Billing Plan', resource: 'Settings - Billing', date: 'Mar 15, 2026, 11:45 AM', ip: '192.168.1.42', icon: FileEdit, color: 'amber' },
  { id: 'al_05', user: 'Sarah Johnson', email: 'sarah.j@example.com', action: 'Deleted API Key', resource: 'Settings - Developer', date: 'Mar 14, 2026, 16:20 PM', ip: '203.0.113.55', icon: Trash2, color: 'rose' },
  { id: 'al_06', user: 'Shamim', email: 'shamim@zenith.com', action: 'Invited New User', resource: 'Team Management', date: 'Mar 14, 2026, 10:15 AM', ip: '192.168.1.42', icon: UserPlus, color: 'teal' },
];

export default function AuditLogsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLogs = auditLogs.filter(log => 
    log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
    log.resource.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full space-y-8">
      <PageHeader 
        title="Audit Logs" 
        breadcrumbs={["Scoxe", "Settings", "Audit Logs"]} 
      />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-slate-500 dark:text-slate-400">
            Track system events, user actions, and security changes across your workspace.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="solid"
            color="teal"
            size="md"
            icon={Download}
            onClick={() => {
              const headers = "Event,User,Email,Resource,IP Address,Date\n";
              const rows = filteredLogs.map(log => 
                `"${log.action}","${log.user}","${log.email}","${log.resource}","${log.ip}","${log.date}"`
              ).join("\n");
              const blob = new Blob([headers + rows], { type: 'text/csv' });
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `audit-logs-${new Date().toISOString().slice(0,10)}.csv`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              window.URL.revokeObjectURL(url);
            }}
          >
            Export Logs (CSV)
          </Button>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"
      >
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search actions, users, or resources..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-sm rounded-lg py-2.5 pl-10 pr-4 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-shadow"
            />
          </div>
          <Button 
            variant="ghost"
            color="teal"
            icon={Filter}
            className="w-full sm:w-auto"
          >
            Advanced Filters
          </Button>
        </div>

        <Table>
          <TableHeader>
            <TableRow className="bg-white dark:bg-slate-950">
              <TableHead>Event / Action</TableHead>
              <TableHead>User</TableHead>
              <TableHead className="hidden md:table-cell">Resource</TableHead>
              <TableHead className="hidden lg:table-cell">IP Address</TableHead>
              <TableHead>Date & Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLogs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="py-12 text-center">
                  <div className="inline-flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-900 rounded-full mb-4">
                    <Search className="h-6 w-6 text-slate-400" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">No logs found</h3>
                  <p className="text-xs text-slate-500">We couldn't find any audit logs matching '{searchQuery}'</p>
                </TableCell>
              </TableRow>
            ) : (
              filteredLogs.map((log) => {
                const colorClasses: Record<string, string> = {
                  emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20',
                  indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 border-indigo-100 dark:border-indigo-500/20',
                  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400 border-amber-100 dark:border-amber-500/20',
                  rose: 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400 border-rose-100 dark:border-rose-500/20',
                  teal: 'bg-teal-50 text-teal-600 dark:bg-teal-500/10 dark:text-teal-400 border-teal-100 dark:border-teal-500/20',
                  slate: 'bg-slate-50 text-slate-600 dark:bg-slate-500/10 dark:text-slate-400 border-slate-200 dark:border-slate-700',
                };

                return (
                  <TableRow key={log.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className={cn("h-8 w-8 rounded-lg flex items-center justify-center border", colorClasses[log.color])}>
                          <log.icon className="h-4 w-4" />
                        </div>
                        <div>
                          <span className="text-sm font-bold text-slate-900 dark:text-white block leading-tight">{log.action}</span>
                          <span className="text-[11px] text-slate-500 font-mono mt-0.5 block">{log.id}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 block">{log.user}</span>
                      <span className="text-[11px] text-slate-500">{log.email}</span>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <span className="inline-flex items-center px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                        {log.resource}
                      </span>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell font-mono text-slate-500">
                      {log.ip}
                    </TableCell>
                    <TableCell className="text-slate-500">
                      {log.date}
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
        
        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/30">
          <p className="text-xs text-slate-500">
            Showing <span className="font-bold text-slate-900 dark:text-white">{filteredLogs.length}</span> results
          </p>
          <div className="flex gap-1">
            <Button variant="outline" color="slate" size="xs" disabled>Previous</Button>
            <Button variant="outline" color="slate" size="xs">Next</Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
