"use client";

import React, { useState, useTransition, useOptimistic, useEffect } from 'react';
import PageHeader from '@/components/PageHeader';
import { 
  Plus, 
  Search,
  Filter,
  MoreVertical,
  GripVertical,
  Clock,
  MessageSquare,
  Paperclip,
  Trash2,
  X,
  MoreHorizontal,
  CheckSquare,
  AlignLeft,
  CheckCircle2,
  ListTodo,
  CalendarDays,
  Edit2,
  Settings2,
  Maximize2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Layout,
  SlidersHorizontal,
  Eye,
  EyeOff,
  Rows3,
  LayoutGrid,
  ArrowUpDown
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import { motion, AnimatePresence, Reorder, useDragControls } from 'framer-motion';
import { premiumVariants } from '@/lib/animations';
import { AuthUser } from '@/lib/auth';
import { Priority } from '@prisma/client';
import { 
  updateColumnsOrder, 
  createTask, 
  updateTaskColumn, 
  deleteTask, 
  createColumn,
  deleteColumn,
  toggleColumnCollapse,
  updateColumn
} from './actions';
import TaskDetailModal from '@/components/kanban/TaskDetailModal';
import ColumnSettingsModal from '@/components/kanban/ColumnSettingsModal';
import UpgradeModal from '@/components/billing/UpgradeModal';

// --- Types ---
interface User {
  id: string;
  name: string | null;
  avatar: string | null;
}

interface Task {
  id: string;
  title: string;
  description: string | null;
  columnId: string;
  priority: Priority;
  assigneeId: string | null;
  assignee?: User | null;
  tags: string;
  subtasks: any;
  comments: number;
  files: number;
  date: string | null;
  order: number;
}

interface Column {
  id: string;
  title: string;
  color: string;
  limit: number;
  isCollapsed: boolean;
  order: number;
  tasks: Task[];
}

interface KanbanClientProps {
  initialData: Column[];
  allUsers: User[];
  currentUser: AuthUser;
}

type CardDensity = 'compact' | 'default' | 'comfortable';

interface BoardSettings {
  cardDensity: CardDensity;
  showLabels: boolean;
  sortBy: 'manual' | 'priority' | 'date';
}

const DEFAULT_SETTINGS: BoardSettings = {
  cardDensity: 'default',
  showLabels: true,
  sortBy: 'manual',
};

// --- Utility ---

function getSettingsKey(userId: string) {
  return `zenith_kanban_settings_${userId}`;
}

function loadSettings(userId: string): BoardSettings {
  try {
    const stored = localStorage.getItem(getSettingsKey(userId));
    if (stored) return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
  } catch {}
  return DEFAULT_SETTINGS;
}

function saveSettings(userId: string, settings: BoardSettings) {
  try {
    localStorage.setItem(getSettingsKey(userId), JSON.stringify(settings));
  } catch {}
}

// --- Components ---

const TextHighlight = ({ text, highlight }: { text: string; highlight: string }) => {
  if (!highlight.trim()) return <span>{text}</span>;
  const regex = new RegExp(`(${highlight})`, 'gi');
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <span key={i} className="bg-teal-500/20 text-teal-700 dark:text-teal-400 rounded-none px-0.5">{part}</span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
};

const EmptyColumn = ({ onAddTask }: { onAddTask: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-none bg-white/5 dark:bg-slate-900/20 flex-1 min-h-[200px] text-center group cursor-pointer hover:border-teal-500/30 transition-all"
    onClick={onAddTask}
  >
    <div className="h-10 w-10 rounded-none bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-teal-500/10 transition-all">
      <Plus className="h-5 w-5 text-slate-400 group-hover:text-teal-500 transition-colors" />
    </div>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 italic">Initiate Sequence</p>
    <span className="text-[10px] font-bold text-teal-600 hover:text-teal-700 uppercase tracking-wider underline underline-offset-4">
      Add First Objective
    </span>
  </motion.div>
);

// --- Board Settings Popover ---
const BoardSettingsPopover = ({ settings, onChange, isOpen, onToggle }: {
  settings: BoardSettings;
  onChange: (s: BoardSettings) => void;
  isOpen: boolean;
  onToggle: () => void;
}) => (
  <div className="relative">
    <button 
      onClick={onToggle}
      className={cn(
        "flex items-center gap-2 px-3 py-2 rounded-none border text-[10px] font-black uppercase tracking-widest transition-all",
        isOpen
          ? "bg-teal-500/10 border-teal-500/30 text-teal-600 dark:text-teal-400"
          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 hover:border-teal-500/30"
      )}
    >
      <SlidersHorizontal className="h-3.5 w-3.5" />
      Board Settings
    </button>

    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.95 }}
          className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-[#1e2227] border border-slate-200 dark:border-slate-800 rounded-none shadow-2xl z-30 overflow-hidden"
        >
          <div className="p-4 border-b border-slate-100 dark:border-slate-800">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Settings2 className="h-3 w-3" /> View Preferences
            </h4>
          </div>

          <div className="p-4 space-y-5">
            {/* Card Density */}
            <div className="space-y-2.5">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Card Density</label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['compact', 'default', 'comfortable'] as CardDensity[]).map(d => (
                  <button
                    key={d}
                    onClick={() => onChange({ ...settings, cardDensity: d })}
                    className={cn(
                      "py-2 rounded-none text-[9px] font-black uppercase tracking-widest transition-all border",
                      settings.cardDensity === d
                        ? "bg-teal-500/10 border-teal-500/30 text-teal-600 dark:text-teal-400 shadow-sm"
                        : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600"
                    )}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Order */}
            <div className="space-y-2.5">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                <ArrowUpDown className="h-3 w-3" /> Sort Order
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {([
                  { key: 'manual', label: 'Manual' },
                  { key: 'priority', label: 'Priority' },
                  { key: 'date', label: 'Newest' }
                ] as const).map(s => (
                  <button
                    key={s.key}
                    onClick={() => onChange({ ...settings, sortBy: s.key })}
                    className={cn(
                      "py-2 rounded-none text-[9px] font-black uppercase tracking-widest transition-all border",
                      settings.sortBy === s.key
                        ? "bg-teal-500/10 border-teal-500/30 text-teal-600 dark:text-teal-400 shadow-sm"
                        : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600"
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Show Labels Toggle */}
            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900/50 rounded-none border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                {settings.showLabels ? <Eye className="h-3.5 w-3.5 text-teal-500" /> : <EyeOff className="h-3.5 w-3.5 text-slate-400" />}
                <span className="text-[10px] font-black text-slate-600 dark:text-slate-300 uppercase tracking-wider">Show Labels</span>
              </div>
              <button
                onClick={() => onChange({ ...settings, showLabels: !settings.showLabels })}
                className={cn(
                  "w-10 h-5.5 rounded-none transition-all relative",
                  settings.showLabels ? "bg-teal-500" : "bg-slate-200 dark:bg-slate-700"
                )}
              >
                <div className={cn(
                  "absolute top-0.5 w-4.5 h-4.5 bg-white rounded-none transition-all shadow-sm",
                  settings.showLabels ? "left-5" : "left-0.5"
                )} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

// --- Task Card ---
const TaskCard = ({ task, color, onDelete, onDragStart, onTaskDrop, users, searchQuery = '', onSelect, density, showLabels, isDragging }: any) => {
  const [dropIndicator, setDropIndicator] = useState<'top' | 'bottom' | null>(null);

  const priorityConfig: Record<string, { border: string; dot: string; glow: string }> = {
    High: { border: 'border-l-rose-500', dot: 'bg-rose-500', glow: 'shadow-rose-500/30' },
    Medium: { border: 'border-l-teal-500', dot: 'bg-teal-500', glow: 'shadow-teal-500/30' },
    Low: { border: 'border-l-slate-400', dot: 'bg-slate-400', glow: 'shadow-slate-400/30' },
  };

  const columnColors: Record<string, string> = {
    teal: 'border-l-teal-500', blue: 'border-l-blue-500', indigo: 'border-l-indigo-500',
    rose: 'border-l-rose-500', amber: 'border-l-amber-500', slate: 'border-l-slate-400',
  };

  const pConfig = priorityConfig[task.priority as string] || priorityConfig.Medium;

  const densityClasses = {
    compact: 'p-2.5',
    default: 'p-4',
    comfortable: 'p-5',
  };

  const titleClasses = {
    compact: 'text-[12px] mb-2',
    default: 'text-[13px] mb-3',
    comfortable: 'text-[14px] mb-4',
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const y = e.clientY - rect.top;
    setDropIndicator(y < rect.height / 2 ? 'top' : 'bottom');
  };

  return (
    <motion.div
      layout
      layoutId={task.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -3, scale: 1.01 }}
      whileTap={{ scale: 0.98, opacity: 0.75 }}
      draggable
      onDragStart={(e) => onDragStart(e, task.id, task.columnId)}
      onDragOver={handleDragOver}
      onDragLeave={() => setDropIndicator(null)}
      onDrop={(e) => {
        e.preventDefault();
        onTaskDrop(e, task.id, dropIndicator!);
        setDropIndicator(null);
      }}
      onClick={() => onSelect(task)}
      className={cn(
        "bg-white/80 dark:bg-[#1e2227]/90 backdrop-blur-md border border-slate-200/60 dark:border-slate-800/60 rounded-none shadow-sm cursor-grab active:cursor-grabbing transition-all group relative",
        densityClasses[density as CardDensity] || densityClasses.default,
        dropIndicator ? "ring-2 ring-teal-500 bg-teal-500/5 shadow-lg shadow-teal-500/10" : "hover:border-teal-500/50 hover:shadow-md"
      )}
    >
      {/* Ghost Card Placeholder (TOP) */}
      <AnimatePresence>
        {dropIndicator === 'top' && (
          <motion.div 
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: 64, marginBottom: 12 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-full bg-teal-500/5 border-2 border-dashed border-teal-500/30 rounded-none flex items-center justify-center overflow-hidden"
          >
            <Plus className="h-4 w-4 text-teal-500/40" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-3">
        {/* Grip Handle & Priority */}
        <div className={cn("w-1 shrink-0 rounded-none", pConfig.border || columnColors[color] || 'bg-transparent')} />
        
        <div className="flex-1">
          {/* Tags + Actions */}
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <GripVertical className="h-3 w-3 text-slate-300 dark:text-slate-600 cursor-grab active:cursor-grabbing hover:text-teal-500 transition-colors" />
              <div className={cn("h-2 w-2 rounded-none shrink-0", pConfig.dot, `shadow-[0_0_6px] ${pConfig.glow}`)} />
              {showLabels && (
                <div className="flex gap-1.5 flex-wrap">
                  {(task.tags?.split(',') || []).filter((t: string) => t.trim()).map((tag: string) => (
                    <span key={tag} className="text-[8px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.15em] px-2 py-0.5 bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 rounded-none">
                      {tag.trim()}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
               <button onClick={(e) => { e.stopPropagation(); onDelete(task.id); }} className="text-slate-300 hover:text-rose-500 p-1 transition-colors">
                 <Trash2 className="h-3.5 w-3.5" />
               </button>
            </div>
          </div>

          {/* Title */}
          <h4 className={cn("font-bold text-slate-800 dark:text-slate-200 leading-relaxed line-clamp-2", titleClasses[density as CardDensity] || titleClasses.default)}>
            <TextHighlight text={task.title} highlight={searchQuery} />
          </h4>

          {/* Footer */}
          <div className={cn(
            "flex items-center justify-between text-[10px] font-bold text-slate-400/80 uppercase border-t border-slate-50 dark:border-slate-800/30 pt-2.5 mt-1",
            density === 'compact' && "pt-2"
          )}>
            <div className="flex items-center gap-2.5">
              <span className="flex items-center gap-1.5"><MessageSquare className="h-3 w-3" /> {task.comments}</span>
              <span className="flex items-center gap-1.5"><Paperclip className="h-3 w-3" /> {task.files}</span>
            </div>
            <div className="flex items-center gap-2">
               <div className="h-6 w-6 rounded-none border-2 border-white dark:border-slate-800 overflow-hidden shadow-sm">
                  <img src={(users.find((u: any) => u.id === task.assigneeId))?.avatar || 'https://i.pravatar.cc/150'} className="h-full w-full object-cover" />
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ghost Card Placeholder (BOTTOM) */}
      <AnimatePresence>
        {dropIndicator === 'bottom' && (
          <motion.div 
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 64, marginTop: 12 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-full bg-teal-500/5 border-2 border-dashed border-teal-500/30 rounded-none flex items-center justify-center overflow-hidden"
          >
            <Plus className="h-4 w-4 text-teal-500/40" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// --- Main Component ---
// --- Column Item Component (to use hooks per column) ---
const ColumnItem = ({ 
  column, 
  draggedTaskId, 
  dragOverColumnId, 
  setDragOverColumnId, 
  setDraggedTaskId,
  onToggleCollapse,
  setSelectedSettingsColumn,
  onDeleteColumn,
  setUpgradeModalOpen,
  isPro,
  colorGradients,
  colorClasses,
  sortTasks,
  searchQuery,
  allUsers,
  settings,
  handleDragStart,
  handleTaskDrop,
  setSelectedTask,
  onDeleteTask,
  optimisticColumns,
  startTransition,
  currentUser
}: any) => {
  const dragControls = useDragControls();
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const onAddTaskLocal = async () => {
    if (!newTaskTitle.trim()) return;
    startTransition(async () => {
       await createTask({
         title: newTaskTitle,
         columnId: column.id,
         priority: 'Medium',
         assigneeId: currentUser.id
       });
       setNewTaskTitle('');
       setIsAddingTask(false);
    });
  };

  return (
    <Reorder.Item 
      key={column.id} 
      value={column} 
      dragListener={false}
      dragControls={dragControls}
      className={cn("shrink-0 h-full transition-all duration-300", column.isCollapsed ? "w-16" : "w-80")}
      whileDrag={{ 
        scale: 1.02, 
        boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
        zIndex: 50,
      }}
    >
      <div 
        onDragOver={(e) => {
          e.preventDefault();
          setDragOverColumnId(column.id);
        }}
        onDragLeave={(e) => {
           const rect = e.currentTarget.getBoundingClientRect();
           if (e.clientX < rect.left || e.clientX >= rect.right || e.clientY < rect.top || e.clientY >= rect.bottom) {
              setDragOverColumnId(null);
           }
        }}
        onDrop={(e) => {
           const taskId = e.dataTransfer.getData('taskId');
           const fromColId = e.dataTransfer.getData('fromColId');
           if (fromColId !== column.id) {
              const task = optimisticColumns.flatMap((c: any) => c.tasks).find((t: any) => t.id === taskId);
              if (task) {
                 startTransition(async () => {
                    await updateTaskColumn(taskId, column.id, column.tasks.length);
                 });
              }
           }
           setDragOverColumnId(null);
           setDraggedTaskId(null);
        }}
        className={cn(
          "backdrop-blur-xl rounded-none border flex flex-col h-full shadow-lg relative group/column transition-all duration-200",
          dragOverColumnId === column.id && draggedTaskId
            ? "bg-teal-50/60 dark:bg-teal-900/10 border-teal-500/40 shadow-teal-500/10 scale-[1.01]"
            : "bg-white/40 dark:bg-slate-900/40 border-white dark:border-slate-800/80"
        )}
      >
        {/* Column Header with gradient */}
        <div className={cn(
          "flex items-center p-4 border-b border-white/50 dark:border-slate-800/50 justify-between relative overflow-hidden",
          column.isCollapsed && "flex-col gap-4 py-8"
        )}>
          {/* Subtle gradient behind header */}
          <div className={cn("absolute inset-0 bg-linear-to-b opacity-60 pointer-events-none", colorGradients[column.color] || colorGradients.teal)} />

          <div className={cn("flex items-center gap-3 relative z-10", column.isCollapsed && "rotate-90 origin-center whitespace-nowrap")}>
            <div onPointerDown={(e) => dragControls.start(e)} className="cursor-grab active:cursor-grabbing p-1 -ml-1 hover:text-teal-500 transition-colors">
              <GripVertical className="h-4 w-4 text-slate-300 dark:text-slate-600" />
            </div>
            <div className={cn("h-3 w-3 rounded-none shadow-sm transition-colors", colorClasses[column.color] || 'bg-teal-500')} />
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-700 dark:text-slate-300">
              {column.title}
              {!column.isCollapsed && <span className="ml-2 text-[10px] text-slate-400 font-bold">({column.tasks.length}{column.limit > 0 ? `/${column.limit}` : ''})</span>}
            </h3>
          </div>
          
          <div className={cn("flex items-center gap-1 relative z-10", column.isCollapsed && "flex-col")}>
            {isPro && !column.isCollapsed && (
              <button
                onClick={() => setUpgradeModalOpen(false)}
                className="p-1.5 text-teal-500 hover:bg-teal-500/10 rounded-none transition-colors" title="AI Task Suggestion">
                <Sparkles className="h-3.5 w-3.5" />
              </button>
            )}
            {!isPro && !column.isCollapsed && (
              <button
                onClick={() => setUpgradeModalOpen(true)}
                className="p-1.5 text-slate-400 hover:text-teal-500 hover:bg-teal-500/10 rounded-none transition-colors" title="Upgrade for AI features">
                <Sparkles className="h-3.5 w-3.5" />
              </button>
            )}
            <button 
              onClick={() => onToggleCollapse(column.id, column.isCollapsed)}
              className="p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-none transition-colors"
            >
              {column.isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
            </button>
            <div className="relative group/menu">
               <button className="p-1.5 text-slate-300 hover:text-slate-500 transition-colors">
                  <MoreVertical className="h-3.5 w-3.5" />
               </button>
               <div className="absolute right-0 top-full mt-1 w-40 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-none shadow-2xl py-2 opacity-0 group-hover/menu:opacity-100 pointer-events-none group-hover/menu:pointer-events-auto transition-all z-20">
                  <button onClick={() => setSelectedSettingsColumn(column)} className="w-full text-left px-4 py-2 text-[10px] font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 uppercase tracking-widest flex items-center gap-2">
                     <Settings2 className="h-3.5 w-3.5" />
                     Settings
                  </button>
                  <button onClick={() => setSelectedSettingsColumn(column)} className="w-full text-left px-4 py-2 text-[10px] font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 uppercase tracking-widest flex items-center gap-2">
                     <Edit2 className="h-3.5 w-3.5" />
                     Rename
                  </button>
                  <div className="h-px bg-slate-100 dark:bg-slate-800 my-1 mx-2" />
                  <button onClick={() => onDeleteColumn(column.id)} className="w-full text-left px-4 py-2 text-[10px] font-bold text-rose-500 hover:bg-rose-500/5 uppercase tracking-widest flex items-center gap-2">
                     <Trash2 className="h-3.5 w-3.5" />
                     Delete
                  </button>
               </div>
            </div>
          </div>
        </div>

        {!column.isCollapsed && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
              {column.limit > 0 && column.tasks.length >= column.limit && (
                <div className="px-3 py-1.5 bg-rose-500/10 border border-rose-500/20 rounded-none flex items-center gap-2">
                   <div className="h-1.5 w-1.5 rounded-none bg-rose-500 animate-pulse" />
                   <span className="text-[9px] font-black text-rose-600 dark:text-rose-400 uppercase tracking-widest">Throughput Limit Reached</span>
                </div>
              )}
              
              <AnimatePresence mode="popLayout">
                {sortTasks(column.tasks)
                  .filter((t: any) => t.title.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((task: any, i: number) => (
                    <TaskCard 
                      key={task.id} 
                      task={task}
                      color={column.color}
                      users={allUsers} 
                      searchQuery={searchQuery}
                      density={settings.cardDensity}
                      showLabels={settings.showLabels}
                      isDragging={draggedTaskId === task.id}
                      onDelete={onDeleteTask}
                      onDragStart={handleDragStart}
                      onTaskDrop={handleTaskDrop}
                      onSelect={setSelectedTask}
                    />
                  ))}
              </AnimatePresence>
              
              {isAddingTask && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/80 dark:bg-slate-900 border border-teal-500/50 p-4 rounded-none shadow-xl"
                >
                  <textarea 
                    autoFocus 
                    value={newTaskTitle} 
                    onChange={(e) => setNewTaskTitle(e.target.value)} 
                    placeholder="Input objective..." 
                    className="w-full bg-transparent outline-none text-[13px] font-medium text-slate-800 dark:text-slate-200 resize-none" 
                    onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onAddTaskLocal(); } }}
                  />
                  <div className="mt-3 flex gap-2">
                    <Button size="xs" color="teal" onClick={onAddTaskLocal}>Commit</Button>
                    <Button size="xs" variant="ghost" className="text-slate-400" onClick={() => setIsAddingTask(false)}>Abort</Button>
                  </div>
                </motion.div>
              )}
              
              {column.tasks.length === 0 && !isAddingTask && <EmptyColumn onAddTask={() => setIsAddingTask(true)} />}
            </div>
            
            {/* Column Footer */}
            <div className="p-4 border-t border-white/30 dark:border-slate-800/20">
              <button 
                onClick={() => setIsAddingTask(true)}
                className="w-full py-2 flex items-center justify-center gap-2 text-slate-400 hover:text-teal-500 hover:bg-teal-500/5 transition-all text-[10px] font-black uppercase tracking-widest border border-dashed border-slate-200 dark:border-slate-800 hover:border-teal-500/30 group"
              >
                <Plus className="h-3.5 w-3.5 group-hover:scale-110 transition-transform" />
                Add Thread
              </button>
            </div>
          </>
        )}
      </div>
    </Reorder.Item>
  );
};

export default function KanbanClient({ initialData, allUsers, currentUser }: KanbanClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isPending, startTransition] = useTransition();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedSettingsColumn, setSelectedSettingsColumn] = useState<Column | null>(null);
  const [showBoardSettings, setShowBoardSettings] = useState(false);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);

  // Board settings (persisted per-user)
  const [settings, setSettings] = useState<BoardSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    setSettings(loadSettings(currentUser.id));
  }, [currentUser.id]);

  const handleSettingsChange = (newSettings: BoardSettings) => {
    setSettings(newSettings);
    saveSettings(currentUser.id, newSettings);
  };
  
  const [optimisticColumns, setOptimisticColumns] = useOptimistic(
    initialData,
    (state, action: { type: string; payload: any }) => {
      switch (action.type) {
        case 'REORDER_COLUMNS':
          return action.payload;
        case 'MOVE_TASK':
          return state.map(col => {
             if (col.id === action.payload.fromColId) {
                return { ...col, tasks: col.tasks.filter((t: any) => t.id !== action.payload.task.id) };
             }
             if (col.id === action.payload.toColId) {
                const newTasks = [...col.tasks];
                newTasks.splice(action.payload.index, 0, action.payload.task);
                return { ...col, tasks: newTasks.map((t, idx) => ({ ...t, order: idx, columnId: col.id })) };
             }
             return col;
          });
        case 'TOGGLE_COLLAPSE':
          return state.map(col => col.id === action.payload.id ? { ...col, isCollapsed: !col.isCollapsed } : col);
        case 'UPDATE_COLUMN':
          return state.map(col => col.id === action.payload.id ? { ...col, ...action.payload.data } : col);
        default:
          return state;
      }
    }
  );

  const [isAddingColumn, setIsAddingColumn] = useState(false);
  const [newColumnTitle, setNewColumnTitle] = useState('');

  const colorClasses: Record<string, string> = {
    teal: 'bg-teal-500', blue: 'bg-blue-500', indigo: 'bg-indigo-500',
    rose: 'bg-rose-500', amber: 'bg-amber-500', slate: 'bg-slate-500',
  };

  const colorGradients: Record<string, string> = {
    teal: 'from-teal-500/10 to-transparent',
    blue: 'from-blue-500/10 to-transparent',
    indigo: 'from-indigo-500/10 to-transparent',
    rose: 'from-rose-500/10 to-transparent',
    amber: 'from-amber-500/10 to-transparent',
    slate: 'from-slate-500/10 to-transparent',
  };

  // Sort tasks based on settings
  const sortTasks = (tasks: Task[]) => {
    if (settings.sortBy === 'priority') {
      const order = { High: 0, Medium: 1, Low: 2 };
      return [...tasks].sort((a, b) => (order[a.priority] ?? 1) - (order[b.priority] ?? 1));
    }
    if (settings.sortBy === 'date') {
      return [...tasks].sort((a, b) => b.order - a.order); // newest first
    }
    return tasks; // manual = default order
  };
  
  const handleColumnReorder = (newOrder: any[]) => {
    startTransition(async () => {
      setOptimisticColumns({ type: 'REORDER_COLUMNS', payload: newOrder });
      await updateColumnsOrder(newOrder.map(c => c.id));
    });
  };

  const handleDragStart = (e: React.DragEvent, taskId: string, fromColId: string) => {
    e.dataTransfer.setData('taskId', taskId);
    e.dataTransfer.setData('fromColId', fromColId);
    setDraggedTaskId(taskId);
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
    setDragOverColumnId(null);
  };

  const handleTaskDrop = (e: React.DragEvent, targetTaskId: string, position: 'top' | 'bottom') => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    const fromColId = e.dataTransfer.getData('fromColId');
    
    const task = optimisticColumns.flatMap(c => c.tasks).find(t => t.id === taskId);
    const targetTask = optimisticColumns.flatMap(c => c.tasks).find(t => t.id === targetTaskId);
    
    if (!task || !targetTask) return;
    const toColId = targetTask.columnId;
    const targetCol = optimisticColumns.find(c => c.id === toColId);
    if (!targetCol) return;

    const index = targetCol.tasks.indexOf(targetTask);
    const finalIndex = position === 'bottom' ? index + 1 : index;

    startTransition(async () => {
      setOptimisticColumns({ 
        type: 'MOVE_TASK', 
        payload: { task, fromColId, toColId, index: finalIndex } 
      });
      await updateTaskColumn(taskId, toColId, finalIndex);
    });
    handleDragEnd();
  };


  const onCreateColumn = async () => {
    if (!newColumnTitle.trim()) return;
    startTransition(async () => {
      await createColumn(newColumnTitle);
      setNewColumnTitle('');
      setIsAddingColumn(false);
    });
  };

  const onUpdateColumn = async (id: string, data: any) => {
    startTransition(async () => {
      setOptimisticColumns({ type: 'UPDATE_COLUMN', payload: { id, data } });
      await updateColumn(id, data);
    });
  };

  const onToggleCollapse = async (columnId: string, currentState: boolean) => {
    startTransition(async () => {
      setOptimisticColumns({ type: 'TOGGLE_COLLAPSE', payload: { id: columnId } });
      await toggleColumnCollapse(columnId, !currentState);
    });
  };

  const onDeleteColumn = async (id: string) => {
    if (confirm('Are you sure you want to delete this column and all tasks within it?')) {
      startTransition(async () => {
        await deleteColumn(id);
      });
    }
  };

  const onDeleteTask = async (id: string) => {
    startTransition(async () => {
       await deleteTask(id);
    });
  };

  const isPro = currentUser.subscription === 'pro' || currentUser.subscription === 'enterprise';

  // Close board settings when clicking outside
  useEffect(() => {
    if (!showBoardSettings) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('[data-board-settings]')) {
        setShowBoardSettings(false);
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [showBoardSettings]);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50 dark:bg-[#0f1115]" onDragEnd={handleDragEnd}>
      <PageHeader 
        title="Project Roadmap" 
        subtitle="100% Self-Hosted Pure Ownership Backend"
        actions={
          <div className="flex items-center gap-3">
            <div className={cn("flex items-center gap-2 text-[10px] font-bold transition-all px-3 py-1.5 bg-white dark:bg-slate-900 rounded-none border border-slate-200 dark:border-slate-800 shadow-sm", isPending ? "text-teal-500 opacity-100" : "text-slate-400 opacity-0")}>
              <Clock className="h-3.5 w-3.5 animate-spin" /> 
              Syncing Core...
            </div>
            <Button variant="outline" color="slate" icon={Filter}>Filters</Button>
            <Button variant="solid" color="teal" icon={Plus} onClick={() => setIsAddingColumn(true)}>New Column</Button>
          </div>
        }
      />
      
      <div className="px-8 pb-6 flex items-center justify-between">
         <div className="flex items-center gap-4">
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search matrix..." 
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)} 
                className="w-full bg-white dark:bg-slate-900/40 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-none py-2 pl-10 pr-4 text-xs font-medium focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all shadow-inner" 
              />
            </div>
            {isPro && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-teal-500/10 rounded-none border border-teal-500/20 text-teal-600 dark:text-teal-400 text-[9px] font-black uppercase tracking-widest shadow-sm">
                <Sparkles className="h-3 w-3" />
                Zenith Pro Active
              </div>
            )}
         </div>
         <div data-board-settings>
           <BoardSettingsPopover
             settings={settings}
             onChange={handleSettingsChange}
             isOpen={showBoardSettings}
             onToggle={() => setShowBoardSettings(!showBoardSettings)}
           />
         </div>
      </div>

      <div className="flex-1 overflow-x-auto pb-8 custom-scrollbar relative">
        <Reorder.Group axis="x" values={optimisticColumns} onReorder={handleColumnReorder} className="flex h-full px-8 gap-6 min-w-max">
          {optimisticColumns.map((column, colIdx) => (
            <ColumnItem 
              key={column.id}
              column={column}
              draggedTaskId={draggedTaskId}
              dragOverColumnId={dragOverColumnId}
              setDragOverColumnId={setDragOverColumnId}
              setDraggedTaskId={setDraggedTaskId}
              onToggleCollapse={onToggleCollapse}
              setSelectedSettingsColumn={setSelectedSettingsColumn}
              onDeleteColumn={onDeleteColumn}
              setUpgradeModalOpen={setUpgradeModalOpen}
              isPro={isPro}
              colorGradients={colorGradients}
              colorClasses={colorClasses}
              sortTasks={sortTasks}
              searchQuery={searchQuery}
              allUsers={allUsers}
              settings={settings}
              handleDragStart={handleDragStart}
              handleTaskDrop={handleTaskDrop}
              setSelectedTask={setSelectedTask}
              onDeleteTask={onDeleteTask}
              optimisticColumns={optimisticColumns}
              startTransition={startTransition}
              currentUser={currentUser}
            />
          ))}
        </Reorder.Group>

        {/* New Column Modal/Input */}
        {isAddingColumn && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm">
             <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white dark:bg-[#1e2227] p-8 rounded-none shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-sm"
             >
                <h3 className="text-sm font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                  <Plus className="h-4 w-4 text-teal-500" />
                  Define New Axis
                </h3>
                <input 
                  autoFocus
                  type="text" 
                  value={newColumnTitle} 
                  onChange={(e) => setNewColumnTitle(e.target.value)}
                  placeholder="Column title..."
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-none px-4 py-3 text-sm focus:ring-2 focus:ring-teal-500/20 outline-none mb-6"
                  onKeyDown={(e) => { if (e.key === 'Enter') onCreateColumn(); }}
                />
                <div className="flex gap-3">
                   <Button fullWidth variant="outline" onClick={() => setIsAddingColumn(false)}>Cancel</Button>
                   <Button fullWidth color="teal" onClick={onCreateColumn}>Authorize</Button>
                </div>
             </motion.div>
          </div>
        )}
      </div>

      <TaskDetailModal 
        task={selectedTask} 
        isOpen={!!selectedTask} 
        onClose={() => setSelectedTask(null)}
        onDelete={onDeleteTask}
        isPro={isPro}
      />

      <ColumnSettingsModal 
        column={selectedSettingsColumn}
        isOpen={!!selectedSettingsColumn}
        onClose={() => setSelectedSettingsColumn(null)}
        onUpdate={onUpdateColumn}
        onDelete={onDeleteColumn}
      />

      <UpgradeModal isOpen={upgradeModalOpen} onClose={() => setUpgradeModalOpen(false)} />
    </div>
  );
}
