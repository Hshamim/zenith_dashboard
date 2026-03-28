"use client";

import React from 'react';
import { transactions } from '@/lib/constants/transactions';
import { cn } from '@/lib/utils';
import { MoreVertical, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import Select from '@/components/ui/Select';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';

export default function TransactionTable() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('All');
  
  const filteredTransactions = React.useMemo(() => {
    return transactions.filter(tx => {
      const matchesSearch = tx.customer.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            tx.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || tx.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-[#32363b] rounded border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden"
    >
      <div className="p-5 border-b border-slate-200 dark:border-slate-700">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Transactions</h3>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline"
              color="slate"
              size="sm"
              icon={Download}
              onClick={() => console.log("Downloading output...")}
              className="h-9 py-0"
            >
              Download
            </Button>
            <Button 
              variant="solid"
              color="teal"
              size="sm"
              onClick={() => console.log("Viewing all transactions...")}
              className="h-9 py-0"
            >
              View All
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <input 
              type="text" 
              placeholder="Search customers..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-sm rounded-md py-2 px-3 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
            />
          </div>
          <Select 
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: "All", label: "All Statuses" },
              { value: "Completed", label: "Completed" },
              { value: "Pending", label: "Pending" },
              { value: "Processing", label: "Processing" },
            ]}
            className="min-w-[160px]"
          />
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50/50 dark:bg-slate-700/30">
            <TableHead>Customer</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="w-10"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredTransactions.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="py-12 text-center text-slate-500">
                No transactions found matching your filters.
              </TableCell>
            </TableRow>
          ) : (
            filteredTransactions.map((tx) => (
              <TableRow key={tx.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-[10px] font-bold text-teal-600">
                      {tx.customer.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">{tx.customer}</p>
                      <p className="text-[12px] text-slate-400 mt-0.5">{tx.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-sm font-semibold text-slate-900 dark:text-white">
                  ${tx.amount.toLocaleString()}
                </TableCell>
                <TableCell>
                  <span className={cn(
                    "px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-widest",
                    tx.status === 'Completed' ? "bg-emerald-500/10 text-emerald-600" :
                    tx.status === 'Pending' ? "bg-amber-500/10 text-amber-600" :
                    "bg-slate-500/10 text-slate-500"
                  )}>
                    {tx.status}
                  </span>
                </TableCell>
                <TableCell className="text-slate-500 dark:text-slate-400">
                  {tx.date}
                </TableCell>
                <TableCell className="text-right">
                  <button 
                    onClick={() => console.log(`Options for transaction ${tx.id}`)}
                    className="p-1.5 text-slate-400 hover:text-teal-600 transition-colors"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </motion.div>
  );
}
