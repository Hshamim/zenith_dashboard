"use client";

import React from 'react';
import PageHeader from '@/components/PageHeader';
import { 
  Table as TableRoot, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableCell 
} from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import { MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

const dummyData = [
  { id: "#0012", project: "Dashboard Redesign", leader: "Madhly", status: "Active", progress: 85, date: "2024-03-12" },
  { id: "#0013", project: "Email System", leader: "Alice", status: "Pending", progress: 45, date: "2024-03-15" },
  { id: "#0014", project: "API Integration", leader: "Bob", status: "Active", progress: 100, date: "2024-03-10" },
  { id: "#0015", project: "Mobile App App", leader: "Charlie", status: "Banned", progress: 20, date: "2024-03-18" },
  { id: "#0016", project: "User Auth UI", leader: "Diana", status: "Active", progress: 70, date: "2024-03-05" },
];

export default function TablesPage() {
  return (
    <div className="w-full space-y-8 pb-12">
      <PageHeader 
        title="Professional Tables" 
        breadcrumbs={["Zenith", "Components", "Tables"]} 
      />

      {/* Striped Table Showcase */}
      <div className="bg-white dark:bg-[#32363b] rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest">Striped Variation</h4>
        </div>
        <TableRoot>
          <TableHeader>
            <TableRow>
              <TableHead>Project ID</TableHead>
              <TableHead>Project Name</TableHead>
              <TableHead>Progress</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {dummyData.map((row, i) => (
              <TableRow key={i} striped>
                <TableCell className="text-teal-600">{row.id}</TableCell>
                <TableCell>{row.project}</TableCell>
                <TableCell>
                  <div className="w-full max-w-[100px] h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-600 rounded-full" style={{ width: `${row.progress}%` }} />
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors text-slate-400">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </TableRoot>
      </div>

      {/* Bordered Table Showcase */}
      <div className="bg-white dark:bg-[#32363b] rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest">Bordered Variation</h4>
        </div>
        <div className="p-6">
          <TableRoot className="border border-slate-200 dark:border-slate-700 rounded-lg">
            <TableHeader>
              <TableRow>
                <TableHead className="border-b border-r border-slate-200 dark:border-slate-700">Leader</TableHead>
                <TableHead className="border-b border-r border-slate-200 dark:border-slate-700">Status</TableHead>
                <TableHead className="border-b border-slate-200 dark:border-slate-700">Join Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dummyData.map((row, i) => (
                <TableRow key={i}>
                  <TableCell className="border-b border-r border-slate-100 dark:border-slate-800">{row.leader}</TableCell>
                  <TableCell className="border-b border-r border-slate-100 dark:border-slate-800">
                    <Badge color={row.status === 'Active' ? 'emerald' : row.status === 'Pending' ? 'amber' : 'rose'}>
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="border-b border-slate-100 dark:border-slate-800 font-normal">{row.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </TableRoot>
        </div>
      </div>

      {/* Usage Guide */}
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-lg shadow-xl outline-none">
        <h4 className="text-lg font-bold text-teal-400 mb-4">How to use Reusable Tables</h4>
        <div className="space-y-4">
          <p className="text-sm text-slate-400">Import the modular table components to build structured, accessible tables quickly.</p>
          <pre className="bg-slate-800/50 p-6 rounded border border-slate-700 text-xs text-slate-300 leading-relaxed overflow-x-auto">
            <code>{`import { \n  Table, TableHeader, TableBody, \n  TableRow, TableHead, TableCell \n} from '@/components/ui/Table';\n\n<Table>\n  <TableHeader>\n    <TableRow>\n      <TableHead>Header Item</TableHead>\n    </TableRow>\n  </TableHeader>\n  <TableBody>\n    <TableRow striped>\n      <TableCell>Cell Content</TableCell>\n    </TableRow>\n  </TableBody>\n</Table>`}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
