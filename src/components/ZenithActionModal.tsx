"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ExternalLink, 
  Mail, 
  AlertCircle, 
  TrendingUp, 
  ShieldAlert,
  ArrowRight,
  User,
  MoreHorizontal
} from 'lucide-react';
import { ActionableItem } from '@/lib/zenith-engine';
import Button from './ui/Button';
import { useToast } from './ui/Toast';

interface ZenithActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  items: ActionableItem[];
  type: 'churn' | 'expansion' | 'mrr';
}

export default function ZenithActionModal({ isOpen, onClose, title, items, type }: ZenithActionModalProps) {
  const { showToast } = useToast();

  const handleAction = (item: ActionableItem) => {
    const actionName = type === 'churn' ? 'Retention campaign sent' : 
                      type === 'expansion' ? 'Upgrade proposal delivered' : 
                      'Strategy executed';
    
    showToast(`${actionName} to ${item.name}`, 'success');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm"
          />

          {/* Sliding Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-xl bg-white dark:bg-[#1e2227] shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/20">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-black text-teal-500 uppercase tracking-[0.2em]">Zenith intelligence</span>
                  <div className="h-1 w-1 rounded-full bg-teal-500 animate-pulse" />
                </div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">{title}</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>

            {/* List Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {items.length > 0 ? (
                items.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-lg border border-slate-100 dark:border-slate-800 group hover:border-teal-500/50 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-white dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 shadow-sm">
                          <User className="h-5 w-5 text-slate-500" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white text-sm">{item.name}</h4>
                          <p className="text-[11px] text-slate-500 font-medium">{item.email}</p>
                        </div>
                      </div>
                      <div className={`px-2 py-1 rounded text-[9px] font-black uppercase tracking-widest ${
                        item.riskLevel === 'high' ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' :
                        item.riskLevel === 'medium' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                        'bg-teal-500/10 text-teal-500 border border-teal-500/20'
                      }`}>
                        {item.riskLevel} risk
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 my-4 p-3 bg-white dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700/50">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Value context</p>
                        <p className="text-sm font-black text-slate-900 dark:text-white">{item.value}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">AI diagnosis</p>
                        <p className="text-[11px] text-slate-500 leading-tight line-clamp-2">{item.reason}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                        <Button 
                          size="xs" 
                          variant="solid" 
                          color={type === 'churn' ? 'rose' : 'teal'}
                          className="flex-1 text-[10px] font-black uppercase tracking-widest"
                          onClick={() => handleAction(item)}
                        >
                          {type === 'churn' ? 'Resolve Now' : 'Execute Upgrade'}
                        </Button>
                       <Button size="xs" variant="ghost" className="p-2 border border-slate-200 dark:border-slate-700">
                         <Mail className="h-3.5 w-3.5" />
                       </Button>
                       <Button size="xs" variant="ghost" className="p-2 border border-slate-200 dark:border-slate-700">
                         <MoreHorizontal className="h-3.5 w-3.5" />
                       </Button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="h-16 w-16 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mb-4">
                    <ShieldAlert className="h-8 w-8 text-slate-300" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">All Clear</h3>
                  <p className="text-sm text-slate-500 max-w-xs mx-auto mt-1">No critical items detected for this category at this moment.</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-teal-500" />
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Projected impact if resolved</span>
                </div>
                <span className="text-sm font-black text-teal-500">+${(items.length * 150).toLocaleString()} /mo</span>
              </div>
              <Button fullWidth onClick={onClose}>Done Reviewing</Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
