"use client";

import React, { useState } from 'react';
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
  Maximize2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import { motion, AnimatePresence, Reorder, useDragControls } from 'framer-motion';
import { premiumVariants } from '@/lib/animations';
import Select from '@/components/ui/Select';

// --- Types ---
type Priority = 'Low' | 'Medium' | 'High';

interface User {
  id: string;
  name: string;
  avatar: string;
}

interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

interface Task {
  id: string;
  title: string;
  description: string;
  columnId: string;
  priority: Priority;
  assigneeId: string;
  tags: string[];
  subtasks: SubTask[];
  comments: number;
  files: number;
  date: string;
}

interface Column {
  id: string;
  title: string;
  color: string;
  limit: number;
  isCollapsed: boolean;
}

// --- Initial Mock Data ---
const users: User[] = [
  { id: 'u1', name: 'Madhly Admin', avatar: 'https://i.pravatar.cc/150?u=u1' },
  { id: 'u2', name: 'Aishah', avatar: 'https://i.pravatar.cc/150?u=u2' },
  { id: 'u3', name: 'Jhon', avatar: 'https://i.pravatar.cc/150?u=u3' },
  { id: 'u4', name: 'Zain', avatar: 'https://i.pravatar.cc/150?u=u4' },
];

const initialColumns: Column[] = [
  { id: '1', title: 'To Do', color: '#14b8a6', limit: 10, isCollapsed: false },
  { id: '2', title: 'In Progress', color: '#3b82f6', limit: 5, isCollapsed: false },
  { id: '3', title: 'Done', color: '#22c55e', limit: 0, isCollapsed: false },
];

const initialTasks: Task[] = [
  { 
    id: 't1', 
    title: 'Website Redesign', 
    description: 'Modernizing the landing page with better HSL color palettes and smooth gradients.',
    columnId: '1', 
    priority: 'High', 
    assigneeId: 'u1', 
    tags: ['Design'], 
    subtasks: [
      { id: 'st1', title: 'Prepare color palette', completed: true },
      { id: 'st2', title: 'Gather font choices', completed: false }
    ],
    comments: 2, 
    files: 1, 
    date: 'Oct 20' 
  },
  { 
    id: 't2', 
    title: 'API Integration', 
    description: 'Connecting the dashboard components to the real-time mock data service.',
    columnId: '1', 
    priority: 'Medium', 
    assigneeId: 'u2', 
    tags: ['Dev'], 
    subtasks: [],
    comments: 5, 
    files: 0, 
    date: 'Oct 22' 
  },
  { 
    id: 't3', 
    title: 'Bug Fixing', 
    description: 'Investigating the horizontal overflow issue and fixing the sticky header.',
    columnId: '2', 
    priority: 'High', 
    assigneeId: 'u3', 
    tags: ['Support'], 
    subtasks: [
      { id: 'st3', title: 'Check overflow-hidden props', completed: true },
      { id: 'st4', title: 'Verify sticky positioning', completed: true }
    ],
    comments: 12, 
    files: 3, 
    date: 'Today' 
  },
  { 
    id: 't4', 
    title: 'User Testing', 
    description: 'Running sessions with focus group to test the new magnetic card interactions.',
    columnId: '3', 
    priority: 'Low', 
    assigneeId: 'u1', 
    tags: ['Research'], 
    subtasks: [
      { id: 'st5', title: 'Prepare feedback form', completed: false }
    ],
    comments: 8, 
    files: 4, 
    date: 'Oct 15' 
  },
];

// --- Components ---

const TextHighlight = ({ text, highlight }: { text: string; highlight: string }) => {
  if (!highlight.trim()) return <span>{text}</span>;
  const regex = new RegExp(`(${highlight})`, 'gi');
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <span key={i} className="bg-teal-500/20 text-teal-700 dark:text-teal-400 rounded-sm px-0.5">{part}</span>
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
    className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl bg-white/50 dark:bg-slate-900/20 h-40 text-center group"
  >
    <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
      <Plus className="h-5 w-5 text-slate-400" />
    </div>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">No Tasks Found</p>
    <button 
      onClick={onAddTask}
      className="text-[10px] font-bold text-teal-600 hover:text-teal-700 uppercase tracking-wider underline underline-offset-4"
    >
      Create First Task
    </button>
  </motion.div>
);

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onOpenDetail: (task: Task) => void;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onTaskDrop: (e: React.DragEvent, targetTaskId: string, position: 'top' | 'bottom') => void;
  getSubtaskProgress: (task: Task) => number;
  users: User[];
  searchQuery?: string;
}

const TaskCard = ({ task, onDelete, onOpenDetail, onDragStart, onTaskDrop, getSubtaskProgress, users, searchQuery = '' }: TaskCardProps) => {
  const [dropIndicator, setDropIndicator] = useState<'top' | 'bottom' | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const y = e.clientY - rect.top;
    if (y < rect.height / 2) {
      setDropIndicator('top');
    } else {
      setDropIndicator('bottom');
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.stopPropagation();
    setDropIndicator(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (dropIndicator) {
      onTaskDrop(e, task.id, dropIndicator);
    }
    setDropIndicator(null);
  };

  return (
    <motion.div
      layout
      layoutId={task.id}
      whileHover={{ 
        y: -4, 
        scale: 1.02,
        boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" 
      }}
      whileTap={{ scale: 0.98 }}
      onDragStart={(e) => onDragStart(e as any, task.id)}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      draggable
      onClick={() => onOpenDetail(task)}
      className={cn(
        "bg-white dark:bg-[#2a2f35] border rounded-lg p-4 shadow-sm cursor-grab active:cursor-grabbing transition-all group relative",
        dropIndicator ? "border-teal-500 bg-teal-500/5 shadow-md" : "border-slate-200 dark:border-slate-800 hover:border-teal-500/50 hover:shadow-md"
      )}
    >
      <AnimatePresence>
        {dropIndicator === 'top' && (
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            exit={{ opacity: 0, scaleX: 0 }}
            className="absolute -top-1 left-4 right-4 h-1 bg-teal-500 rounded-full z-20 shadow-[0_0_8px_rgba(20,184,166,0.6)] origin-center pointer-events-none"
          />
        )}
        {dropIndicator === 'bottom' && (
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            exit={{ opacity: 0, scaleX: 0 }}
            className="absolute -bottom-1 left-4 right-4 h-1 bg-teal-500 rounded-full z-20 shadow-[0_0_8px_rgba(20,184,166,0.6)] origin-center pointer-events-none"
          />
        )}
      </AnimatePresence>
      <div className="flex justify-between items-start mb-2.5">
        <div className="flex gap-1.5 flex-wrap">
          {task.tags.map((tag: string) => (
            <span key={tag} className="text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest px-2 py-0.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded">
              {tag}
            </span>
          ))}
        </div>
        <button onClick={(e) => { e.stopPropagation(); onDelete(task.id); }} className="text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity p-1 -mt-1 -mr-1">
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <h4 className="text-[13px] font-bold text-slate-800 dark:text-slate-200 mb-2 leading-relaxed group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors line-clamp-2">
        <TextHighlight text={task.title} highlight={searchQuery} />
      </h4>

      {task.subtasks.length > 0 && (
        <div className="mb-4 space-y-1.5">
          <div className="flex items-center justify-between text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
             <span className="flex items-center gap-1"><CheckSquare className="h-2.5 w-2.5" /> {task.subtasks.filter(st => st.completed).length}/{task.subtasks.length} Subtasks</span>
             <span>{getSubtaskProgress(task)}%</span>
          </div>
          <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
             <motion.div 
               initial={{ width: 0 }}
               animate={{ width: `${getSubtaskProgress(task)}%` }}
               className="h-full bg-teal-500 rounded-full"
             />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between text-[10px] font-bold text-slate-400/80 uppercase tracking-wide border-t border-slate-50 dark:border-slate-800/50 pt-3 mt-1">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center gap-1.5"><MessageSquare className="h-3 w-3" /> {task.comments}</span>
          <span className="flex items-center gap-1.5"><Paperclip className="h-3 w-3" /> {task.files}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className={cn(
            "px-2 py-0.5 rounded-[3px] text-[8px] font-black",
            task.priority === 'High' ? "text-rose-500 bg-rose-500/10" : 
            task.priority === 'Medium' ? "text-teal-600 bg-teal-600/10" : "text-slate-400 bg-slate-400/10"
          )}>
            {task.priority}
          </div>
          <div className="h-6 w-6 rounded-full border border-white dark:border-slate-800 overflow-hidden shadow-sm">
             <img 
               src={users.find(u => u.id === task.assigneeId)?.avatar || users[0].avatar} 
               alt="Assignee" 
               className="h-full w-full object-cover"
             />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const TaskDetailModal = ({ 
  task, 
  isOpen, 
  onClose, 
  onUpdateTask, 
  onToggleSubtask, 
  onAddSubtask, 
  users 
}: { 
  task: Task | null; 
  isOpen: boolean; 
  onClose: () => void; 
  onUpdateTask: (t: Task) => void; 
  onToggleSubtask: (taskId: string, subtaskId: string) => void; 
  onAddSubtask: (taskId: string) => void; 
  users: User[]; 
}) => {
  if (!task) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white dark:bg-[#1e2227] rounded-lg shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh] overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
               <div className="flex items-center gap-4">
                  <div className={cn("px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider", task.priority === 'High' ? "text-rose-500 bg-rose-500/10" : task.priority === 'Medium' ? "text-teal-600 bg-teal-600/10" : "text-slate-400 bg-slate-400/10")}>
                    {task.priority} Priority
                  </div>
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest"><CalendarDays className="h-3.5 w-3.5" /> {task.date}</div>
               </div>
               <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
               <div className="space-y-10">
                  <div className="space-y-3">
                     <h2 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">{task.title}</h2>
                     <div className="flex gap-2">
                        {task.tags.map(tag => <span key={tag} className="text-[10px] font-bold text-teal-600 dark:text-teal-400 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/20">{tag}</span>)}
                     </div>
                  </div>
                  <div className="space-y-4">
                     <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-sm"><AlignLeft className="h-4 w-4 text-teal-500" /> Description</div>
                     <textarea 
                       className="w-full bg-slate-50/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 text-sm text-slate-600 dark:text-slate-400 focus:outline-none focus:ring-1 focus:ring-teal-500/50 min-h-[120px]"
                       value={task.description} onChange={(e) => onUpdateTask({ ...task, description: e.target.value })}
                     />
                  </div>
                  <div className="space-y-4">
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5 text-slate-900 dark:text-white font-bold text-sm"><ListTodo className="h-4 w-4 text-teal-500" /> Sub-tasks</div>
                        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{task.subtasks.filter(st => st.completed).length} / {task.subtasks.length} Completed</span>
                     </div>
                     <div className="space-y-2">
                        {task.subtasks.map(st => (
                          <div key={st.id} className="flex items-center gap-3 p-3 bg-white dark:bg-[#252a30] border border-slate-100 dark:border-slate-800 rounded-xl">
                            <div onClick={() => onToggleSubtask(task.id, st.id)} className={cn("h-5 w-5 rounded-md border-2 flex items-center justify-center transition-all cursor-pointer", st.completed ? "bg-teal-500 border-teal-500 shadow-lg shadow-teal-500/20" : "border-slate-200 dark:border-slate-700 bg-transparent")}>
                               {st.completed && <CheckCircle2 className="h-3.5 w-3.5 text-white" />}
                            </div>
                            <input type="text" value={st.title} onChange={(e) => {
                              const updatedSubtasks = task.subtasks.map(s => s.id === st.id ? { ...s, title: e.target.value } : s);
                              onUpdateTask({ ...task, subtasks: updatedSubtasks });
                            }} className={cn("text-sm bg-transparent border-none focus:ring-0 p-0 flex-1 transition-all", st.completed ? "text-slate-400 line-through" : "text-slate-700 dark:text-slate-300")} />
                          </div>
                        ))}
                        <button onClick={() => onAddSubtask(task.id)} className="w-full p-3 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-400 hover:text-teal-600 hover:border-teal-500/40 hover:bg-teal-500/5 transition-all flex items-center justify-center gap-2 mt-2"><Plus className="h-3.5 w-3.5" /> Add an item</button>
                     </div>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const ColumnSettingsModal = ({ 
  column, 
  isOpen, 
  onUpdateColumn, 
  onClose 
}: { 
  column: Column | null; 
  isOpen: boolean; 
  onUpdateColumn: (c: Column) => void; 
  onClose: () => void; 
}) => {
  if (!column) return null;
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-110 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white dark:bg-[#1e2227] rounded-lg shadow-2xl border border-slate-200 dark:border-slate-800 p-8"
          >
            <div className="flex items-center justify-between mb-8">
               <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-teal-500/10 flex items-center justify-center"><Settings2 className="h-5 w-5 text-teal-500" /></div>
                  <div><h3 className="text-lg font-bold text-slate-900 dark:text-white leading-none mb-1">Column Settings</h3><p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{column.title}</p></div>
               </div>
               <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-8">
               <div className="space-y-4">
                  <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Accent Color</span>
                  <div className="flex flex-wrap gap-3">
                     {['#14b8a6', '#3b82f6', '#ef4444', '#f59e0b', '#8b5cf6', '#ec4899', '#22c55e', '#94a3b8'].map(c => (
                        <button key={c} onClick={() => onUpdateColumn({ ...column, color: c })} className={cn("h-8 w-8 rounded-full border-2 transition-all", column.color === c ? "border-teal-500 scale-125 shadow-lg" : "border-transparent hover:scale-110")} style={{ backgroundColor: c }} />
                     ))}
                  </div>
               </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between"><span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">WIP Limit</span><span className="text-xs font-bold text-teal-500">{column.limit === 0 ? 'No Limit' : column.limit}</span></div>
                  <input type="range" min="0" max="20" step="1" value={column.limit} onChange={(e) => onUpdateColumn({ ...column, limit: parseInt(e.target.value) })} className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full appearance-none cursor-pointer accent-teal-500" />
               </div>
               <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Slim View</span>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400">Collapse column to save space</p>
                    </div>
                    <button 
                      onClick={() => onUpdateColumn({ ...column, isCollapsed: !column.isCollapsed })}
                      className={cn("w-10 h-5 rounded-full relative transition-colors", column.isCollapsed ? "bg-teal-500" : "bg-slate-200 dark:bg-slate-800")}
                    >
                      <motion.div 
                        initial={false}
                        animate={{ x: column.isCollapsed ? 20 : 0 }}
                        className="absolute top-1 left-1 w-3 h-3 rounded-full bg-white shadow-sm"
                      />
                    </button>
                  </div>
               </div>
               <Button fullWidth color="teal" onClick={onClose}>Done</Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// --- Column Item Component ---
interface ColumnItemProps {
  column: Column;
  tasks: Task[];
  searchQuery: string;
  priorityFilter: string;
  assigneeFilter: string;
  activeColumnMenu: string | null;
  setActiveColumnMenu: (id: string | null) => void;
  isAddingTask: string | null;
  setIsAddingTask: (id: string | null) => void;
  draggingOverColumn: string | null;
  handleDragOverColumn: (e: React.DragEvent, id: string) => void;
  handleDragLeaveColumn: () => void;
  handleDrop: (e: React.DragEvent, id: string) => void;
  updateColumn: (col: Column) => void;
  deleteColumn: (id: string) => void;
  renameColumn: (id: string, newTitle: string) => void;
  deleteTask: (id: string) => void;
  openTaskDetail: (task: Task) => void;
  handleDragStart: (e: React.DragEvent, id: string) => void;
  handleTaskDrop: (e: React.DragEvent, taskId: string, position: 'top' | 'bottom') => void;
  getSubtaskProgress: (task: Task) => number;
  users: User[];
  renamingColumnId: string | null;
  setRenamingColumnId: (id: string | null) => void;
  deletingColumnId: string | null;
  setDeletingColumnId: (id: string | null) => void;
  setColumnSettingsId: (id: string | null) => void;
  addTask: (colId: string, title?: string, priority?: Priority, assigneeId?: string) => void;
  newTaskTitle: string;
  setNewTaskTitle: (val: string) => void;
  newTaskPriority: Priority;
  setNewTaskPriority: (p: Priority) => void;
  newTaskAssigneeId: string;
  setNewTaskAssigneeId: (id: string) => void;
}

const ColumnItem = ({
  column, tasks, searchQuery, priorityFilter, assigneeFilter,
  activeColumnMenu, setActiveColumnMenu, isAddingTask, setIsAddingTask,
  draggingOverColumn, handleDragOverColumn, handleDragLeaveColumn, handleDrop,
  updateColumn, deleteColumn, renameColumn, deleteTask, openTaskDetail,
  handleDragStart, handleTaskDrop, getSubtaskProgress, users,
  renamingColumnId, setRenamingColumnId, deletingColumnId, setDeletingColumnId,
  setColumnSettingsId, addTask, newTaskTitle, setNewTaskTitle,
  newTaskPriority, setNewTaskPriority, newTaskAssigneeId, setNewTaskAssigneeId
}: ColumnItemProps) => {
  const dragControls = useDragControls();
  const columnTasks = tasks.filter(t => t.columnId === column.id).filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesPriority = priorityFilter === 'All' || t.priority === priorityFilter;
    const matchesAssignee = assigneeFilter === 'All' || t.assigneeId === assigneeFilter;
    return matchesSearch && matchesPriority && matchesAssignee;
  });

  return (
    <Reorder.Item 
      key={column.id}
      value={column} dragListener={false} dragControls={dragControls}
      className={cn("shrink-0 h-full", column.isCollapsed ? "w-16" : "w-72 md:w-80")}
      onDragOver={(e) => handleDragOverColumn(e, column.id)} onDragLeave={handleDragLeaveColumn} onDrop={(e) => handleDrop(e, column.id)}
    >
      <motion.div 
        variants={premiumVariants.fadeInUp} initial="initial" animate="animate"
        className={cn(
          "bg-slate-50/50 dark:bg-slate-900/40 rounded-xl border flex flex-col h-full shadow-sm hover:shadow-md relative", 
          (activeColumnMenu === column.id || isAddingTask === column.id) ? "z-60" : "z-10", 
          draggingOverColumn === column.id ? "border-teal-500 bg-teal-500/5 shadow-[0_0_20px_rgba(20,184,166,0.15)] scale-[1.01]" : "border-slate-200 dark:border-slate-800"
        )}
        style={!column.isCollapsed ? { borderTop: `3px solid ${column.color}` } : {}}
      >
        <div className={cn("flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-white/2", column.isCollapsed && "flex-col gap-4 py-8 px-2 h-full")}>
          <div className={cn("flex items-center gap-3 active:cursor-grabbing group min-w-0 select-none", column.isCollapsed && "flex-col", !column.isCollapsed && "cursor-grab")} onPointerDown={(e) => dragControls.start(e)}>
            <GripVertical className={cn("h-4 w-4 text-slate-300 dark:text-slate-700 opacity-20 group-hover:opacity-100 transition-opacity shrink-0", column.isCollapsed && "rotate-90")} />
            {!column.isCollapsed && <div className="h-2 w-2 rounded-full shadow-[0_0_8px_rgba(20,184,166,0.4)] shrink-0" style={{ backgroundColor: column.color }} />}
            <h3 className={cn("text-[11px] font-black text-slate-800 dark:text-slate-200 uppercase tracking-widest truncate", column.isCollapsed && "[writing-mode:vertical-lr] rotate-180 my-4")}>{column.title}</h3>
            {!column.isCollapsed && <div className={cn("text-[10px] font-black px-2 py-0.5 rounded-full border transition-colors shrink-0", column.limit > 0 && columnTasks.length > column.limit ? "text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20" : "text-teal-600 dark:text-teal-400 bg-teal-500/10 border-teal-500/20")}>{columnTasks.length}{column.limit > 0 && ` / ${column.limit}`}</div>}
          </div>
          <div className={cn("flex items-center gap-1 relative", column.isCollapsed && "flex-col")}>
            {column.isCollapsed && <button onClick={() => updateColumn({ ...column, isCollapsed: false })} className="h-7 w-7 flex items-center justify-center rounded-md bg-slate-100 dark:bg-slate-800 text-slate-400 hover:bg-teal-500 hover:text-white mb-2 transition-all"><Maximize2 className="h-4 w-4" /></button>}
            {!column.isCollapsed && <Button variant="ghost" color="slate" size="xs" icon={Plus} className="h-7 w-7 p-0" onClick={() => setIsAddingTask(column.id)} />}
            {!column.isCollapsed && <button onClick={() => setActiveColumnMenu(activeColumnMenu === column.id ? null : column.id)} className={cn("text-slate-300 hover:text-teal-500 p-1 rounded-md", activeColumnMenu === column.id && "text-teal-500 bg-teal-500/5")}><MoreHorizontal className="h-4 w-4" /></button>}
            <AnimatePresence>
              {activeColumnMenu === column.id && (
                <>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveColumnMenu(null)} className="fixed inset-0 z-40" />
                  <motion.div initial={{ opacity: 0, scale: 0.95, y: -10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -10 }} className={cn("absolute mt-2 w-56 bg-white dark:bg-[#1e2227] border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl z-100 overflow-hidden", column.isCollapsed ? "left-1/2 -translate-x-1/2 top-full" : "right-0 top-full")}>
                    {deletingColumnId === column.id ? (
                      <div className="p-4 space-y-4 text-left"><div className="space-y-1"><h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Delete Column?</h4><p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">Permanent removal of "{column.title}" and its tasks.</p></div><div className="flex gap-2"><Button color="rose" size="xs" fullWidth onClick={() => deleteColumn(column.id)}>Delete</Button><Button variant="ghost" color="slate" size="xs" fullWidth onClick={() => setDeletingColumnId(null)}>Cancel</Button></div></div>
                    ) : renamingColumnId === column.id ? (
                      <div className="p-4 space-y-3 text-left"><h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Rename Column</h4><input autoFocus defaultValue={column.title} onKeyDown={(e) => { if (e.key === 'Enter' && (e.target as HTMLInputElement).value.trim() !== '') { renameColumn(column.id, (e.target as HTMLInputElement).value); setRenamingColumnId(null); setActiveColumnMenu(null); } if (e.key === 'Escape') setRenamingColumnId(null); }} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg py-2 px-3 text-xs" /><div className="flex gap-2"><Button color="teal" size="xs" fullWidth onClick={(e) => { const input = e.currentTarget.parentElement?.previousElementSibling as HTMLInputElement; if (input.value.trim() !== '') { renameColumn(column.id, input.value); setRenamingColumnId(null); setActiveColumnMenu(null); } }}>Save</Button><Button variant="ghost" color="slate" size="xs" fullWidth onClick={() => setRenamingColumnId(null)}>Cancel</Button></div></div>
                    ) : (
                      <div className="p-2 space-y-1 text-left">
                        <button onClick={() => setRenamingColumnId(column.id)} className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg"><Edit2 className="h-3.5 w-3.5" /> Rename</button>
                        <button onClick={() => { setColumnSettingsId(column.id); setActiveColumnMenu(null); }} className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg"><Settings2 className="h-3.5 w-3.5" /> Settings</button>
                        <div className="h-px bg-slate-100 dark:bg-slate-800 my-1 mx-2" /><button onClick={() => setDeletingColumnId(column.id)} className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-rose-500 hover:bg-rose-500/5 rounded-lg"><Trash2 className="h-3.5 w-3.5" /> Delete</button>
                      </div>
                    )}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>

        {!column.isCollapsed && (
          <motion.div variants={premiumVariants.staggeredContainer} initial="initial" animate="animate" className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3 min-h-[150px]">
             <AnimatePresence mode="popLayout" initial={false}>
                {columnTasks.length === 0 && !isAddingTask ? <EmptyColumn onAddTask={() => setIsAddingTask(column.id)} /> : columnTasks.map(task => <motion.div key={task.id} variants={premiumVariants.fadeInUp} layout><TaskCard task={task} onDelete={deleteTask} onOpenDetail={openTaskDetail} onDragStart={handleDragStart} onTaskDrop={handleTaskDrop} getSubtaskProgress={getSubtaskProgress} users={users} searchQuery={searchQuery} /></motion.div>)}
             </AnimatePresence>
             <AnimatePresence>
                {isAddingTask === column.id && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="bg-white dark:bg-[#1e2227] p-6 rounded-xl border border-teal-500/30 shadow-2xl space-y-5">
                    <textarea autoFocus value={newTaskTitle} onChange={(e) => setNewTaskTitle(e.target.value)} placeholder="Describe the task..." className="w-full bg-slate-50 dark:bg-slate-900 border rounded-lg py-3 px-4 text-sm focus:ring-1 focus:ring-teal-500 outline-none" rows={3} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); addTask(column.id); } if (e.key === 'Escape') setIsAddingTask(null); }} />
                    <div className="flex gap-2">{(['Low', 'Medium', 'High'] as Priority[]).map(p => <button key={p} onClick={() => setNewTaskPriority(p)} className={cn("px-3 py-1.5 rounded text-[9px] font-black uppercase border transition-all", newTaskPriority === p ? "bg-teal-500 border-teal-500 text-white" : "border-slate-200 dark:border-slate-800 text-slate-400 hover:border-teal-500/30")}>{p}</button>)}</div>
                    <div className="flex gap-2">{users.map(u => <button key={u.id} onClick={() => setNewTaskAssigneeId(u.id)} className={cn("h-8 w-8 rounded-full border-2 transition-all", newTaskAssigneeId === u.id ? "border-teal-500 scale-110" : "border-transparent opacity-40 hover:opacity-100")}><img src={u.avatar} alt={u.name} className="h-full w-full object-cover rounded-full" /></button>)}</div>
                    <div className="flex gap-2"><Button color="teal" fullWidth size="sm" onClick={() => addTask(column.id)}>Add</Button><Button variant="ghost" color="slate" fullWidth size="sm" onClick={() => setIsAddingTask(null)}>Cancel</Button></div>
                  </motion.div>
                )}
             </AnimatePresence>
          </motion.div>
        )}
      </motion.div>
    </Reorder.Item>
  );
};

export default function KanbanPage() {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [isAddingTask, setIsAddingTask] = useState<string | null>(null);
  const [isAddingColumn, setIsAddingColumn] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<Priority>('Medium');
  const [newTaskAssigneeId, setNewTaskAssigneeId] = useState<string>(users[0].id);
  const [newColumnTitle, setNewColumnTitle] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [activeColumnMenu, setActiveColumnMenu] = useState<string | null>(null);
  const [columnSettingsId, setColumnSettingsId] = useState<string | null>(null);
  const [renamingColumnId, setRenamingColumnId] = useState<string | null>(null);
  const [deletingColumnId, setDeletingColumnId] = useState<string | null>(null);
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);
  const [draggingOverColumn, setDraggingOverColumn] = useState<string | null>(null);
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [assigneeFilter, setAssigneeFilter] = useState<string>('All');

  const handleDragStart = (e: React.DragEvent, taskId: string) => { e.dataTransfer.setData("taskId", taskId); e.dataTransfer.effectAllowed = "move"; };
  const handleDragOverColumn = (e: React.DragEvent, colId: string) => { e.preventDefault(); e.dataTransfer.dropEffect = "move"; if (draggingOverColumn !== colId) setDraggingOverColumn(colId); };
  const handleDragLeaveColumn = () => setDraggingOverColumn(null);
  const handleDrop = (e: React.DragEvent, colId: string) => { e.preventDefault(); setDraggingOverColumn(null); const taskId = e.dataTransfer.getData("taskId"); setTasks(prev => { const task = prev.find(t => t.id === taskId); if (!task || task.columnId === colId) return prev; const otherTasks = prev.filter(t => t.id !== taskId); return [...otherTasks, { ...task, columnId: colId }]; }); };
  const handleTaskDrop = (e: React.DragEvent, targetTaskId: string, position: 'top' | 'bottom') => { e.preventDefault(); const draggedTaskId = e.dataTransfer.getData("taskId"); if (draggedTaskId === targetTaskId) return; setTasks(prev => { const draggedIdx = prev.findIndex(t => t.id === draggedTaskId); const targetIdx = prev.findIndex(t => t.id === targetTaskId); if (draggedIdx === -1 || targetIdx === -1) return prev; const newTasks = [...prev]; const [draggedTask] = newTasks.splice(draggedIdx, 1); const targetIdxInNew = newTasks.findIndex(t => t.id === targetTaskId); const insertAt = position === 'top' ? targetIdxInNew : targetIdxInNew + 1; newTasks.splice(insertAt, 0, { ...draggedTask, columnId: prev[targetIdx].columnId }); return newTasks; }); };
  const addTask = (columnId: string) => { if (!newTaskTitle.trim()) return; const newTask: Task = { id: Math.random().toString(36).substr(2, 9), title: newTaskTitle, description: '', columnId, priority: newTaskPriority, assigneeId: newTaskAssigneeId, tags: ['Task'], subtasks: [], comments: 0, files: 0, date: 'Today' }; setTasks([...tasks, newTask]); setNewTaskTitle(''); setIsAddingTask(null); };
  const addColumn = () => { if (!newColumnTitle.trim()) return; setColumns([...columns, { id: Date.now().toString(), title: newColumnTitle, color: '#94a3b8', limit: 0, isCollapsed: false }]); setNewColumnTitle(''); setIsAddingColumn(false); };
  const deleteTask = (id: string) => setTasks(prev => prev.filter(t => t.id !== id));
  const deleteColumn = (id: string) => { setColumns(prev => prev.filter(c => c.id !== id)); setTasks(prev => prev.filter(t => t.columnId !== id)); setActiveColumnMenu(null); };
  const renameColumn = (id: string, title: string) => setColumns(prev => prev.map(c => c.id === id ? { ...c, title } : c));
  const updateColumn = (updatedCol: Column) => setColumns(prev => prev.map(c => c.id === updatedCol.id ? updatedCol : c));
  const openTaskDetail = (task: Task) => { setSelectedTask(task); setIsTaskModalOpen(true); };
  const updateTask = (updatedTask: Task) => { setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t)); setSelectedTask(updatedTask); };
  const toggleSubtask = (taskId: string, subtaskId: string) => { const task = tasks.find(t => t.id === taskId); if (!task) return; const updatedSubtasks = task.subtasks.map(st => st.id === subtaskId ? { ...st, completed: !st.completed } : st); updateTask({ ...task, subtasks: updatedSubtasks }); };
  const addSubtask = (taskId: string) => { const task = tasks.find(t => t.id === taskId); if (!task) return; updateTask({ ...task, subtasks: [...task.subtasks, { id: Math.random().toString(36).substr(2, 9), title: 'New sub-task', completed: false }] }); };
  const getSubtaskProgress = (task: Task) => { if (task.subtasks.length === 0) return 0; return Math.round((task.subtasks.filter(st => st.completed).length / task.subtasks.length) * 100); };

  return (
    <div className="flex flex-col h-full w-full overflow-hidden">
      <div className="shrink-0 mb-6 px-1">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <PageHeader title="Kanban Board" breadcrumbs={["Zenith", "Apps", "Kanban"]} />
          <div className="flex items-center gap-3">
             <div className="relative hidden xl:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input type="text" placeholder="Search board..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="bg-white dark:bg-[#1e2227] border border-slate-200 dark:border-slate-800 rounded py-1.5 pl-9 pr-4 text-sm outline-none focus:ring-1 focus:ring-teal-500 w-64" />
             </div>
             <Button variant="outline" color={priorityFilter !== 'All' || assigneeFilter !== 'All' ? "teal" : "slate"} size="sm" icon={Filter} onClick={() => setIsFilterMenuOpen(!isFilterMenuOpen)}>Filters</Button>
             <Button variant="solid" color="teal" size="sm" icon={Plus} onClick={() => setIsAddingTask(columns[0]?.id)}>New Task</Button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto kanban-scrollbar mb-4 pt-2">
        <div className="flex gap-6 h-full items-start px-1 min-w-max">
          <Reorder.Group axis="x" values={columns} onReorder={setColumns} className="flex gap-6 h-full items-start">
            {columns.map(column => (
              <ColumnItem 
                key={column.id} column={column} tasks={tasks} searchQuery={searchQuery} priorityFilter={priorityFilter} assigneeFilter={assigneeFilter}
                activeColumnMenu={activeColumnMenu} setActiveColumnMenu={setActiveColumnMenu} isAddingTask={isAddingTask} setIsAddingTask={setIsAddingTask}
                draggingOverColumn={draggingOverColumn} handleDragOverColumn={handleDragOverColumn} handleDragLeaveColumn={handleDragLeaveColumn} handleDrop={handleDrop}
                updateColumn={updateColumn} deleteColumn={deleteColumn} renameColumn={renameColumn} deleteTask={deleteTask} openTaskDetail={openTaskDetail}
                handleDragStart={handleDragStart} handleTaskDrop={handleTaskDrop} getSubtaskProgress={getSubtaskProgress} users={users}
                renamingColumnId={renamingColumnId} setRenamingColumnId={setRenamingColumnId} deletingColumnId={deletingColumnId} setDeletingColumnId={setDeletingColumnId}
                setColumnSettingsId={setColumnSettingsId} addTask={addTask} newTaskTitle={newTaskTitle} setNewTaskTitle={setNewTaskTitle}
                newTaskPriority={newTaskPriority} setNewTaskPriority={setNewTaskPriority} newTaskAssigneeId={newTaskAssigneeId} setNewTaskAssigneeId={setNewTaskAssigneeId}
              />
            ))}
          </Reorder.Group>

          <div className="w-72 md:w-80 shrink-0 h-full">
             {isAddingColumn ? (
               <div className="bg-white dark:bg-[#1e2227] p-8 rounded-lg border border-teal-500/30 shadow-2xl">
                 <h3 className="text-[11px] font-bold text-teal-600 uppercase tracking-widest mb-6">New Column</h3>
                 <input autoFocus type="text" value={newColumnTitle} onChange={(e) => setNewColumnTitle(e.target.value)} placeholder="Column name..." className="w-full bg-slate-50 dark:bg-slate-900 border rounded py-3 px-4 text-sm mb-6 outline-none" />
                 <div className="flex gap-2"><Button color="teal" fullWidth size="sm" onClick={addColumn}>Create</Button><Button variant="ghost" color="slate" fullWidth size="sm" onClick={() => setIsAddingColumn(false)}>Cancel</Button></div>
               </div>
             ) : (
               <button onClick={() => setIsAddingColumn(true)} className="w-full h-full min-h-[400px] border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-lg flex flex-col items-center justify-center gap-3 text-slate-400 hover:text-teal-600 hover:border-teal-500/50 transition-all"><div className="h-12 w-12 rounded-full border flex items-center justify-center bg-white/50 dark:bg-slate-800/50"><Plus className="h-6 w-6" /></div><span className="text-[11px] font-bold uppercase tracking-widest">Add New Column</span></button>
             )}
          </div>
        </div>
      </div>

      <TaskDetailModal task={selectedTask} isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} onUpdateTask={updateTask} onToggleSubtask={toggleSubtask} onAddSubtask={addSubtask} users={users} />
      <ColumnSettingsModal column={columns.find(c => c.id === columnSettingsId) || null} isOpen={!!columnSettingsId} onClose={() => setColumnSettingsId(null)} onUpdateColumn={updateColumn} />
    </div>
  );
}
