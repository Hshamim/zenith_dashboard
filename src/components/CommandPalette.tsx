"use client";

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  Search, 
  ArrowRight, 
  CornerDownLeft,
  Command,
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
  CreditCard,
  HelpCircle,
  Layers,
  Box,
  User,
  Lock,
  Layout,
  Table as TableIcon,
  Mail,
  MessageSquare,
  Calendar,
  FileText,
  Zap,
  ArrowUp,
  ArrowDown
} from 'lucide-react';

interface CommandItem {
  name: string;
  href: string;
  icon: any;
  category: string;
  keywords?: string[];
}

const ALL_COMMANDS: CommandItem[] = [
  // Main
  { name: 'Dashboard', href: '/', icon: LayoutDashboard, category: 'Main', keywords: ['home', 'overview'] },
  { name: 'Customers', href: '/customers', icon: Users, category: 'Main', keywords: ['users', 'clients'] },
  { name: 'Analytics', href: '/analytics', icon: BarChart3, category: 'Main', keywords: ['stats', 'metrics', 'data'] },
  // Apps
  { name: 'Email', href: '/apps/email', icon: Mail, category: 'Apps', keywords: ['inbox', 'mail'] },
  { name: 'Chat', href: '/apps/chat', icon: MessageSquare, category: 'Apps', keywords: ['messaging', 'conversations'] },
  { name: 'Calendar', href: '/apps/calendar', icon: Calendar, category: 'Apps', keywords: ['schedule', 'events'] },
  { name: 'Kanban Board', href: '/apps/kanban', icon: Layout, category: 'Apps', keywords: ['tasks', 'board', 'project'] },
  { name: 'File Manager', href: '/apps/files', icon: Box, category: 'Apps', keywords: ['files', 'storage', 'documents'] },
  // Components
  { name: 'UI Elements', href: '/components/ui-elements', icon: Layers, category: 'Components', keywords: ['buttons', 'inputs'] },
  { name: 'Icons', href: '/components/icons', icon: Box, category: 'Components' },
  { name: 'Tables', href: '/components/tables', icon: TableIcon, category: 'Components', keywords: ['data', 'grid'] },
  // Pages
  { name: 'Profile', href: '/profile', icon: User, category: 'Pages', keywords: ['account', 'me'] },
  { name: 'Authentication', href: '/auth/login', icon: Lock, category: 'Pages', keywords: ['login', 'signin'] },
  { name: 'Layouts', href: '/layouts', icon: Layout, category: 'Pages' },
  // Extras
  { name: 'Settings', href: '/settings', icon: Settings, category: 'Extras', keywords: ['preferences', 'config'] },
  { name: 'Billing', href: '/billing', icon: CreditCard, category: 'Extras', keywords: ['payments', 'subscription', 'invoice'] },
  { name: 'Help Center', href: '/help', icon: HelpCircle, category: 'Extras', keywords: ['support', 'faq'] },
];

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Fuzzy match filter
  const filteredCommands = useMemo(() => {
    if (!query.trim()) return ALL_COMMANDS;
    const q = query.toLowerCase();
    return ALL_COMMANDS.filter(cmd => {
      const nameMatch = cmd.name.toLowerCase().includes(q);
      const catMatch = cmd.category.toLowerCase().includes(q);
      const kwMatch = cmd.keywords?.some(kw => kw.includes(q));
      return nameMatch || catMatch || kwMatch;
    });
  }, [query]);

  // Group by category
  const groupedCommands = useMemo(() => {
    const groups: Record<string, CommandItem[]> = {};
    filteredCommands.forEach(cmd => {
      if (!groups[cmd.category]) groups[cmd.category] = [];
      groups[cmd.category].push(cmd);
    });
    return groups;
  }, [filteredCommands]);

  // Reset selection when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  // Scroll selected item into view
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-index="${selectedIndex}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [selectedIndex]);

  const handleSelect = (href: string) => {
    onClose();
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(i => Math.min(i + 1, filteredCommands.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const cmd = filteredCommands[selectedIndex];
      if (cmd) handleSelect(cmd.href);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  // Flat index counter for keyboard nav
  let flatIndex = -1;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: "spring", duration: 0.3, bounce: 0.1 }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 z-101 w-full max-w-[560px] mx-auto"
          >
            <div className="bg-white dark:bg-[#1e2227] border border-slate-200 dark:border-slate-700/80 rounded-lg shadow-2xl shadow-black/30 overflow-hidden">
              {/* Search Header */}
              <div className="flex items-center gap-3 px-5 border-b border-slate-100 dark:border-slate-800">
                <Search className="h-5 w-5 text-slate-400 shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a command or search..."
                  className="flex-1 bg-transparent text-[15px] text-slate-900 dark:text-white py-4 focus:outline-none placeholder:text-slate-400"
                />
                <kbd className="hidden sm:inline-flex h-6 select-none items-center gap-1 rounded border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/50 px-2 font-mono text-[10px] font-medium text-slate-400">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div ref={listRef} className="max-h-[360px] overflow-y-auto custom-scrollbar py-2">
                {filteredCommands.length === 0 ? (
                  <div className="px-5 py-12 text-center">
                    <p className="text-sm text-slate-400 font-medium">No results found for "{query}"</p>
                    <p className="text-xs text-slate-500 mt-1">Try a different search term</p>
                  </div>
                ) : (
                  Object.entries(groupedCommands).map(([category, items]) => (
                    <div key={category}>
                      <p className="px-5 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                        {category}
                      </p>
                      {items.map(cmd => {
                        flatIndex++;
                        const idx = flatIndex;
                        const isSelected = idx === selectedIndex;
                        return (
                          <button
                            key={cmd.href}
                            data-index={idx}
                            onClick={() => handleSelect(cmd.href)}
                            onMouseEnter={() => setSelectedIndex(idx)}
                            className={cn(
                              "w-full flex items-center gap-3 px-5 py-3 text-left transition-all group",
                              isSelected
                                ? "bg-teal-500/10 text-teal-600 dark:text-teal-400"
                                : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                            )}
                          >
                            <div className={cn(
                              "h-9 w-9 rounded-md flex items-center justify-center shrink-0 transition-all",
                              isSelected 
                                ? "bg-teal-500/20 text-teal-600 dark:text-teal-400" 
                                : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                            )}>
                              <cmd.icon className="h-4 w-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={cn(
                                "text-sm font-semibold truncate",
                                isSelected ? "text-teal-600 dark:text-teal-400" : "text-slate-900 dark:text-white"
                              )}>
                                {cmd.name}
                              </p>
                              <p className="text-[11px] text-slate-400 truncate">
                                Navigate to {cmd.name.toLowerCase()}
                              </p>
                            </div>
                            {isSelected && (
                              <motion.div 
                                initial={{ opacity: 0, x: -5 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="shrink-0"
                              >
                                <CornerDownLeft className="h-4 w-4 text-teal-500" />
                              </motion.div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
                <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span className="flex items-center gap-1">
                    <ArrowUp className="h-3 w-3" />
                    <ArrowDown className="h-3 w-3" />
                    Navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <CornerDownLeft className="h-3 w-3" />
                    Open
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                  <Command className="h-3 w-3" />
                  <span className="uppercase tracking-widest">Zenith Command Center</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
