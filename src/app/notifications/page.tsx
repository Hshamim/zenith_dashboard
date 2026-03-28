"use client";

import React, { useState } from 'react';
import { 
  Bell, 
  CheckCircle, 
  Info, 
  AlertCircle, 
  Trash2, 
  Check, 
  X,
  Filter,
  MoreVertical,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';
import PageHeader from '@/components/PageHeader';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Notification {
  id: number;
  title: string;
  description: string;
  time: string;
  date: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
  href?: string;
}

const initialNotifications: Notification[] = [
  { id: 1, title: 'New Sales Report', description: 'Your weekly sales report is ready to download. It contains detailed analysis of your performance across all regions.', time: '2 min ago', date: 'Mar 18, 2026', read: false, type: 'success', href: '/analytics' },
  { id: 2, title: 'Team Meeting', description: 'Monthly performance review at 3:00 PM in the main conference room. Please bring your latest KPIs.', time: '1 hour ago', date: 'Mar 18, 2026', read: false, type: 'info' },
  { id: 3, title: 'Security Alert', description: 'New login detected from a different IP address in London, UK. If this was not you, please secure your account.', time: '5 hours ago', date: 'Mar 18, 2026', read: true, type: 'warning', href: '/settings/audit-logs' },
  { id: 4, title: 'Billing Success', description: 'Your subscription has been successfully renewed for another month. The invoice is available in your billing dashboard.', time: '1 day ago', date: 'Mar 17, 2026', read: true, type: 'success', href: '/billing' },
  { id: 5, title: 'System Maintenance', description: 'Scheduled maintenance will occur this Sunday at 2:00 AM UTC. Expect up to 15 minutes of downtime.', time: '2 days ago', date: 'Mar 16, 2026', read: true, type: 'error' },
];

export default function NotificationsPage() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const NotificationsSkeleton = () => (
    <div className="space-y-3 animate-pulse">
        {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white dark:bg-[#32363b] p-5 rounded-lg border border-slate-200 dark:border-slate-800 flex gap-5">
                <div className="h-12 w-12 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shrink-0" />
                <div className="flex-1 space-y-3 pt-0.5">
                    <div className="flex justify-between items-start">
                        <div className="h-4 w-48 bg-slate-100 dark:bg-slate-800 rounded-md" />
                        <div className="h-3 w-24 bg-slate-50 dark:bg-slate-800/50 rounded-md" />
                    </div>
                    <div className="space-y-2">
                        <div className="h-3 w-full bg-slate-50 dark:bg-slate-800/50 rounded-md" />
                        <div className="h-3 w-2/3 bg-slate-50 dark:bg-slate-800/50 rounded-md" />
                    </div>
                </div>
            </div>
        ))}
    </div>
  );

  const filteredNotifications = notifications.filter(n => {
    const matchesFilter = filter === 'all' || (filter === 'unread' ? !n.read : n.read);
    const matchesSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         n.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const toggleRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.read) {
      toggleRead(notification.id);
    }
    
    if (notification.href) {
      router.push(notification.href);
    } else {
      setSelectedNotification(notification);
      setIsModalOpen(true);
    }
  };

  const removeNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="w-full px-6 lg:px-10 pb-20">
      <PageHeader 
        title="Notifications" 
        subtitle="Stay updated with the latest system events and alerts."
        breadcrumbs={["Zenith", "App", "Notifications"]} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left: Filters & Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-[#32363b] rounded-lg p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-6">Filter by Type</h3>
            <div className="space-y-2">
              {[
                { id: 'all', label: 'All Notifications', icon: Bell, count: notifications.length },
                { id: 'unread', label: 'Unread', icon: Info, count: notifications.filter(n => !n.read).length, color: 'text-teal-500' },
                { id: 'read', label: 'Archived', icon: CheckCircle, count: notifications.filter(n => n.read).length },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setFilter(item.id as any)}
                  className={cn(
                    "w-full flex items-center justify-between px-4 py-3 rounded-md transition-all duration-200 group text-[13px] font-bold",
                    filter === item.id 
                      ? "bg-teal-500/10 text-teal-600 dark:text-teal-400" 
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={cn("h-4 w-4", filter === item.id ? "text-teal-500" : "text-slate-400 group-hover:text-slate-600")} />
                    {item.label}
                  </div>
                  {item.count > 0 && (
                    <span className={cn(
                        "px-2 py-0.5 rounded-full text-[10px] font-black leading-none",
                        filter === item.id ? "bg-teal-500/20" : "bg-slate-100 dark:bg-slate-800"
                    )}>
                        {item.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-linear-to-br from-teal-500 to-teal-700 rounded-lg p-6 text-white shadow-xl shadow-teal-500/20">
            <h4 className="font-bold text-sm mb-2">Notification Preferences</h4>
            <p className="text-xs text-white/80 leading-relaxed mb-4">
              Configure how you want to receive alerts and system updates.
            </p>
            <Button variant="solid" size="xs" color="white" className="w-full text-teal-600 uppercase font-black tracking-widest text-[10px]">
              Open Settings
            </Button>
          </div>
        </div>

        {/* Right: Notifications List */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#32363b] p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search notifications..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all font-medium"
              />
            </div>
            <div className="flex items-center gap-2">
                <Button variant="soft" color="teal" size="xs" onClick={markAllAsRead} className="whitespace-nowrap">
                   Mark All Read
                </Button>
                <Button variant="soft" color="rose" size="xs" onClick={clearAll} icon={Trash2}>
                   Clear
                </Button>
            </div>
          </div>

          <div className="space-y-3">
            {isLoading ? (
              <NotificationsSkeleton />
            ) : (
                <AnimatePresence mode="popLayout" initial={false}>
                {filteredNotifications.length > 0 ? (
                    filteredNotifications.map((n) => (
                  <motion.div
                    key={n.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                      "group relative bg-white dark:bg-[#32363b] p-5 rounded-lg border transition-all duration-300 hover:shadow-lg",
                      !n.read 
                        ? "border-teal-500/30 dark:border-teal-500/20 bg-teal-500/2" 
                        : "border-slate-200 dark:border-slate-800"
                    )}
                  >
                    {!n.read && (
                      <span className="absolute left-0 top-6 bottom-6 w-1 bg-teal-500 rounded-r-full shadow-[0_0_10px_rgba(20,184,166,0.5)]" />
                    )}
                    
                    <div className="flex gap-5">
                      <div className={cn(
                        "h-12 w-12 rounded-lg flex items-center justify-center shrink-0 shadow-sm border",
                        n.type === 'success' && "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
                        n.type === 'info' && "bg-blue-500/10 text-blue-500 border-blue-500/20",
                        n.type === 'warning' && "bg-amber-500/10 text-amber-500 border-amber-500/20",
                        n.type === 'error' && "bg-rose-500/10 text-rose-500 border-rose-500/20",
                      )} onClick={() => handleNotificationClick(n)}>
                        {n.type === 'success' && <CheckCircle className="h-6 w-6" />}
                        {n.type === 'info' && <Info className="h-6 w-6" />}
                        {n.type === 'warning' && <AlertCircle className="h-6 w-6" />}
                        {n.type === 'error' && <AlertCircle className="h-6 w-6" />}
                      </div>

                      <div className="flex-1 min-w-0 pt-0.5" onClick={() => handleNotificationClick(n)}>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className={cn(
                            "text-sm font-bold truncate pr-4",
                            !n.read ? "text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400"
                          )}>
                            {n.title}
                          </h3>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter">
                                {n.date} • {n.time}
                            </span>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                                <button 
                                    onClick={() => toggleRead(n.id)}
                                    className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-teal-500 transition-colors"
                                    title={n.read ? "Mark as unread" : "Mark as read"}
                                >
                                    {n.read ? <Info className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                                </button>
                                <button 
                                    onClick={() => removeNotification(n.id)}
                                    className="p-1.5 hover:bg-rose-500/10 rounded-lg text-slate-400 hover:text-rose-500 transition-colors"
                                    title="Delete"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                          </div>
                        </div>
                        <p className={cn(
                             "text-[13px] leading-relaxed line-clamp-2",
                             !n.read ? "text-slate-600 dark:text-slate-300 font-medium" : "text-slate-500 dark:text-slate-500"
                        )}>
                          {n.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-20 text-center bg-white dark:bg-[#32363b] rounded-lg border border-dashed border-slate-200 dark:border-slate-800"
                >
                  <div className="h-20 w-20 bg-slate-50 dark:bg-slate-900/50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Bell className="h-10 w-10 text-slate-300 dark:text-slate-700" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-wider">All Clear!</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto mb-8 font-medium">
                    You've addressed all your notifications. Why not take a break or check your team performance?
                  </p>
                  <Button variant="soft" color="teal" onClick={() => { setFilter('all'); setSearchQuery(''); }}>
                    Show All History
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
            )}
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Notification Details"
      >
        {selectedNotification && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className={cn(
                "h-14 w-14 rounded-lg flex items-center justify-center shrink-0 shadow-sm border",
                selectedNotification.type === 'success' && "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
                selectedNotification.type === 'info' && "bg-blue-500/10 text-blue-500 border-blue-500/20",
                selectedNotification.type === 'warning' && "bg-amber-500/10 text-amber-500 border-amber-500/20",
                selectedNotification.type === 'error' && "bg-rose-500/10 text-rose-500 border-rose-500/20",
              )}>
                {selectedNotification.type === 'success' && <CheckCircle className="h-7 w-7" />}
                {selectedNotification.type === 'info' && <Info className="h-7 w-7" />}
                {selectedNotification.type === 'warning' && <AlertCircle className="h-7 w-7" />}
                {selectedNotification.type === 'error' && <AlertCircle className="h-7 w-7" />}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-lg font-bold text-slate-900 dark:text-white leading-tight mb-1">{selectedNotification.title}</h4>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
                  <span>{selectedNotification.date}</span>
                  <span>•</span>
                  <span>{selectedNotification.time}</span>
                </div>
              </div>
            </div>

            <div className="p-5 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
              <p className="text-[14px] text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                {selectedNotification.description}
              </p>
            </div>

            <div className="flex justify-end pt-4">
              <Button 
                variant="solid" 
                color="teal" 
                onClick={() => setIsModalOpen(false)}
                className="w-full sm:w-auto px-10 uppercase font-black tracking-widest text-xs"
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
