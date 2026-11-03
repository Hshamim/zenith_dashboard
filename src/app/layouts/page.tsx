"use client";

import React from 'react';
import PageHeader from '@/components/PageHeader';
import { 
  Columns, 
  Rows, 
  Maximize, 
  CheckCircle2,
  Lock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLayout } from '@/components/LayoutProvider';
import Button from '@/components/ui/Button';

export default function LayoutsPage() {
  const { layout: currentLayout, setLayout } = useLayout();

  const layouts = [
    {
      id: "vertical",
      name: "Vertical Layout",
      description: "Classic sidebar navigation with a top header. Ideal for complex admin interfaces.",
      icon: Columns,
      preview: (
          <div className="w-full aspect-video bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 p-1 flex">
              <div className="w-1/4 h-full bg-slate-200 dark:bg-slate-700 rounded-sm" />
              <div className="flex-1 flex flex-col gap-1 pl-1">
                  <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-sm" />
                  <div className="flex-1 bg-white dark:bg-slate-900 rounded-sm" />
              </div>
          </div>
      )
    },
    {
      id: "horizontal",
      name: "Horizontal Layout",
      description: "Multi-level top navigation menus. Best for content-discovery platforms.",
      icon: Rows,
      preview: (
          <div className="w-full aspect-video bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 p-1 flex flex-col gap-1">
              <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded-sm" />
              <div className="flex-1 bg-white dark:bg-slate-900 rounded-sm" />
          </div>
      )
    }
  ];

  return (
    <div className="w-full space-y-6 pb-12">
      <PageHeader 
        title="Layout Options" 
        subtitle="Choose how navigation is arranged across the dashboard."
        breadcrumbs={["Zenith", "Components", "Layouts"]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {layouts.map((layout, i) => {
            const isActive = currentLayout === layout.id;
            return (
                <div key={i} className={cn(
                    "group bg-white dark:bg-[#32363b] rounded-lg border shadow-sm overflow-hidden flex flex-col transition-all hover:shadow-lg",
                    isActive ? "border-teal-500 ring-1 ring-teal-500/20" : "border-slate-200 dark:border-slate-800 border-teal-500/0 hover:border-teal-500/50"
                )}>
                    <div className="p-4 bg-slate-50 dark:bg-slate-800/30 border-b border-slate-100 dark:border-slate-800">
                        {layout.preview}
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                                <layout.icon className={cn("h-4 w-4", isActive ? "text-teal-400" : "text-teal-600")} />
                                <h3 className="font-bold text-slate-900 dark:text-white text-sm">{layout.name}</h3>
                            </div>
                            {isActive && (
                                <span className="text-[11px] font-semibold text-teal-600 dark:text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded uppercase tracking-wider">Active</span>
                            )}
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 flex-1 leading-relaxed">
                            {layout.description}
                        </p>
                        
                        <Button 
                            onClick={() => !isActive && setLayout(layout.id as any)}
                            fullWidth
                            variant={isActive ? "solid" : "outline"}
                            color={isActive ? "teal" : "slate"}
                            size="sm"
                            icon={isActive ? CheckCircle2 : undefined}
                            className={cn(
                                isActive && "cursor-default active:scale-100"
                            )}
                        >
                            {isActive ? "Currently active" : "Activate layout"}
                        </Button>
                    </div>
                </div>
            );
        })}
      </div>

      <div className="mt-8 bg-slate-900 border border-slate-800 p-8 rounded-lg text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="relative z-10 max-w-2xl mx-auto">
            <div className="h-12 w-12 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700">
                <Lock className="h-5 w-5 text-teal-500" />
            </div>
            <h4 className="text-xl font-bold text-white mb-2">Dynamic Configuration</h4>
            <p className="text-slate-400 text-sm mb-6">
                Our layout system is fully modular. In the Pro version, you can toggle these layouts in real-time without reloading the page, using our advanced State-driven architecture.
            </p>
            <div className="inline-flex gap-4 w-full sm:w-auto">
                <Button variant="soft" color="white" size="sm">Documentation</Button>
                <Button color="teal" size="sm" className="shadow-xl shadow-teal-500/20">Upgrade Now</Button>
            </div>
        </div>
      </div>
    </div>
  );
}
