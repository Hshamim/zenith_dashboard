"use client";

import React, { useEffect, Suspense } from 'react';
import { useLayout } from './LayoutProvider';
import { useAuth } from './AuthProvider';
import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import Header from './Header';
import TopLoader from './TopLoader';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';

// PayPal SDK + modal code is only needed once someone clicks "Upgrade".
const UpgradeModal = dynamic(() => import('./billing/UpgradeModal'), { ssr: false });

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const { layout } = useLayout();
  const { isAuthenticated, isLoading, isSwitching } = useAuth();
  const { isUpgradeModalOpen, setUpgradeModalOpen } = useLayout();
  const pathname = usePathname();

  const isAuthPage = pathname?.startsWith('/auth');

  const isVertical = layout === 'vertical';
  const isHorizontal = layout === 'horizontal';
  const { sidebarMode } = useLayout();
  const isCollapsed = sidebarMode === 'collapsed';

  // Don't wrap auth pages in the dashboard structure
  if (isAuthPage) {
    return (
      <>
      <React.Suspense fallback={null}>
        <TopLoader />
      </React.Suspense>
        {children}
      </>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center">
        <div className="h-10 w-10 border-4 border-teal-500/30 border-t-teal-500 rounded-full animate-spin mb-4" />
        <p className="text-slate-500 dark:text-slate-400 font-medium animate-pulse">Loading workspace...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen transition-all duration-300 bg-slate-50 dark:bg-slate-950">
        <Suspense fallback={null}>
          <TopLoader />
        </Suspense>
      <div className="flex flex-col min-h-screen transition-all duration-300">
        <div className="flex flex-1 relative">
          {/* Sidebar — In flow so it occupies space; z-[110] keeps it above modal backdrop */}
          {!isHorizontal && <Sidebar />}

          {/* Main Content Area — ml offset accounts for fixed-positioned sidebar */}
          <div className={cn(
            "flex-1 flex flex-col min-h-screen transition-all duration-300 min-w-0",
            !isHorizontal && (isCollapsed ? "lg:ml-[70px]" : "lg:ml-60")
          )}>
            <Header />
            <main className="flex-1 px-6 py-6 lg:px-10 lg:py-10 min-w-0">
              <div key={pathname} className="min-h-full">
                {children}
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* Workspace Switcher Overlay */}
      <AnimatePresence>
        {isSwitching && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="flex flex-col items-center"
            >
              <div className="relative mb-6">
                <div className="h-16 w-16 border-4 border-teal-500/20 border-t-teal-500 rounded-full animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-2 w-2 bg-teal-500 rounded-full animate-pulse" />
                </div>
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Switching Context</h2>
              <p className="text-slate-400 text-sm font-medium animate-pulse">Synchronizing workspace data...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {isUpgradeModalOpen && (
        <UpgradeModal 
          isOpen 
          onClose={() => setUpgradeModalOpen(false)} 
        />
      )}
    </div>
  );
}
