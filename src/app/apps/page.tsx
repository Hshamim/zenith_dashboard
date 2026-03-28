"use client";

import React from 'react';
import PageHeader from '@/components/PageHeader';
import { APPS_CONFIG } from '@/lib/constants/navigation';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Settings2, ExternalLink } from 'lucide-react';

export default function AppsPage() {
  return (
    <div className="w-full px-6 lg:px-10 pb-16 min-h-[calc(100vh-70px)] bg-slate-50/50 dark:bg-transparent">
      {/* Header Section */}
      <PageHeader 
        title="Apps Directory"
        subtitle="Discover and manage all integrated applications. Boost your productivity with our suite of powerful tools."
        breadcrumbs={["Zenith", "Apps"]}
      />
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="hidden md:block" />
        <div className="flex items-center gap-3">
            <Button variant="outline" color="slate" icon={Settings2}>Settings</Button>
            <Button variant="solid" color="teal">Request App</Button>
        </div>
      </div>

      {/* Categories / Filter (Simple for now) */}
      <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar pb-2">
        {['All Apps', 'Communication', 'Productivity', 'Development', 'Finance'].map((cat, i) => (
          <button 
            key={cat}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-bold transition-all border whitespace-nowrap",
              i === 0 
                ? "bg-teal-600 text-white border-teal-600" 
                : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-teal-500"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {APPS_CONFIG.map((app, index) => (
          <motion.div
            key={app.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-white dark:bg-[#1e2227] border border-slate-200 dark:border-slate-800 rounded-lg p-6 hover:shadow-2xl hover:shadow-teal-500/10 transition-all duration-300 overflow-hidden"
          >
            {/* Background Decorative Gradient */}
            <div className="absolute -right-20 -top-20 w-40 h-40 bg-teal-500/5 rounded-full blur-3xl group-hover:bg-teal-500/10 transition-all" />
            
            <div className="flex items-start justify-between mb-5 relative z-10">
              <div className={cn(
                "p-3 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 group-hover:bg-teal-600 group-hover:text-white transition-all duration-500",
                app.status === 'coming-soon' && "grayscale opacity-50"
              )}>
                <app.icon className="h-7 w-7" />
              </div>
              
              {app.status === 'beta' && (
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-500 uppercase tracking-widest border border-amber-500/20">
                  Beta
                </span>
              )}
              {app.status === 'coming-soon' && (
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-500/10 text-slate-500 uppercase tracking-widest border border-slate-500/20">
                  Soon
                </span>
              )}
            </div>

            <div className="relative z-10">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                {app.name}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed min-h-[40px]">
                {app.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between relative z-10">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-100 dark:bg-slate-800/50 px-2 py-1 rounded">
                {app.category}
              </span>
              
              <Link 
                href={app.href}
                className={cn(
                  "flex items-center gap-1.5 text-sm font-bold transition-all",
                  app.status === 'coming-soon' 
                    ? "text-slate-400 cursor-not-allowed" 
                    : "text-teal-600 dark:text-teal-400 hover:gap-2.5"
                )}
              >
                <span>{app.status === 'coming-soon' ? 'Locked' : 'Launch'}</span>
                {app.status !== 'coming-soon' && <ArrowRight className="h-4 w-4" />}
              </Link>
            </div>
            
            {/* Progress bar or bottom indicator */}
            <div className="absolute bottom-0 left-0 h-1 bg-teal-600 w-0 group-hover:w-full transition-all duration-500" />
          </motion.div>
        ))}

        {/* Coming Soon / Add New Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center group hover:border-teal-500/50 transition-all cursor-pointer bg-slate-50/50 dark:bg-slate-800/20"
        >
          <div className="h-12 w-12 rounded-full border border-slate-300 dark:border-slate-700 flex items-center justify-center mb-4 group-hover:bg-teal-600 group-hover:border-teal-600 group-hover:text-white transition-all">
            <Star className="h-6 w-6 text-slate-400 group-hover:text-white transition-colors" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1 uppercase tracking-widest">More coming soon</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Suggest a feature or app you'd like to see here.</p>
        </motion.div>
      </div>

      {/* Footer Info */}
      <div className="mt-16 p-8 rounded-2xl bg-[#22262b] text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden shadow-2xl">
        <div className="absolute right-0 top-0 w-64 h-64 bg-teal-600/10 blur-[100px] -mr-32 -mt-32" />
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">Need a custom integration?</h2>
          <p className="opacity-70 text-sm max-w-md">Our enterprise partners get access to exclusive APIs and custom-built workflow applications. Contact us to learn more.</p>
        </div>
        <Button variant="solid" color="white" className="relative z-10 text-slate-900 font-bold px-8">Contact Support</Button>
      </div>
    </div>
  );
}
