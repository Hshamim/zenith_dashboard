"use client";

import React, { useState, useTransition } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Tag, AlignLeft, CheckSquare, MessageSquare, Trash2, Sparkles, ChevronDown, Save } from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import { updateTask } from '@/app/apps/kanban/actions';

interface Task {
  id: string;
  title: string;
  description: string | null;
  priority: string;
  tags: string;
  date: string | null;
  assignee?: any;
}

interface TaskDetailModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onDelete: (id: string) => void;
  isPro: boolean;
}

const PRIORITIES = [
  { value: 'High', label: 'High Priority', color: 'text-rose-500 bg-rose-500/10 border-rose-500/20' },
  { value: 'Medium', label: 'Medium Priority', color: 'text-teal-500 bg-teal-500/10 border-teal-500/20' },
  { value: 'Low', label: 'Low Priority', color: 'text-slate-400 bg-slate-400/10 border-slate-400/20' },
];

export default function TaskDetailModal({ task, isOpen, onClose, onDelete, isPro }: TaskDetailModalProps) {
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editPriority, setEditPriority] = useState('Medium');
  const [editTags, setEditTags] = useState('');
  const [showPriorityPicker, setShowPriorityPicker] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isPendingSave, startTransition] = useTransition();

  // Sync when task changes
  React.useEffect(() => {
    if (task) {
      setEditTitle(task.title);
      setEditDesc(task.description || '');
      setEditPriority(task.priority);
      setEditTags(task.tags || '');
      setIsEditing(false);
    }
  }, [task]);

  if (!task) return null;

  const hasChanges = editTitle !== task.title || editDesc !== (task.description || '') || editPriority !== task.priority || editTags !== (task.tags || '');

  const currentPriority = PRIORITIES.find(p => p.value === editPriority) || PRIORITIES[1];

  const handleSave = () => {
    startTransition(async () => {
      await updateTask(task.id, {
        title: editTitle,
        description: editDesc || undefined,
        priority: editPriority as any,
        tags: editTags,
      });
      setIsEditing(false);
      onClose();
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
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
            className="relative w-full max-w-2xl bg-white dark:bg-[#1e2227] rounded-none shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-linear-to-r from-slate-50 to-white dark:from-slate-900/50 dark:to-transparent">
              <div className="flex items-center gap-3">
                {/* Priority picker */}
                <div className="relative">
                  <button
                    onClick={() => setShowPriorityPicker(!showPriorityPicker)}
                    className={cn("px-2.5 py-1 rounded-none text-[10px] font-black uppercase tracking-widest border flex items-center gap-1.5 transition-all hover:scale-105", currentPriority.color)}
                  >
                    {currentPriority.label}
                    <ChevronDown className="h-2.5 w-2.5" />
                  </button>
                  <AnimatePresence>
                    {showPriorityPicker && (
                      <motion.div
                        initial={{ opacity: 0, y: 4, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.95 }}
                        className="absolute top-full mt-2 left-0 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-none shadow-2xl py-1.5 z-30 w-44"
                      >
                        {PRIORITIES.map(p => (
                          <button
                            key={p.value}
                            onClick={() => {
                              setEditPriority(p.value);
                              setShowPriorityPicker(false);
                              setIsEditing(true);
                            }}
                            className={cn(
                              "w-full text-left px-4 py-2 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 transition-colors",
                              editPriority === p.value ? "bg-slate-50 dark:bg-slate-900" : "hover:bg-slate-50 dark:hover:bg-slate-900",
                              p.color.split(' ')[0] // just the text color
                            )}
                          >
                            <div className={cn("h-2 w-2 rounded-none", p.value === 'High' ? 'bg-rose-500' : p.value === 'Medium' ? 'bg-teal-500' : 'bg-slate-400')} />
                            {p.label}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                {isPro && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-none bg-teal-500/10 text-teal-500 border border-teal-500/20 text-[10px] font-black uppercase tracking-widest">
                    <Sparkles className="h-3 w-3" /> AI Enhanced
                  </div>
                )}
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-none transition-colors text-slate-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
              {/* Title Section — Editable */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="mt-1.5 p-2 bg-slate-100 dark:bg-slate-800 rounded-none text-slate-400">
                    <CheckSquare className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <input
                      value={editTitle}
                      onChange={(e) => { setEditTitle(e.target.value); setIsEditing(true); }}
                      className="w-full text-xl font-black text-slate-900 dark:text-white mb-2 leading-tight bg-transparent outline-none border-b-2 border-transparent focus:border-teal-500/30 transition-colors pb-1"
                      placeholder="Task title..."
                    />
                    <p className="text-xs text-slate-500 font-medium">
                      In list <span className="underline decoration-teal-500/50 underline-offset-4 font-bold text-slate-700 dark:text-slate-300">Project Roadmap</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Meta Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <User className="h-3 w-3" /> Assignee
                  </h4>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-none border-2 border-white dark:border-slate-800 shadow-sm overflow-hidden">
                      <img src={task.assignee?.avatar || 'https://i.pravatar.cc/150'} className="h-full w-full object-cover" alt="" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{task.assignee?.name || 'Unassigned'}</p>
                      <p className="text-[10px] text-slate-500 font-medium">Core Contributor</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Tag className="h-3 w-3" /> Tags
                  </h4>
                  <input
                    value={editTags}
                    onChange={(e) => { setEditTags(e.target.value); setIsEditing(true); }}
                    className="w-full text-[12px] font-bold text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-none px-3 py-2 outline-none focus:ring-2 focus:ring-teal-500/20 transition-all"
                    placeholder="tag1, tag2, tag3..."
                  />
                </div>
              </div>

              {/* Description — Editable */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <AlignLeft className="h-3 w-3" /> Description
                </h4>
                <textarea
                  value={editDesc}
                  onChange={(e) => { setEditDesc(e.target.value); setIsEditing(true); }}
                  className="w-full bg-slate-50 dark:bg-slate-900/50 p-4 rounded-none border border-slate-100 dark:border-slate-800 min-h-[120px] text-sm text-slate-600 dark:text-slate-400 leading-relaxed resize-none outline-none focus:ring-2 focus:ring-teal-500/20 transition-all"
                  placeholder="Add a description for this task..."
                />
              </div>

              {/* Activity/Comments */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <MessageSquare className="h-3 w-3" /> Activity Feed
                </h4>
                <div className="space-y-4">
                   <div className="flex gap-3">
                      <div className="h-8 w-8 rounded-none bg-slate-200 dark:bg-slate-800 outline outline-2 outline-white dark:outline-slate-900 shrink-0" />
                      <div className="flex-1 bg-slate-50 dark:bg-slate-900/30 p-3 rounded-none border border-slate-100 dark:border-slate-800">
                         <div className="flex items-center gap-2 mb-1">
                            <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">System Bot</span>
                            <span className="text-[9px] text-slate-400">Just now</span>
                         </div>
                         <p className="text-[12px] text-slate-500">Task was moved to &quot;In Progress&quot; by current user.</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 flex items-center justify-between">
              <Button 
                variant="ghost" 
                color="slate" 
                icon={Trash2} 
                className="text-rose-500 hover:bg-rose-500/10 hover:text-rose-600"
                onClick={() => { onDelete(task.id); onClose(); }}
              >
                Delete Task
              </Button>
              <div className="flex items-center gap-3">
                <Button variant="outline" color="slate" onClick={onClose}>Close</Button>
                <Button 
                  variant="solid" 
                  color="teal"
                  icon={Save}
                  onClick={handleSave}
                  disabled={!hasChanges || isPendingSave}
                  className={cn(!hasChanges && "opacity-50 cursor-not-allowed")}
                >
                  {isPendingSave ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
