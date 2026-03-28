"use client";

import React, { useEffect, useState } from 'react';
import Button from './ui/Button';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Settings, 
  CreditCard, 
  HelpCircle,
  Menu,
  X,
  Layers,
  Box,
  FileText,
  User,
  Lock,
  Layout,
  Table as TableIcon,
  Zap,
  ShieldCheck,
  Crown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { appsNav } from '@/lib/constants/navigation';
import { useLayout } from './LayoutProvider';
import { useAuth } from './AuthProvider';
import Logo from './Logo';

// Sidebar Mode and Key Configurations
const STORAGE_KEY = 'zenith_premium_status';

export const mainNav = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Customers', href: '/customers', icon: Users, adminOnly: true, isPremium: true },
  { name: 'Analytics', href: '/analytics', icon: BarChart3, isPremium: true },
];

export const componentsNav = [
  { name: 'UI Elements', href: '/components/ui-elements', icon: Layers },
  { name: 'Icons', href: '/components/icons', icon: Box },
  { name: 'Tables', href: '/components/tables', icon: TableIcon },
];

export const pagesNav = [
  { name: 'Profile', href: '/profile', icon: User },
  { name: 'Authentication', href: '/auth/login', icon: Lock },
  { name: 'Layouts', href: '/layouts', icon: Layout },
];

export const secondaryNavigation = [
  { name: 'Settings', href: '/settings', icon: Settings, adminOnly: true },
  { name: 'Billing', href: '/billing', icon: CreditCard },
  { name: 'Help Center', href: '/help', icon: HelpCircle },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { sidebarMode, isSidebarOpen: isOpen, setIsSidebarOpen: setIsOpen, setUpgradeModalOpen, isUpgradeModalOpen } = useLayout();
  const { user } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isPremium = user?.subscription === 'pro' || user?.subscription === 'enterprise';
  const isAdmin = user?.role === 'ADMIN';
  const isCollapsed = sidebarMode === 'collapsed';

  const NavItem = ({ item }: { item: any }) => {
    if (item.adminOnly && !isAdmin) return null;

    const locked = item.isPremium && !isPremium;
    const isActive = pathname === item.href;
    
    const handleClick = (e: React.MouseEvent) => {
      if (item.onClick) {
        item.onClick(e, setUpgradeModalOpen, isPremium);
      } else if (locked) {
        e.preventDefault();
        setUpgradeModalOpen({ 
          name: item.name, 
          icon: item.icon,
          description: item.description || `Unlock full access to ${item.name} and other premium Zenith features.`
        });
      }
      
      // Auto-close sidebar on mobile after clicking a link
      if (window.innerWidth < 1024) {
        setIsOpen(false);
      }
    };

    return (
      <Link
        href={locked ? '#' : item.href}
        onClick={handleClick}
        className={cn(
          "flex items-center gap-3 py-2.5 text-sm font-medium transition-all group relative",
          isCollapsed ? "justify-center px-0" : "px-6",
          isActive 
            ? "text-teal-600 dark:text-teal-400 bg-teal-500/10" 
            : "text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400",
          locked && "opacity-60 grayscale hover:grayscale-0 transition-opacity"
        )}
        title={isCollapsed ? item.name : undefined}
      >
        <div className="relative flex items-center justify-center">
          <item.icon className={cn(
            "h-4 w-4 transition-colors relative z-10",
            isActive ? "text-teal-600 dark:text-teal-400" : "text-slate-500 group-hover:text-teal-600 dark:group-hover:text-teal-400",
            locked && "text-slate-400"
          )} />
          {locked && (
             <motion.div 
               initial={{ scale: 0 }}
               animate={{ scale: 1 }}
               className="absolute -top-1 -right-1 bg-amber-500 rounded-full p-0.5 border border-white dark:border-[#22262b] shadow-sm z-20"
             >
               <Lock className="h-2 w-2 text-white" />
             </motion.div>
          )}
        </div>
        {!isCollapsed && (
          <span className={cn("flex-1", locked && "italic")}>
            {item.name}
          </span>
        )}
        {locked && !isCollapsed && (
          <span className="ml-auto text-[8px] font-black text-amber-500 uppercase tracking-widest bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
            PRO
          </span>
        )}
      </Link>
    );
  };

  // Avoid hydration mismatch by not rendering premium-dependent state on server
  const renderPremiumCard = () => {
    if (!mounted) return null;

    if (!isPremium) {
      return (
        <div className="p-5 rounded-lg bg-linear-to-br from-slate-900 to-slate-800 text-white shadow-xl relative overflow-hidden group border border-white/5">
          <motion.div 
            animate={{ 
              opacity: [0.1, 0.2, 0.1],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -right-4 -top-4 opacity-10"
          >
            <Crown className="h-20 w-20 text-teal-400" />
          </motion.div>
          
          <div className="relative z-10">
            {/* FIXED: Changed p to div to avoid hydration mismatch with nested items */}
            <div className="text-[9px] font-black uppercase tracking-[0.4em] text-teal-400 mb-1.5 flex items-center gap-2">
              <span className="h-1 w-1 bg-teal-500 rounded-full animate-pulse inline-block" />
              Elite Access
            </div>
            <h4 className="text-xs font-black mb-3 text-white uppercase tracking-wider">Zenith Premium</h4>
            <div className="text-[10px] mb-4 text-slate-400 leading-relaxed font-bold uppercase tracking-tight">
              Unlock Analytics, Kanban, and Neural Leads.
            </div>
            <Button 
                onClick={() => setUpgradeModalOpen(true)}
                variant="solid"
                color="teal"
                size="sm"
                fullWidth
                className="font-black h-10 text-[10px] uppercase tracking-widest rounded-md transition-all shadow-md shadow-teal-500/10"
              >
                Upgrade Now
              </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="p-5 rounded-lg bg-linear-to-br from-teal-600 to-teal-800 text-white shadow-xl relative overflow-hidden group border border-teal-400/20">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
        <motion.div 
          animate={{ 
            rotate: [0, 360],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -right-4 -top-4"
        >
          <Zap className="h-20 w-20 text-white" fill="white" />
        </motion.div>
        
        <div className="relative z-10 text-center">
          <div className="flex justify-center mb-3">
             <div className="p-2 bg-white/20 rounded-md backdrop-blur-md">
                <ShieldCheck className="h-5 w-5 text-white" />
             </div>
          </div>
          <h4 className="text-[10px] font-black mb-1 text-white uppercase tracking-[0.3em]">Zenith Active</h4>
          <div className="text-[9px] text-teal-100 font-bold uppercase tracking-widest opacity-80">Enterprise Neural Link Established</div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Backdrop for mobile */}
      <AnimatePresence>
        {isOpen && mounted && window.innerWidth < 1024 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px] z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {(isOpen || (mounted && window.innerWidth >= 1024)) && (
          <motion.aside
            key="sidebar"
            initial={false}
            animate={{ 
                x: 0, 
                opacity: 1,
                width: isCollapsed ? 70 : 240
            }}
            exit={{ x: -240, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 left-0 z-[110] bg-white dark:bg-[#1a1d21] border-r border-slate-200 dark:border-white/5 flex flex-col transition-all duration-300 pointer-events-auto shadow-xl overflow-hidden"
          >
            <div className={cn(
               "h-[70px] border-b border-slate-200 dark:border-white/5 flex items-center shrink-0 overflow-hidden transition-all duration-300",
               isCollapsed ? "justify-center px-0" : "px-6"
            )}>
               <Logo 
                 isCollapsed={isCollapsed} 
                 brandName="Zenith" 
                 className="transition-all duration-300"
               />
            </div>

            <div className="flex-1 overflow-y-auto py-5 custom-scrollbar no-scrollbar">
              {!isCollapsed && <div className="px-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mb-2 mt-2 transition-opacity opacity-50">Operational</div>}
              <nav className="space-y-0.5">
                {mainNav.map((item) => <NavItem key={item.name} item={item} />)}
              </nav>

              {!isCollapsed && <div className="px-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mb-2 mt-6 transition-opacity opacity-50">Cloud Flow</div>}
              <nav className="space-y-0.5">
                {appsNav.map((item) => (
                  <NavItem key={item.name} item={item} />
                ))}
              </nav>

              {!isCollapsed && <div className="px-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mb-2 mt-6 transition-opacity opacity-50">Interface</div>}
              <nav className="space-y-0.5">
                {componentsNav.map((item) => <NavItem key={item.name} item={item} />)}
              </nav>

              {!isCollapsed && <div className="px-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mb-2 mt-6 transition-opacity opacity-50">Resources</div>}
              <nav className="space-y-0.5">
                {secondaryNavigation.map((item) => <NavItem key={item.name} item={item} />)}
              </nav>
            </div>

            {!isCollapsed && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 border-t border-slate-200 dark:border-white/5"
              >
                {renderPremiumCard()}
              </motion.div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>

    </>
  );
}
