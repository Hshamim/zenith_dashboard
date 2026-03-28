"use client";

import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Bell, 
  Moon, 
  Sun, 
  User, 
  Menu, 
  Maximize, 
  Globe, 
  ChevronDown,
  ChevronRight,
  Settings,
  Lock,
  LogOut,
  Zap,
  Building2,
  Check,
  X,
  Trash2,
  Info,
  AlertCircle,
  CheckCircle,
  BellRing
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from 'framer-motion';
import { useLayout } from './LayoutProvider';
import { useAuth } from './AuthProvider';
import { premiumVariants } from '@/lib/animations';
import Button from './ui/Button';
import CommandPalette from './CommandPalette';
import { useToast } from './ui/Toast';
import { mainNav, componentsNav, pagesNav } from './Sidebar';
import { appsNav } from '@/lib/constants/navigation';
import Logo from './Logo';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

interface Notification {
  id: number;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
  href?: string;
}

const initialNotifications: Notification[] = [
  { id: 1, title: 'New Sales Report', description: 'Your weekly sales report is ready to download.', time: '2 min ago', read: false, type: 'success', href: '/analytics' },
  { id: 2, title: 'Team Meeting', description: 'Monthly performance review at 3:00 PM.', time: '1 hour ago', read: false, type: 'info' },
  { id: 3, title: 'Security Alert', description: 'New login detected from a different IP address.', time: '5 hours ago', read: true, type: 'warning', href: '/settings/audit-logs' },
];

export default function Header() {
  const { theme, setTheme } = useTheme();
  const { layout, isSidebarOpen, setIsSidebarOpen } = useLayout();
  const { user, logout, currentWorkspace, setCurrentWorkspace, isSwitching } = useAuth();
  const { showToast } = useToast();
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showWorkspaceDropdown, setShowWorkspaceDropdown] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const unreadCount = notifications.filter(n => !n.read).length;
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(true);
      }
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setCommandPaletteOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isHorizontal = layout === 'horizontal';

  const toggleRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const removeNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.read) {
      toggleRead(notification.id);
    }
    
    if (notification.href) {
      router.push(notification.href);
      setShowNotifications(false);
    }
    // If no href, we could open a modal, but in the header dropdown, 
    // it's usually better to just mark as read or go to the full list.
  };

  const clearAll = () => {
    setNotifications([]);
  };

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const NavItem = ({ item }: { item: any }) => {
    const isActive = pathname === item.href;
    return (
      <Link
        href={item.href}
        className={cn(
          "flex items-center gap-2 px-3 py-1.5 text-[13px] font-bold transition-all group rounded uppercase tracking-wider",
          isActive 
            ? "text-teal-400 bg-teal-500/10" 
            : "text-slate-400 hover:text-white"
        )}
      >
        <item.icon className={cn(
          "h-3.5 w-3.5 transition-colors",
          isActive ? "text-teal-400" : "text-slate-500 group-hover:text-white"
        )} />
        {item.name}
      </Link>
    );
  };

  if (!mounted) {
    return (
      <header className="sticky top-0 z-40 h-[70px] bg-[#22262b]/95 backdrop-blur-md border-b border-slate-700 flex items-center justify-between px-6 shadow-sm" />
    );
  }

  return (
    <>
    <header className={cn(
        "sticky top-0 z-40 bg-[#22262b]/95 backdrop-blur-md border-b border-slate-700 transition-all duration-300 shadow-sm",
        isHorizontal ? "h-[120px] flex flex-col" : "h-[70px] flex flex-row items-center justify-between px-2"
    )}>
      {/* Top Bar (Standard Header) */}
        <div className={cn(
            "flex items-center justify-between px-6 lg:px-10 w-full h-full",
            isHorizontal && "border-b border-slate-700/50"
        )}>
        {/* Left side: Logo (Horizontal only) & Hamburger & Search Bar */}
        <div className="flex items-center flex-1">
          {isHorizontal && (
            <div className="flex items-center gap-2 mr-8">
                <Logo brandName="Zenith" className="scale-90" />
            </div>
          )}

          {!isHorizontal && (
            <Button
              variant="ghost"
              color="white"
              size="xs"
              icon={Menu}
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 lg:hidden"
            />
          )}

          {/* Workspace Switcher (Desktop) */}
          <div className="hidden lg:block relative ml-4 mr-6">
             <button 
              onClick={() => !isSwitching && setShowWorkspaceDropdown(!showWorkspaceDropdown)}
              disabled={isSwitching}
              className={cn(
                "flex items-center gap-2 pl-2 pr-1.5 h-10 hover:bg-slate-700/30 rounded-lg transition-all group border border-transparent hover:border-slate-700",
                showWorkspaceDropdown && "bg-slate-700/30 border-slate-700",
                isSwitching && "opacity-50 cursor-not-allowed"
              )}
            >
              <div className="h-6 w-6 rounded bg-teal-500/20 flex items-center justify-center text-teal-400">
                 <Building2 className="h-3.5 w-3.5" />
              </div>
              <div className="text-left flex flex-col justify-center">
                <span className="text-[12px] font-bold text-white leading-none mb-0.5 max-w-[100px] truncate">
                  {currentWorkspace?.name || 'Workspace'}
                </span>
                <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest leading-none">
                  {currentWorkspace?.role || 'Role'}
                </span>
              </div>
              <ChevronDown className={cn("h-3.5 w-3.5 text-slate-400 group-hover:text-white transition-transform duration-200 ml-1", showWorkspaceDropdown && "rotate-180")} />
            </button>

            <AnimatePresence>
              {showWorkspaceDropdown && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowWorkspaceDropdown(false)} 
                  />
                  <motion.div
                    variants={premiumVariants.scaleIn}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="absolute left-0 mt-3 w-72 bg-white dark:bg-[#32363b] border border-slate-200 dark:border-slate-700 rounded-lg shadow-2xl z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20">
                      <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Workspace Switcher</p>
                    </div>
                    <div className="p-2 space-y-1">
                      {user?.workspaces?.map((ws: any) => (
                        <button 
                          key={ws.id}
                          onClick={async () => {
                            await setCurrentWorkspace(ws);
                            setShowWorkspaceDropdown(false);
                            showToast(`Switched to ${ws.name}`, 'success');
                          }}
                          className={cn(
                            "w-full px-3 py-3 text-left flex items-center gap-3 rounded-md transition-all duration-200 group relative",
                            currentWorkspace?.id === ws.id 
                              ? "bg-teal-500/10 text-teal-600 dark:text-teal-400" 
                              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50"
                          )}
                        >
                           <div className={cn(
                              "h-10 w-10 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-110",
                              currentWorkspace?.id === ws.id ? "bg-teal-500/20 text-teal-600 dark:text-teal-400" : "bg-slate-100 dark:bg-slate-800"
                           )}>
                             <span className="text-xs font-black uppercase tracking-tighter">{ws.name.substring(0, 2)}</span>
                           </div>
                           <div className="flex-1 min-w-0">
                             <span className="text-[13px] font-bold block truncate leading-tight">{ws.name}</span>
                             <span className="text-[11px] text-slate-500 dark:text-slate-500 mt-0.5 block font-medium">{ws.role}</span>
                           </div>
                           {currentWorkspace?.id === ws.id && (
                             <div className="h-6 w-6 rounded-full bg-teal-500/10 flex items-center justify-center shrink-0">
                               <Check className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                             </div>
                           )}
                        </button>
                      ))}
                    </div>
                    <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20">
                       <button onClick={() => { setShowWorkspaceDropdown(false); router.push('/settings'); }} className="w-full py-2.5 text-center text-[11px] font-bold text-teal-600 dark:text-teal-400 hover:bg-teal-500/10 rounded-md transition-all uppercase tracking-widest border border-dashed border-teal-500/30">
                          + Add Workspace
                       </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Visible Search Bar — Opens Command Palette */}
          <div 
            className="hidden lg:flex items-center relative max-w-[320px] w-full group cursor-pointer"
            onClick={() => setCommandPaletteOpen(true)}
          >
            <Search className="absolute left-3.5 h-4 w-4 text-slate-400 group-hover:text-teal-400 transition-colors z-10" />
            <div className="w-full bg-slate-800/40 border border-slate-700/80 text-slate-500 text-[13px] rounded-lg py-2.5 pl-11 pr-12 hover:bg-slate-800/60 hover:border-slate-600 transition-all select-none">
              Search anything...
            </div>
            <div className="absolute right-3 flex items-center gap-1 pointer-events-none">
              <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border border-slate-600 bg-slate-700/50 px-1.5 font-mono text-[10px] font-medium text-slate-400 opacity-100 uppercase">
                <span className="text-xs">⌘</span>K
              </kbd>
            </div>
          </div>
        </div>

        {/* Right side: Zenith Icon Group */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          
          {/* Fullscreen icon */}
          <div className="hidden sm:block">
            <Button 
              variant="ghost"
              color="white"
              size="xs"
              icon={Maximize}
              onClick={toggleFullscreen}
              title="Toggle Fullscreen"
              className="p-2"
            />
          </div>

          {/* Search Icon (Mobile Only) */}
          <button className="lg:hidden p-2 text-slate-400 hover:text-white rounded transition-colors">
            <Search className="h-5.5 w-5.5" />
          </button>

          {/* Language Flag (USA) */}
          <div className="hidden sm:block">
            <button className="flex items-center p-2 text-slate-400 hover:text-white rounded transition-colors">
              <img 
                src="https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg" 
                alt="USA" 
                className="h-4 w-6 rounded-sm object-cover shadow-sm"
              />
            </button>
          </div>

          {/* Notifications */}
          <div className="relative">
            <Button 
              variant="ghost"
              color="white"
              size="xs"
              icon={Bell}
              onClick={() => setShowNotifications(!showNotifications)}
              className={cn(
                "relative p-2",
                showNotifications && "bg-slate-700/50"
              )}
            >
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-rose-500 text-[9px] font-black text-white flex items-center justify-center rounded-full border-2 border-[#22262b] shadow-sm">
                  {unreadCount}
                </span>
              )}
            </Button>

            <AnimatePresence>
              {showNotifications && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowNotifications(false)} 
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-80 bg-white dark:bg-[#32363b] border border-slate-200 dark:border-slate-800 rounded-lg shadow-2xl z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider">Notifications</h3>
                        {unreadCount > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-[10px] font-bold text-white leading-none">
                            {unreadCount}
                          </span>
                        )}
                      </div>
                      {unreadCount > 0 && (
                        <button 
                          onClick={markAllAsRead}
                          className="text-[11px] font-bold text-teal-600 hover:text-teal-700 hover:underline transition-colors uppercase tracking-tight"
                        >
                          Mark all as read
                        </button>
                      )}
                    </div>
                    <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                      <AnimatePresence initial={false}>
                        {notifications.length > 0 ? (
                          notifications.map((n) => (
                            <motion.div 
                              key={n.id} 
                              layout
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: 20, height: 0 }}
                              className={cn(
                                "group p-4 border-b border-slate-50 dark:border-slate-700/50 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer relative",
                                !n.read && "bg-slate-50/20 dark:bg-slate-700/10"
                              )}
                            >
                              {!n.read && (
                                <span className="absolute left-0 top-0 bottom-0 w-1 bg-teal-500" />
                              )}
                              <div className="flex items-start gap-3">
                                <div className={cn(
                                  "h-10 w-10 rounded-md flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-110",
                                  n.type === 'success' && "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20",
                                  n.type === 'info' && "bg-blue-500/10 text-blue-500 border border-blue-500/20",
                                  n.type === 'warning' && "bg-amber-500/10 text-amber-500 border border-amber-500/20",
                                  n.type === 'error' && "bg-rose-500/10 text-rose-500 border border-rose-500/20",
                                )} onClick={() => handleNotificationClick(n)}>
                                  {n.type === 'success' && <CheckCircle className="h-5 w-5" />}
                                  {n.type === 'info' && <Info className="h-5 w-5" />}
                                  {n.type === 'warning' && <AlertCircle className="h-5 w-5" />}
                                  {n.type === 'error' && <AlertCircle className="h-5 w-5" />}
                                </div>
                                <div className="flex-1 min-w-0" onClick={() => handleNotificationClick(n)}>
                                  <div className="flex items-center justify-between gap-2 mb-1">
                                    <h4 className="text-[13px] font-bold text-slate-900 dark:text-white truncate">
                                      {n.title}
                                    </h4>
                                    <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500 whitespace-nowrap shrink-0">
                                      {n.time}
                                    </span>
                                  </div>
                                  <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 pr-4">
                                    {n.description}
                                  </p>
                                </div>
                                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 z-10">
                                  <button 
                                    onClick={(e) => { e.stopPropagation(); removeNotification(n.id); }}
                                    className="p-1.5 bg-white dark:bg-[#32363b] shadow-lg border border-slate-200 dark:border-slate-700 rounded-lg text-slate-400 hover:text-rose-500 transition-colors"
                                    title="Remove"
                                  >
                                    <X className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </div>
                            </motion.div>
                          ))
                        ) : (
                          <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="py-12 px-6 text-center"
                          >
                            <div className="h-16 w-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                              <BellRing className="h-8 w-8 text-slate-400 dark:text-slate-600" />
                            </div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">No notifications yet</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              When you receive notifications they will appear here.
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <div className="p-3 bg-slate-50 dark:bg-slate-700/30 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                      <Link 
                        href="/notifications" 
                        className="flex-1 py-2 text-[11px] font-bold text-teal-600 dark:text-teal-400 hover:bg-teal-500/10 rounded-lg transition-all uppercase tracking-widest border border-teal-500/20 text-center"
                        onClick={() => setShowNotifications(false)}
                      >
                        View all notifications
                      </Link>
                      {notifications.length > 0 && (
                        <button 
                          onClick={clearAll}
                          className="px-3 py-2 text-[11px] font-bold text-slate-500 hover:bg-rose-500/10 hover:text-rose-500 rounded-lg transition-all uppercase tracking-wide flex items-center gap-1.5"
                        >
                          <Trash2 className="h-3 w-3" />
                          Clear All
                        </button>
                      )}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <Button
            variant="ghost"
            color="white"
            size="xs"
            icon={theme === 'dark' ? Sun : Moon}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2"
            aria-label="Toggle theme"
          />

          <div className="h-8 w-px bg-slate-700/50 mx-1 hidden sm:block" />

          <div className="relative">
            <button 
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className={cn(
                "flex items-center gap-2.5 pl-2 pr-1 h-12 hover:bg-slate-700/30 rounded-lg transition-all group border border-transparent hover:border-slate-700/50",
                showProfileDropdown && "bg-slate-700/40 border-slate-700"
              )}
            >
              <div className="relative">
                <div className="h-9 w-9 rounded-full bg-slate-700 flex items-center justify-center overflow-hidden border border-slate-600 group-hover:border-teal-500/50 transition-colors shadow-inner">
                   {user?.avatarUrl ? (
                     <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
                   ) : (
                     <User className="h-5 w-5 text-slate-300 group-hover:text-teal-400 transition-colors" />
                   )}
                </div>
                {/* Online Status Indicator */}
                <div className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-emerald-500 border-2 border-slate-900 rounded-full z-10" />
              </div>
              <div className="text-left hidden xl:block pr-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-white leading-none">
                    {user?.name || 'Administrator'}
                  </span>
                  <ChevronDown className={cn("h-3.5 w-3.5 text-slate-400 group-hover:text-white transition-transform duration-300", showProfileDropdown && "rotate-180")} />
                </div>
              </div>
            </button>

            <AnimatePresence>
              {showProfileDropdown && (
                <>
                  <div 
                    className="fixed inset-0 z-40 bg-black/5" 
                    onClick={() => setShowProfileDropdown(false)} 
                  />
                  <motion.div
                    variants={premiumVariants.scaleIn}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="absolute right-0 mt-3 w-72 bg-white dark:bg-[#32363b] border border-slate-200 dark:border-slate-700/80 rounded-xl shadow-2xl z-50 overflow-hidden ring-1 ring-black/5"
                  >
                    {/* Rich Header Section */}
                    <div className="p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4 opacity-[0.03] rotate-12">
                        <User className="h-16 w-16" />
                      </div>
                      <div className="flex items-center gap-4 relative z-10">
                        <div className="h-12 w-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-600 dark:text-teal-400 border border-teal-500/20 overflow-hidden">
                           {user?.avatarUrl ? (
                             <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
                           ) : (
                             <User className="h-6 w-6" />
                           )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-black text-slate-900 dark:text-white truncate uppercase tracking-tight">
                            {user?.name || 'Guest User'}
                          </p>
                          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate mb-1">
                            {user?.email || 'admin@zenith.engine'}
                          </p>
                          <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[9px] uppercase font-black tracking-widest leading-none border border-emerald-500/20">
                            {user?.role || 'Executive'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Menu Items */}
                    <div className="py-2.5">
                      <div className="px-4 py-1.5">
                        <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.15em]">Personal</p>
                      </div>
                      <Link 
                        href="/profile"
                        onClick={() => setShowProfileDropdown(false)}
                        className="w-full px-4 py-2 text-left flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-teal-600 dark:hover:text-teal-400 transition-all group/item"
                      >
                        <div className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center opacity-70 group-hover/item:opacity-100 transition-opacity">
                          <User className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-[13px] font-bold">My Profile</p>
                          <p className="text-[10px] text-slate-500">View personal details</p>
                        </div>
                      </Link>
                      <Link 
                        href="/settings"
                        onClick={() => setShowProfileDropdown(false)}
                        className="w-full px-4 py-2 text-left flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-teal-600 dark:hover:text-teal-400 transition-all group/item"
                      >
                        <div className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center opacity-70 group-hover/item:opacity-100 transition-opacity">
                          <Settings className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-[13px] font-bold">Account Settings</p>
                          <p className="text-[10px] text-slate-500">Security and preferences</p>
                        </div>
                      </Link>
                      
                      <div className="h-px bg-slate-100 dark:bg-slate-800/80 my-2 mx-4" />
                      
                      <div className="px-4 py-1.5">
                        <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.15em]">Security</p>
                      </div>
                      <button className="w-full px-4 py-2 text-left flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 group/item">
                        <div className="h-8 w-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center opacity-70 group-hover/item:opacity-100">
                          <Lock className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-[13px] font-bold">Lock Screen</p>
                          <p className="text-[10px] text-slate-500">Protect your session</p>
                        </div>
                      </button>

                      <div className="h-px bg-slate-100 dark:bg-slate-800/80 my-3" />
                      
                      <button 
                        onClick={() => {
                          logout();
                          setShowProfileDropdown(false);
                        }}
                        className="w-full px-4 py-3 text-left flex items-center gap-4 text-rose-500 hover:bg-rose-500/10 transition-all group/logout"
                      >
                        <div className="h-10 w-10 rounded-xl bg-rose-500/10 flex items-center justify-center group-hover/logout:scale-110 transition-transform">
                          <LogOut className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <p className="text-[14px] font-black uppercase tracking-wider">Logout System</p>
                          <p className="text-[10px] text-rose-500/70 font-bold uppercase tracking-widest">End Current Session</p>
                        </div>
                        <ChevronRight className="h-4 w-4 opacity-0 group-hover/logout:opacity-100 group-hover/logout:translate-x-1 transition-all" />
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Nav (Horizontal only) */}
      {isHorizontal && (
        <div className="flex-1 flex items-center px-4 overflow-x-auto no-scrollbar gap-2 bg-slate-800/20">
            {mainNav.map(item => <NavItem key={item.name} item={item} />)}
            <div className="h-4 w-px bg-slate-700 mx-2" />
            {appsNav.map(item => <NavItem key={item.name} item={item} />)}
            <div className="h-4 w-px bg-slate-700 mx-2" />
            {componentsNav.map(item => <NavItem key={item.name} item={item} />)}
            <div className="h-4 w-px bg-slate-700 mx-2" />
            {pagesNav.map(item => <NavItem key={item.name} item={item} />)}
        </div>
      )}
    </header>

    {/* Command Palette Modal */}
    <CommandPalette isOpen={commandPaletteOpen} onClose={() => setCommandPaletteOpen(false)} />
    </>
  );
}
