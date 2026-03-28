"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Settings2, Palette, Maximize2, Hash, Trash2, Check, Layout, Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';

interface Column {
  id: string;
  title: string;
  color: string;
  limit: number;
  isCollapsed: boolean;
}

interface ColumnSettingsModalProps {
  column: Column | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (id: string, data: any) => void;
  onDelete: (id: string) => void;
}

const COLORS = [
  { name: 'Teal', value: 'teal', bg: 'bg-teal-500', ring: 'ring-teal-400' },
  { name: 'Blue', value: 'blue', bg: 'bg-blue-500', ring: 'ring-blue-400' },
  { name: 'Indigo', value: 'indigo', bg: 'bg-indigo-500', ring: 'ring-indigo-400' },
  { name: 'Rose', value: 'rose', bg: 'bg-rose-500', ring: 'ring-rose-400' },
  { name: 'Amber', value: 'amber', bg: 'bg-amber-500', ring: 'ring-amber-400' },
  { name: 'Slate', value: 'slate', bg: 'bg-slate-500', ring: 'ring-slate-400' },
];

export default function ColumnSettingsModal({ column, isOpen, onClose, onUpdate, onDelete }: ColumnSettingsModalProps) {
  const [formData, setFormData] = useState<any>(null);

  useEffect(() => {
    if (column) {
      setFormData({
        title: column.title,
        color: column.color,
        limit: column.limit,
        isCollapsed: column.isCollapsed
      });
    }
  }, [column]);

  if (!column || !formData) return null;

  const selectedColor = COLORS.find(c => c.value === formData.color) || COLORS[0];

  const handleSave = () => {
    onUpdate(column.id, formData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" 
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white dark:bg-[#1e2227] rounded-none shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-linear-to-r from-slate-50 to-white dark:from-slate-900/50 dark:to-transparent">
               <div className="flex items-center gap-3">
                  <div className="p-2 bg-teal-500/10 rounded-none text-teal-600">
                    <Settings2 className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-800 dark:text-slate-200">
                    Column Identity
                  </h3>
               </div>
               <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-none transition-colors text-slate-400">
                 <X className="h-5 w-5" />
               </button>
            </div>

            <div className="p-8 space-y-8">
              {/* Rename */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                   Name Context
                </label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-none px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-teal-500/20 outline-none transition-all shadow-inner"
                  placeholder="Column title..."
                />
              </div>

              {/* Color Themes with names */}
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                   Visual Theme
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {COLORS.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => setFormData({ ...formData, color: c.value })}
                      className={cn(
                        "flex items-center gap-2.5 p-3 rounded-none transition-all border",
                        formData.color === c.value
                          ? "border-teal-500/30 bg-teal-500/5 shadow-sm scale-105"
                          : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:scale-102"
                      )}
                    >
                      <div className={cn("h-5 w-5 rounded-none shrink-0 shadow-sm relative flex items-center justify-center", c.bg)}>
                        {formData.color === c.value && <Check className="h-3 w-3 text-white" />}
                      </div>
                      <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Column header preview */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Preview</label>
                <div className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-none border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                  <div className={cn("h-3 w-3 rounded-none", selectedColor.bg)} />
                  <span className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-700 dark:text-slate-300">
                    {formData.title || 'Untitled'}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold">(0{formData.limit > 0 ? `/${formData.limit}` : ''})</span>
                </div>
              </div>

              {/* Slim View Toggle */}
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-none border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-none text-slate-500">
                     <Layout className="h-4 w-4" />
                   </div>
                   <div>
                      <p className="text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-wider">Slim View</p>
                      <p className="text-[10px] text-slate-400 font-medium">Collapse by default</p>
                   </div>
                </div>
                <button 
                  onClick={() => setFormData({ ...formData, isCollapsed: !formData.isCollapsed })}
                  className={cn(
                    "w-11 h-6 rounded-none transition-all relative",
                    formData.isCollapsed ? "bg-teal-500" : "bg-slate-200 dark:bg-slate-800"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 w-4 h-4 bg-white rounded-none transition-all shadow-sm",
                    formData.isCollapsed ? "left-6" : "left-1"
                  )} />
                </button>
              </div>

              {/* Task Limit with +/- */}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                   Throughput Limit
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-none overflow-hidden shadow-inner">
                    <button
                      onClick={() => setFormData({ ...formData, limit: Math.max(0, formData.limit - 1) })}
                      className="px-3 py-3 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border-r border-slate-200 dark:border-slate-800"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <input 
                      type="number" 
                      value={formData.limit}
                      onChange={(e) => setFormData({ ...formData, limit: Math.max(0, parseInt(e.target.value) || 0) })}
                      className="w-16 bg-transparent text-center text-sm font-bold outline-none py-3"
                    />
                    <button
                      onClick={() => setFormData({ ...formData, limit: formData.limit + 1 })}
                      className="px-3 py-3 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border-l border-slate-200 dark:border-slate-800"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-400 font-medium italic">Max concurrent tasks<br/>(0 = Unlimited)</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 flex items-center justify-between">
              <button 
                onClick={() => { onDelete(column.id); onClose(); }} 
                className="flex items-center gap-2 text-rose-500 hover:text-rose-600 transition-colors text-[10px] font-black uppercase tracking-widest"
              >
                <Trash2 className="h-4 w-4" />
                Purge Column
              </button>
              <div className="flex gap-3">
                <Button variant="outline" color="slate" size="sm" onClick={onClose}>Cancel</Button>
                <Button variant="solid" color="teal" size="sm" onClick={handleSave}>Save Config</Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
