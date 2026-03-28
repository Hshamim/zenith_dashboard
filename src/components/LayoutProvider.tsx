"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

type LayoutType = 'vertical' | 'horizontal';
type SidebarMode = 'expanded' | 'collapsed';

interface LayoutContextType {
  layout: LayoutType;
  setLayout: (layout: LayoutType) => void;
  sidebarMode: SidebarMode;
  setSidebarMode: (mode: SidebarMode) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  isUpgradeModalOpen: boolean | { name: string; icon: any; description?: string };
  setUpgradeModalOpen: (open: boolean | { name: string; icon: any; description?: string }) => void;
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const [layout, setLayoutState] = useState<LayoutType>('vertical');
  const [sidebarMode, setSidebarModeState] = useState<SidebarMode>('expanded');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isUpgradeModalOpen, setUpgradeModalOpen] = useState<boolean | { name: string; icon: any; description?: string }>(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  // Automatically close upgrade modal when navigating
  useEffect(() => {
    if (isUpgradeModalOpen) {
      setUpgradeModalOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    // Force sidebar closed on mobile/tablet during initial mount
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }

    const savedLayout = localStorage.getItem('zenith-layout') as any;
    const savedSidebarMode = localStorage.getItem('zenith-sidebar-mode') as any;

    if (savedLayout === 'horizontal' || savedLayout === 'vertical') {
      setLayoutState(savedLayout);
    }
    
    if (savedSidebarMode === 'expanded' || savedSidebarMode === 'collapsed') {
      setSidebarModeState(savedSidebarMode);
    }

    setMounted(true);
  }, []);

  const setLayout = (newLayout: LayoutType) => {
    setLayoutState(newLayout);
    localStorage.setItem('scoxe-layout', newLayout);
  };

  const setSidebarMode = (mode: SidebarMode) => {
    setSidebarModeState(mode);
    localStorage.setItem('scoxe-sidebar-mode', mode);
  };

  return (
    <LayoutContext.Provider value={{ 
      layout, 
      setLayout, 
      sidebarMode, 
      setSidebarMode, 
      isSidebarOpen, 
      setIsSidebarOpen,
      isUpgradeModalOpen,
      setUpgradeModalOpen
    }}>
      {children}
    </LayoutContext.Provider>
  );
}

export function useLayout() {
  const context = useContext(LayoutContext);
  if (context === undefined) {
    throw new Error('useLayout must be used within a LayoutProvider');
  }
  return context;
}
