"use client";

import React from 'react';
import PageHeader from '@/components/PageHeader';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Alert from '@/components/ui/Alert';
import { Plus, Settings, Trash2 } from 'lucide-react';

export default function UIElementsPage() {
  return (
    <div className="w-full space-y-8 pb-12">
      <PageHeader 
        title="UI Elements" 
        breadcrumbs={["Scoxe", "Components", "UI Elements"]} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Buttons Section */}
        <div className="space-y-6 bg-white dark:bg-[#32363b] p-6 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-4">Reusable Button</h4>
          
          <div className="space-y-4">
            <p className="text-[11px] font-bold text-slate-500 uppercase">Solid Variants</p>
            <div className="flex flex-wrap gap-3">
              <Button>Primary Teal</Button>
              <Button color="emerald">Success Emerald</Button>
              <Button color="rose">Danger Rose</Button>
            </div>

            <p className="text-[11px] font-bold text-slate-500 uppercase mt-6">Outline Variants</p>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline">Primary Outline</Button>
              <Button variant="outline" color="rose">Danger Outline</Button>
              <Button variant="outline" color="slate">Slate Ghost-ish</Button>
            </div>

            <p className="text-[11px] font-bold text-slate-500 uppercase mt-6">With Icons</p>
            <div className="flex flex-wrap gap-3">
              <Button icon={Plus}>Add New</Button>
              <Button variant="outline" color="slate" icon={Settings} />
              <Button color="rose" icon={Trash2} />
            </div>
          </div>
        </div>

        {/* Badges Section */}
        <div className="space-y-6 bg-white dark:bg-[#32363b] p-6 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-4">Reusable Badges</h4>
          
          <div className="space-y-6">
            <div>
              <p className="text-[11px] font-bold text-slate-500 uppercase mb-3">Soft & Solid</p>
              <div className="flex flex-wrap gap-2">
                <Badge>Active</Badge>
                <Badge color="emerald">Completed</Badge>
                <Badge color="amber">Pending</Badge>
                <Badge color="rose">Banned</Badge>
                <Badge variant="solid" color="slate">System</Badge>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold text-slate-500 uppercase mb-3">Pill Style</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="pill">New Update</Badge>
                <Badge variant="pill" className="bg-emerald-600">Premium</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts Section */}
        <div className="lg:col-span-2 space-y-6 bg-white dark:bg-[#32363b] p-6 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-4">Reusable Alerts</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Alert variant="success" title="Success Alert">
              The reusable component library has been successfully initialized.
            </Alert>
            <Alert variant="info" title="Info Alert">
              You can now import these components from @/components/ui/
            </Alert>
            <Alert variant="error" title="Error Alert">
              This is demonstrated as a reusable component usage.
            </Alert>
            <Alert variant="warning" title="Warning Alert">
              Ensure you pass the required props for optimal display.
            </Alert>
          </div>
        </div>

        {/* Usage Guide */}
        <div className="lg:col-span-2 space-y-4 bg-slate-900 text-white p-8 rounded-lg shadow-xl overflow-hidden">
          <h4 className="text-lg font-bold text-teal-400 mb-2">How to use these components</h4>
          <p className="text-sm text-slate-400 mb-6">Import these UI components into any page to maintain the Zenith professional aesthetic.</p>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Example: Button</p>
              <pre className="bg-slate-800 p-4 rounded text-xs overflow-x-auto border border-slate-700">
                <code>{`import Button from '@/components/ui/Button';\nimport { Plus } from 'lucide-react';\n\n<Button variant="solid" color="teal" icon={Plus}>\n  Add New Item\n</Button>`}</code>
              </pre>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Example: Badge</p>
              <pre className="bg-slate-800 p-4 rounded text-xs overflow-x-auto border border-slate-700">
                <code>{`import Badge from '@/components/ui/Badge';\n\n<Badge color="emerald">Active</Badge>`}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
