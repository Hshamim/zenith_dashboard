"use client";

import React, { useEffect, useMemo, useRef, useState, useTransition } from 'react';
import PageHeader from '@/components/PageHeader';
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Clock,
  MessageSquare,
  Paperclip,
  Trash2,
  CalendarDays,
  CheckSquare,
  Edit2,
  Settings2,
  ChevronsLeft,
  ChevronsRight,
  SlidersHorizontal,
  Eye,
  EyeOff,
  ArrowUpDown,
} from 'lucide-react';
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MeasuringStrategy,
  PointerSensor,
  TouchSensor,
  closestCenter,
  pointerWithin,
  rectIntersection,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  type UniqueIdentifier,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  horizontalListSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import IconButton from '@/components/ui/IconButton';
import Input from '@/components/ui/Input';
import SegmentedControl from '@/components/ui/SegmentedControl';
import { AuthUser } from '@/lib/auth';
import { Priority } from '@prisma/client';
import {
  updateColumnsOrder,
  createTask,
  saveTaskPositions,
  deleteTask,
  createColumn,
  deleteColumn,
  toggleColumnCollapse,
  updateColumn,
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
  subtasks: unknown;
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

// --- Settings persistence (per viewer, browser only) ---
const settingsKey = (userId: string) => `zenith_kanban_settings_${userId}`;

function loadSettings(userId: string): BoardSettings {
  try {
    const stored = localStorage.getItem(settingsKey(userId));
    if (stored) return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
  } catch {}
  return DEFAULT_SETTINGS;
}

function saveSettings(userId: string, settings: BoardSettings) {
  try {
    localStorage.setItem(settingsKey(userId), JSON.stringify(settings));
  } catch {}
}

// --- Drag ids: columns and tasks share one DndContext, so ids are namespaced ---
const colDndId = (id: string) => `col:${id}`;
const taskDndId = (id: string) => `task:${id}`;
const isColDndId = (id: UniqueIdentifier) => String(id).startsWith('col:');
const isTaskDndId = (id: UniqueIdentifier) => String(id).startsWith('task:');
const rawId = (id: UniqueIdentifier) => String(id).replace(/^(col|task):/, '');

// --- Visual tokens ---
/** Column colour → status glyph colour (text-* so the SVG can use currentColor). */
const COLUMN_TONE: Record<string, string> = {
  teal: 'text-teal-500',
  blue: 'text-blue-500',
  indigo: 'text-indigo-500',
  rose: 'text-rose-500',
  amber: 'text-amber-500',
  emerald: 'text-emerald-500',
  slate: 'text-slate-400',
};
const toneOf = (c: string) => COLUMN_TONE[c] || COLUMN_TONE.teal;

type StatusKind = 'backlog' | 'todo' | 'progress' | 'review' | 'done';
/** Columns are user-named, so infer the workflow stage from the name for the status glyph. */
function statusKindOf(title: string): StatusKind {
  const t = title.toLowerCase();
  if (/done|complete|shipped|closed|finished/.test(t)) return 'done';
  if (/review|qa|test|verify|approval/.test(t)) return 'review';
  if (/progress|doing|active|working|wip|dev/.test(t)) return 'progress';
  if (/backlog|icebox|later|idea/.test(t)) return 'backlog';
  return 'todo';
}

/** Small workflow-stage glyph (empty → half → three-quarter → check), drawn in currentColor. */
const StatusIcon = ({ kind, className }: { kind: StatusKind; className?: string }) => (
  <svg viewBox="0 0 14 14" aria-hidden className={cn("h-3.5 w-3.5 shrink-0", className)}>
    {kind === 'backlog' && <circle cx="7" cy="7" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="1.6 1.9" />}
    {kind === 'todo' && <circle cx="7" cy="7" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />}
    {(kind === 'progress' || kind === 'review') && (
      <>
        <circle cx="7" cy="7" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path
          d={kind === 'progress' ? 'M7 3.5 A3.5 3.5 0 0 1 7 10.5 Z' : 'M7 3.5 A3.5 3.5 0 1 1 3.5 7 L7 7 Z'}
          fill="currentColor"
        />
      </>
    )}
    {kind === 'done' && (
      <>
        <circle cx="7" cy="7" r="6.25" fill="currentColor" />
        <path d="M4.4 7.2 6.2 9 9.7 5.3" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    )}
  </svg>
);

/**
 * Label colours: a label always gets the same colour (hash of its name), so a board
 * can be scanned by colour. Calm by design: neutral chip, coloured dot.
 */
const LABEL_DOTS = [
  'bg-rose-500', 'bg-amber-500', 'bg-emerald-500', 'bg-sky-500',
  'bg-violet-500', 'bg-pink-500', 'bg-teal-500', 'bg-orange-500',
];
function labelDot(label: string) {
  let h = 0;
  for (const ch of label.toLowerCase()) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return LABEL_DOTS[h % LABEL_DOTS.length];
}

const PRIORITY_RANK: Record<string, number> = { High: 0, Medium: 1, Low: 2 };

/** Signal-bar priority glyph: 1–3 filled bars; High is the only coloured state. */
const PriorityIcon = ({ priority }: { priority: string }) => {
  const level = priority === 'High' ? 3 : priority === 'Low' ? 1 : 2;
  const on = priority === 'High' ? 'fill-orange-500' : 'fill-slate-600 dark:fill-slate-300';
  return (
    <svg viewBox="0 0 12 12" aria-hidden className="h-3 w-3">
      {[0, 1, 2].map(i => (
        <rect key={i} x={1 + i * 3.75} y={8 - i * 3} width="2.5" height={3 + i * 3} rx="0.75"
          className={i < level ? on : 'fill-slate-300 dark:fill-slate-600'} />
      ))}
    </svg>
  );
};

/** Due-date urgency from the stored free-text date ("Today", "Tomorrow", "Yesterday" or a parseable date). */
function dueTone(date: string): 'overdue' | 'today' | 'normal' {
  const d = date.trim().toLowerCase();
  if (d === 'today') return 'today';
  if (d === 'yesterday' || d === 'overdue') return 'overdue';
  const parsed = Date.parse(date);
  if (!Number.isNaN(parsed)) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const day = new Date(parsed); day.setHours(0, 0, 0, 0);
    if (day < today) return 'overdue';
    if (day.getTime() === today.getTime()) return 'today';
  }
  return 'normal';
}

/** Accepts the loosely-typed `subtasks` JSON and returns done/total, or null if there are none. */
function subtaskProgress(subtasks: unknown): { done: number; total: number } | null {
  if (!Array.isArray(subtasks) || subtasks.length === 0) return null;
  type Sub = { completed?: boolean; done?: boolean; isCompleted?: boolean } | null;
  const done = (subtasks as Sub[]).filter(s => s?.completed || s?.done || s?.isCompleted).length;
  return { done, total: subtasks.length };
}

// --- Small pieces ---
const TextHighlight = ({ text, highlight }: { text: string; highlight: string }) => {
  if (!highlight.trim()) return <>{text}</>;
  const escaped = highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === highlight.toLowerCase() ? (
          <mark key={i} className="bg-teal-500/20 text-teal-800 dark:text-teal-300 rounded-sm px-0.5">{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
};

// --- Board Settings Popover ---
const BoardSettingsPopover = ({ settings, onChange, isOpen, onToggle }: {
  settings: BoardSettings;
  onChange: (s: BoardSettings) => void;
  isOpen: boolean;
  onToggle: () => void;
}) => (
  <div className="relative">
    <Button
      onClick={onToggle}
      size="sm"
      variant={isOpen ? 'soft' : 'outline'}
      color={isOpen ? 'teal' : 'slate'}
      icon={SlidersHorizontal}
      aria-expanded={isOpen}
    >
      Board settings
    </Button>

    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-2xl z-30 overflow-hidden"
        >
          <div className="p-4 border-b border-slate-100 dark:border-slate-800">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Settings2 className="h-3 w-3" /> View preferences
            </h4>
          </div>

          <div className="p-4 space-y-5">
            <div className="space-y-2.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Card density</label>
              <SegmentedControl<CardDensity>
                label="Card density"
                fullWidth
                value={settings.cardDensity}
                onChange={d => onChange({ ...settings, cardDensity: d })}
                options={[
                  { value: 'compact', label: 'Compact' },
                  { value: 'default', label: 'Default' },
                  { value: 'comfortable', label: 'Comfortable' },
                ]}
              />
            </div>

            <div className="space-y-2.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <ArrowUpDown className="h-3 w-3" /> Sort order
              </label>
              <SegmentedControl<BoardSettings['sortBy']>
                label="Sort order"
                fullWidth
                value={settings.sortBy}
                onChange={v => onChange({ ...settings, sortBy: v })}
                options={[
                  { value: 'manual', label: 'Manual' },
                  { value: 'priority', label: 'Priority' },
                  { value: 'date', label: 'Newest' },
                ]}
              />
              {settings.sortBy !== 'manual' && (
                <p className="text-xs text-slate-500">Cards can only be dragged in Manual order.</p>
              )}
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-md border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                {settings.showLabels ? <Eye className="h-4 w-4 text-teal-500" /> : <EyeOff className="h-4 w-4 text-slate-400" />}
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Show labels</span>
              </div>
              <button
                role="switch"
                aria-checked={settings.showLabels}
                aria-label="Show labels"
                onClick={() => onChange({ ...settings, showLabels: !settings.showLabels })}
                className={cn(
                  "w-10 h-6 rounded-full transition-colors relative",
                  settings.showLabels ? "bg-teal-500" : "bg-slate-300 dark:bg-slate-700"
                )}
              >
                <span className={cn(
                  "absolute top-1 h-4 w-4 bg-white rounded-full transition-all shadow-sm",
                  settings.showLabels ? "left-5" : "left-1"
                )} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

// --- Task card (presentational; used in the list and in the drag overlay) ---
interface TaskCardViewProps {
  task: Task;
  assignee?: User;
  density: CardDensity;
  showLabels: boolean;
  searchQuery: string;
  overlay?: boolean;
  onDelete?: (id: string) => void;
}

/** Quiet metadata chip used for priority, labels and due date. */
const MetaChip = ({ children, className, title }: { children: React.ReactNode; className?: string; title?: string }) => (
  <span
    title={title}
    className={cn(
      "inline-flex items-center gap-1 h-5 px-1.5 rounded-md border text-[11px] font-medium leading-none whitespace-nowrap",
      "border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300",
      className
    )}
  >
    {children}
  </span>
);

const TaskCardView = ({ task, assignee, density, showLabels, searchQuery, overlay, onDelete }: TaskCardViewProps) => {
  const labels = (task.tags || '').split(',').map(t => t.trim()).filter(Boolean);
  const progress = subtaskProgress(task.subtasks);
  const tone = task.date ? dueTone(task.date) : 'normal';
  const compact = density === 'compact';
  const showDescription = density === 'comfortable' && !!task.description;

  return (
    <div
      className={cn(
        "group relative rounded-lg border bg-white dark:bg-[#24282d]",
        "border-slate-200/90 dark:border-white/[0.07]",
        "shadow-[0_1px_2px_rgba(16,24,40,0.05)] transition-[box-shadow,border-color] duration-150",
        "hover:border-slate-300 hover:shadow-[0_4px_12px_-2px_rgba(16,24,40,0.10)] dark:hover:border-white/15",
        compact ? "px-2.5 py-2" : "p-3",
        overlay && "rotate-[2deg] cursor-grabbing border-slate-300 shadow-[0_12px_28px_-6px_rgba(16,24,40,0.25)]"
      )}
    >
      {/* Title row — title is the primary element; avatar sits top-right */}
      <div className="flex items-start gap-2">
        <h4 className={cn(
          "flex-1 min-w-0 font-medium text-slate-900 dark:text-slate-100 break-words",
          compact ? "text-[13px] leading-[18px] line-clamp-2" : "text-sm leading-5 line-clamp-3"
        )}>
          <TextHighlight text={task.title} highlight={searchQuery} />
        </h4>
        <div className={cn("shrink-0 transition-opacity", onDelete && !overlay && "group-hover:opacity-0 group-focus-within:opacity-0")}>
          {assignee
            ? <Avatar name={assignee.name} src={assignee.avatar} className="h-5 w-5 text-[11px]" />
            : <span title="Unassigned" className="block h-5 w-5 rounded-full border border-dashed border-slate-300 dark:border-slate-600" />}
        </div>
      </div>

      {showDescription && (
        <p className="mt-1 text-xs leading-[18px] text-slate-500 dark:text-slate-400 line-clamp-2">{task.description}</p>
      )}

      {/* Meta row */}
      <div className={cn("flex flex-wrap items-center gap-1.5", compact ? "mt-1.5" : "mt-2.5")}>
        <>
          <MetaChip title={`Priority: ${task.priority}`} className="px-1">
            <PriorityIcon priority={task.priority} />
            {task.priority === 'High' && <span className="text-orange-600 dark:text-orange-400">High</span>}
          </MetaChip>

          {showLabels && !compact && labels.map(label => (
            <MetaChip key={label} title={`Label: ${label}`}>
              <span className={cn("h-1.5 w-1.5 rounded-full", labelDot(label))} />
              {label}
            </MetaChip>
          ))}

          {task.date && (
            <MetaChip
              title={`Due: ${task.date}`}
              className={cn(
                tone === 'overdue' && "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300",
                tone === 'today' && "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300"
              )}
            >
              <CalendarDays className="h-3 w-3" />
              {task.date}
            </MetaChip>
          )}
        </>

        <div className="ml-auto flex items-center gap-2.5 pl-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
          {progress && (
            <span title={`${progress.done} of ${progress.total} subtasks done`} className={cn("inline-flex items-center gap-1", progress.done === progress.total && "text-emerald-600 dark:text-emerald-400")}>
              <CheckSquare className="h-3 w-3" />{progress.done}/{progress.total}
            </span>
          )}
          {task.comments > 0 && (
            <span title={`${task.comments} comments`} className="inline-flex items-center gap-1"><MessageSquare className="h-3 w-3" />{task.comments}</span>
          )}
          {task.files > 0 && (
            <span title={`${task.files} attachments`} className="inline-flex items-center gap-1"><Paperclip className="h-3 w-3" />{task.files}</span>
          )}
        </div>
      </div>

      {onDelete && !overlay && (
        <IconButton
          icon={Trash2}
          label="Delete task"
          size="xs"
          color="rose"
          className={cn("absolute right-1.5 opacity-0 group-hover:opacity-100 focus-visible:opacity-100", compact ? "top-1" : "top-1.5")}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
        />
      )}
    </div>
  );
};

// --- Sortable wrapper around a task card ---
const SortableTask = ({
  task, assignee, density, showLabels, searchQuery, dragDisabled, onOpen, onDelete,
}: Omit<TaskCardViewProps, 'overlay'> & { dragDisabled: boolean; onOpen: (t: Task) => void }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: taskDndId(task.id),
    data: { type: 'task', columnId: task.columnId },
    disabled: dragDisabled,
  });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      {...attributes}
      {...listeners}
      aria-roledescription="Draggable task"
      aria-label={`${task.title}. Press space to pick up, or enter to open.`}
      onClick={() => onOpen(task)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') { e.preventDefault(); onOpen(task); return; }
        listeners?.onKeyDown?.(e);
      }}
      className={cn(
        "rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-teal-500/60 touch-manipulation",
        dragDisabled ? "cursor-pointer" : "cursor-grab active:cursor-grabbing",
        // Placeholder left behind while the card is being dragged
        isDragging && "relative before:absolute before:inset-0 before:rounded-lg before:border-2 before:border-dashed before:border-teal-500/50 before:bg-teal-500/5"
      )}
    >
      <div className={cn(isDragging && "invisible")}>
        <TaskCardView
          task={task}
          assignee={assignee}
          density={density}
          showLabels={showLabels}
          searchQuery={searchQuery}
          onDelete={onDelete}
        />
      </div>
    </div>
  );
};

// --- Column menu (click to open, closes on outside click / Escape) ---
const ColumnMenu = ({ onSettings, onDelete }: { onSettings: () => void; onDelete: () => void }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc); };
  }, [open]);

  const item = "w-full text-left px-3 py-2 text-sm flex items-center gap-2 rounded-md transition-colors";
  return (
    <div className="relative" ref={ref} onPointerDown={(e) => e.stopPropagation()}>
      <IconButton icon={MoreHorizontal} label="Column options" size="xs" aria-haspopup="menu" aria-expanded={open} active={open} onClick={() => setOpen(o => !o)} />
      {open && (
        <div role="menu" className="absolute right-0 top-full mt-1 w-44 p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-30">
          <button role="menuitem" onClick={() => { setOpen(false); onSettings(); }} className={cn(item, "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5")}>
            <Settings2 className="h-4 w-4 text-slate-400" /> Column settings
          </button>
          <button role="menuitem" onClick={() => { setOpen(false); onSettings(); }} className={cn(item, "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5")}>
            <Edit2 className="h-4 w-4 text-slate-400" /> Rename
          </button>
          <div className="h-px bg-slate-100 dark:bg-slate-800 my-1" />
          <button role="menuitem" onClick={() => { setOpen(false); onDelete(); }} className={cn(item, "text-rose-600 dark:text-rose-400 hover:bg-rose-500/10")}>
            <Trash2 className="h-4 w-4" /> Delete column
          </button>
        </div>
      )}
    </div>
  );
};

// --- Column (presentational) ---
interface ColumnViewProps {
  column: Column;
  visibleTasks: Task[];
  usersById: Map<string, User>;
  settings: BoardSettings;
  searchQuery: string;
  dragDisabled: boolean;
  isDropTarget?: boolean;
  overlay?: boolean;
  /** Spread onto the header so it acts as the column drag handle. */
  handleProps?: React.HTMLAttributes<HTMLDivElement>;
  onToggleCollapse?: () => void;
  onOpenSettings?: () => void;
  onDeleteColumn?: () => void;
  onOpenTask?: (t: Task) => void;
  onDeleteTask?: (id: string) => void;
  onAddTask?: (title: string) => Promise<void> | void;
}

/** Tinted, borderless lane; cards provide the contrast. */
const LANE = "rounded-xl bg-slate-100 dark:bg-white/[0.03] ring-1 ring-inset ring-slate-200/60 dark:ring-white/[0.05]";

const ColumnView = ({
  column, visibleTasks, usersById, settings, searchQuery, dragDisabled, isDropTarget, overlay, handleProps,
  onToggleCollapse, onOpenSettings, onDeleteColumn, onOpenTask, onDeleteTask, onAddTask,
}: ColumnViewProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const tone = toneOf(column.color);
  const kind = statusKindOf(column.title);
  const count = column.tasks.length;
  const overLimit = column.limit > 0 && count > column.limit;
  const atLimit = column.limit > 0 && count === column.limit;

  const submit = async () => {
    const value = title.trim();
    if (!value || !onAddTask) return;
    setTitle('');
    await onAddTask(value);
  };

  const countBadge = (
    <span
      title={column.limit > 0 ? `${count} of ${column.limit} allowed` : `${count} ${count === 1 ? 'task' : 'tasks'}`}
      className={cn(
        "text-xs font-medium tabular-nums",
        overLimit ? "text-rose-600 dark:text-rose-400" : atLimit ? "text-amber-600 dark:text-amber-400" : "text-slate-400 dark:text-slate-500"
      )}
    >
      {count}{column.limit > 0 && <span className="opacity-70"> / {column.limit}</span>}
    </span>
  );

  if (column.isCollapsed) {
    return (
      <div className={cn("flex flex-col items-center h-full w-11 py-2.5 gap-2", LANE, isDropTarget && "ring-2 ring-teal-500/50")}>
        <IconButton icon={ChevronsRight} label={`Expand ${column.title}`} size="xs" onPointerDown={(e) => e.stopPropagation()} onClick={onToggleCollapse} />
        <div {...handleProps} title="Drag to reorder column" className="flex flex-col items-center gap-2.5 flex-1 pt-1 cursor-grab active:cursor-grabbing select-none touch-none">
          <StatusIcon kind={kind} className={tone} />
          {countBadge}
          <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">{column.title}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "flex flex-col h-full w-[288px]",
      LANE,
      isDropTarget && "ring-2 ring-teal-500/50 bg-teal-50/60 dark:bg-teal-500/[0.06]",
      overlay && "rotate-[1deg] shadow-[0_16px_40px_-8px_rgba(16,24,40,0.3)] cursor-grabbing"
    )}>
      {/* Header — drag handle for reordering columns */}
      <div
        {...handleProps}
        title="Drag to reorder column"
        className="group/header flex items-center gap-2 h-11 pl-3 pr-1.5 shrink-0 cursor-grab active:cursor-grabbing select-none touch-none"
      >
        <StatusIcon kind={kind} className={tone} />
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-slate-100 truncate">{column.title}</h3>
        {countBadge}

        {!overlay && (
          <div
            className="ml-auto flex items-center opacity-0 group-hover/header:opacity-100 focus-within:opacity-100 transition-opacity [@media(hover:none)]:opacity-100"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <IconButton icon={Plus} label={`Add task to ${column.title}`} size="xs" onClick={() => setIsAdding(true)} />
            <IconButton icon={ChevronsLeft} label={`Collapse ${column.title}`} size="xs" onClick={onToggleCollapse} />
            <ColumnMenu onSettings={() => onOpenSettings?.()} onDelete={() => onDeleteColumn?.()} />
          </div>
        )}
      </div>

      {overLimit && (
        <p className="mx-2 mb-2 px-2.5 py-1.5 rounded-md bg-rose-500/10 text-xs font-medium text-rose-700 dark:text-rose-300">
          {count - column.limit} over the limit of {column.limit}
        </p>
      )}

      {/* Cards */}
      <div className="flex-1 min-h-[72px] overflow-y-auto custom-scrollbar px-2 pb-1">
        <SortableContext items={visibleTasks.map(t => taskDndId(t.id))} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-2 min-h-full pb-1">
            {visibleTasks.map(task => (
              <SortableTask
                key={task.id}
                task={task}
                assignee={task.assigneeId ? usersById.get(task.assigneeId) : undefined}
                density={settings.cardDensity}
                showLabels={settings.showLabels}
                searchQuery={searchQuery}
                dragDisabled={dragDisabled}
                onOpen={(t) => onOpenTask?.(t)}
                onDelete={onDeleteTask}
              />
            ))}

            {visibleTasks.length === 0 && !isAdding && (
              <div className={cn(
                "flex items-center justify-center h-16 rounded-lg text-xs transition-colors",
                isDropTarget
                  ? "border border-dashed border-teal-500/60 text-teal-700 dark:text-teal-300"
                  : "text-slate-400 dark:text-slate-500"
              )}>
                {searchQuery ? 'No matching tasks' : isDropTarget ? 'Drop to move here' : 'No tasks'}
              </div>
            )}

            {isAdding && (
              <div className="rounded-lg border border-teal-500/60 bg-white dark:bg-[#24282d] p-2.5 shadow-[0_0_0_3px_rgba(20,184,166,0.12)]">
                <textarea
                  autoFocus
                  rows={2}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Task title"
                  aria-label="New task title"
                  className="w-full resize-none bg-transparent outline-none text-sm leading-5 text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); }
                    if (e.key === 'Escape') { setIsAdding(false); setTitle(''); }
                  }}
                />
                <div className="mt-1.5 flex items-center gap-1.5">
                  <Button size="xs" color="teal" onClick={submit} disabled={!title.trim()}>Add task</Button>
                  <Button size="xs" variant="ghost" color="slate" onClick={() => { setIsAdding(false); setTitle(''); }}>Cancel</Button>
                  <kbd className="ml-auto text-[11px] text-slate-400 font-sans">↵ to add</kbd>
                </div>
              </div>
            )}
          </div>
        </SortableContext>
      </div>

      {/* Footer */}
      {!overlay && !isAdding && (
        <div className="px-2 pb-2 pt-0.5 shrink-0">
          <button
            onClick={() => setIsAdding(true)}
            className="w-full flex items-center gap-1.5 h-8 px-2 rounded-md text-[13px] font-medium text-slate-500 dark:text-slate-400 hover:bg-white/70 dark:hover:bg-white/5 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            <Plus className="h-4 w-4" /> Add task
          </button>
        </div>
      )}
    </div>
  );
};

// --- Sortable wrapper around a column ---
const SortableColumn = (props: Omit<ColumnViewProps, 'handleProps' | 'overlay'>) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: colDndId(props.column.id),
    data: { type: 'column' },
  });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn("shrink-0 h-full", isDragging && "opacity-40")}
    >
      <ColumnView {...props} handleProps={{ ...attributes, ...listeners, 'aria-roledescription': 'Draggable column' } as React.HTMLAttributes<HTMLDivElement>} />
    </div>
  );
};

// --- Main ---
export default function KanbanClient({ initialData, allUsers, currentUser }: KanbanClientProps) {
  const [columns, setColumns] = useState<Column[]>(initialData);
  const [searchQuery, setSearchQuery] = useState('');
  const [isPending, startTransition] = useTransition();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [selectedSettingsColumn, setSelectedSettingsColumn] = useState<Column | null>(null);
  const [showBoardSettings, setShowBoardSettings] = useState(false);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [isAddingColumn, setIsAddingColumn] = useState(false);
  const [newColumnTitle, setNewColumnTitle] = useState('');
  const [settings, setSettings] = useState<BoardSettings>(DEFAULT_SETTINGS);


  // Drag state
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);
  const [overColumnId, setOverColumnId] = useState<string | null>(null);
  const dragSnapshot = useRef<Column[] | null>(null);
  const suppressClickUntil = useRef(0);

  // Take fresh server data when it arrives, but never in the middle of a drag.
  // (Adjusting state during render is React's recommended alternative to an effect here.)
  const [syncedData, setSyncedData] = useState(initialData);
  if (initialData !== syncedData && activeId === null) {
    setSyncedData(initialData);
    setColumns(initialData);
  }

  useEffect(() => { setSettings(loadSettings(currentUser.id)); }, [currentUser.id]);

  const handleSettingsChange = (next: BoardSettings) => {
    setSettings(next);
    saveSettings(currentUser.id, next);
  };

  const usersById = useMemo(() => new Map(allUsers.map(u => [u.id, u])), [allUsers]);
  const isPro = currentUser.subscription === 'pro' || currentUser.subscription === 'enterprise';
  const query = searchQuery.trim().toLowerCase();
  // Dragging cards only makes sense when what you see is the stored order.
  const cardDragDisabled = settings.sortBy !== 'manual' || query.length > 0;

  const visibleTasksFor = (column: Column) => {
    let tasks = query ? column.tasks.filter(t => t.title.toLowerCase().includes(query)) : column.tasks;
    if (settings.sortBy === 'priority') tasks = [...tasks].sort((a, b) => (PRIORITY_RANK[a.priority] ?? 1) - (PRIORITY_RANK[b.priority] ?? 1));
    if (settings.sortBy === 'date') tasks = [...tasks].sort((a, b) => b.order - a.order);
    return tasks;
  };

  const columnOfTask = (cols: Column[], taskId: string) => cols.find(c => c.tasks.some(t => t.id === taskId));

  // --- dnd-kit ---
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const activeType = activeId ? (isColDndId(activeId) ? 'column' : 'task') : null;

  /**
   * Columns collide only with columns. Cards prefer the card under the pointer;
   * in a column's empty space they snap to the nearest card in that column,
   * or to the column itself when it has none.
   */
  const collisionDetection: CollisionDetection = (args) => {
    if (activeType === 'column') {
      return closestCenter({ ...args, droppableContainers: args.droppableContainers.filter(c => isColDndId(c.id)) });
    }
    const hits = pointerWithin(args);
    const candidates = hits.length ? hits : rectIntersection(args);
    const taskHit = candidates.find(h => isTaskDndId(h.id));
    if (taskHit) return [taskHit];
    const colHit = candidates.find(h => isColDndId(h.id));
    if (!colHit) return [];
    const colTasks = args.droppableContainers.filter(c => isTaskDndId(c.id) && c.data.current?.columnId === rawId(colHit.id));
    return colTasks.length ? closestCenter({ ...args, droppableContainers: colTasks }) : [colHit];
  };

  const handleDragStart = ({ active }: DragStartEvent) => {
    dragSnapshot.current = columns;
    setActiveId(active.id);
    setShowBoardSettings(false);
  };

  // Move a card into another column as soon as it is dragged over it.
  const handleDragOver = ({ active, over }: DragOverEvent) => {
    if (!over || !isTaskDndId(active.id)) { setOverColumnId(null); return; }
    const taskId = rawId(active.id);
    const overIsTask = isTaskDndId(over.id);
    const from = columnOfTask(columns, taskId);
    const to = overIsTask ? columnOfTask(columns, rawId(over.id)) : columns.find(c => c.id === rawId(over.id));
    setOverColumnId(to ? to.id : null);
    if (!from || !to || from.id === to.id) return;

    const task = from.tasks.find(t => t.id === taskId)!;
    let index = to.tasks.length;
    if (overIsTask) {
      const overIndex = to.tasks.findIndex(t => t.id === rawId(over.id));
      const translated = active.rect.current.translated;
      const below = translated ? translated.top > over.rect.top + over.rect.height / 2 : false;
      index = overIndex + (below ? 1 : 0);
    }
    setColumns(columns.map(c => {
      if (c.id === from.id) return { ...c, tasks: c.tasks.filter(t => t.id !== taskId) };
      if (c.id === to.id) return { ...c, tasks: [...c.tasks.slice(0, index), { ...task, columnId: to.id }, ...c.tasks.slice(index)] };
      return c;
    }));
  };

  const finishDrag = () => {
    dragSnapshot.current = null;
    setActiveId(null);
    setOverColumnId(null);
    suppressClickUntil.current = Date.now() + 250;
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    const snapshot = dragSnapshot.current;
    finishDrag();
    if (!over || !snapshot) { if (snapshot && !over) setColumns(snapshot); return; }

    // Column reorder
    if (isColDndId(active.id)) {
      const from = columns.findIndex(c => colDndId(c.id) === active.id);
      const to = columns.findIndex(c => colDndId(c.id) === over.id);
      if (from < 0 || to < 0 || from === to) return;
      const next = arrayMove(columns, from, to);
      setColumns(next);
      startTransition(async () => { await updateColumnsOrder(next.map(c => c.id)); });
      return;
    }

    // Card reorder / move
    const taskId = rawId(active.id);
    let next = columns;
    const column = columnOfTask(next, taskId);
    if (!column) return;
    if (isTaskDndId(over.id)) {
      const overTaskId = rawId(over.id);
      const a = column.tasks.findIndex(t => t.id === taskId);
      const b = column.tasks.findIndex(t => t.id === overTaskId);
      if (b >= 0 && a !== b) {
        next = next.map(c => (c.id === column.id ? { ...c, tasks: arrayMove(c.tasks, a, b) } : c));
        setColumns(next);
      }
    }

    const finalColumn = next.find(c => c.id === column.id)!;
    const originalColumn = columnOfTask(snapshot, taskId);
    const ids = (c?: Column) => (c ? c.tasks.map(t => t.id).join(',') : '');
    const moved = !originalColumn || originalColumn.id !== finalColumn.id;
    if (!moved && ids(originalColumn) === ids(finalColumn)) return; // dropped where it started

    const affected = [finalColumn];
    if (moved && originalColumn) affected.push(next.find(c => c.id === originalColumn.id)!);
    startTransition(async () => {
      await saveTaskPositions(affected.map(c => ({ columnId: c.id, taskIds: c.tasks.map(t => t.id) })));
    });
  };

  const handleDragCancel = () => {
    const snapshot = dragSnapshot.current;
    finishDrag();
    if (snapshot) setColumns(snapshot);
  };

  // --- Other board actions (update the screen first, then save) ---
  const openTask = (task: Task) => {
    if (Date.now() < suppressClickUntil.current) return; // ignore the click that ends a drag
    setSelectedTask(task);
  };

  const onAddTask = (columnId: string) => async (title: string) => {
    startTransition(async () => {
      await createTask({ title, columnId, priority: 'Medium', assigneeId: currentUser.id });
    });
  };

  const onDeleteTask = (id: string) => {
    setColumns(prev => prev.map(c => ({ ...c, tasks: c.tasks.filter(t => t.id !== id) })));
    startTransition(async () => { await deleteTask(id); });
  };

  const onToggleCollapse = (column: Column) => {
    setColumns(prev => prev.map(c => (c.id === column.id ? { ...c, isCollapsed: !c.isCollapsed } : c)));
    startTransition(async () => { await toggleColumnCollapse(column.id, !column.isCollapsed); });
  };

  const onUpdateColumn = (id: string, data: Partial<Column>) => {
    setColumns(prev => prev.map(c => (c.id === id ? { ...c, ...data } : c)));
    startTransition(async () => { await updateColumn(id, data); });
  };

  const onDeleteColumn = (id: string) => {
    if (!confirm('Delete this column and all of its tasks?')) return;
    setColumns(prev => prev.filter(c => c.id !== id));
    startTransition(async () => { await deleteColumn(id); });
  };

  const onCreateColumn = () => {
    const title = newColumnTitle.trim();
    if (!title) return;
    startTransition(async () => {
      await createColumn(title);
      setNewColumnTitle('');
      setIsAddingColumn(false);
    });
  };

  // Close board settings when clicking outside
  useEffect(() => {
    if (!showBoardSettings) return;
    const handler = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('[data-board-settings]')) setShowBoardSettings(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, [showBoardSettings]);

  // Overlay content
  const activeTask = activeType === 'task' ? columns.flatMap(c => c.tasks).find(t => t.id === rawId(activeId!)) : undefined;
  const activeColumn = activeType === 'column' ? columns.find(c => c.id === rawId(activeId!)) : undefined;

  return (
    <div className="flex flex-col h-[calc(100vh-150px)] min-h-[560px] overflow-hidden">
      <PageHeader
        title="Project Roadmap"
        subtitle="Plan, prioritize and track work across your team."
        breadcrumbs={["Zenith", "Apps", "Kanban"]}
        className="mb-6"
        actions={
          <div className="flex items-center gap-3">
            <div aria-live="polite" className={cn("flex items-center gap-2 text-xs font-medium text-teal-600 dark:text-teal-400 transition-opacity", isPending ? "opacity-100" : "opacity-0")}>
              <Clock className="h-3.5 w-3.5 animate-spin" />
              Saving…
            </div>
            <Button variant="outline" color="slate" icon={Filter}>Filters</Button>
            <Button variant="solid" color="teal" icon={Plus} onClick={() => setIsAddingColumn(true)}>New Column</Button>
          </div>
        }
      />

      <div className="pb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-wrap">
          <Input
            icon={Search}
            size="sm"
            wrapperClassName="w-full sm:w-72"
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {cardDragDisabled && (
            <span className="text-xs text-slate-500">
              {query ? 'Clear the search to drag cards.' : 'Switch sort order to Manual to drag cards.'}
            </span>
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

      <div className="flex-1 min-h-0 overflow-x-auto pb-4 custom-scrollbar">
        <DndContext
          id="kanban-board" /* stable id keeps dnd-kit accessibility ids identical on server and client */
          sensors={sensors}
          collisionDetection={collisionDetection}
          measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
          onDragCancel={handleDragCancel}
        >
          <SortableContext items={columns.map(c => colDndId(c.id))} strategy={horizontalListSortingStrategy}>
            <div className="flex h-full gap-3 min-w-max items-stretch">
              {columns.map(column => (
                <SortableColumn
                  key={column.id}
                  column={column}
                  visibleTasks={visibleTasksFor(column)}
                  usersById={usersById}
                  settings={settings}
                  searchQuery={searchQuery}
                  dragDisabled={cardDragDisabled}
                  isDropTarget={activeType === 'task' && overColumnId === column.id}
                  onToggleCollapse={() => onToggleCollapse(column)}
                  onOpenSettings={() => setSelectedSettingsColumn(column)}
                  onDeleteColumn={() => onDeleteColumn(column.id)}
                  onOpenTask={openTask}
                  onDeleteTask={onDeleteTask}
                  onAddTask={onAddTask(column.id)}
                />
              ))}

              {/* Add-column lane */}
              <button
                onClick={() => setIsAddingColumn(true)}
                className="shrink-0 w-[288px] h-11 rounded-xl text-[13px] font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.04] transition-colors flex items-center gap-1.5 px-3"
              >
                <Plus className="h-4 w-4" /> Add column
              </button>
            </div>
          </SortableContext>

          <DragOverlay dropAnimation={{ duration: 180, easing: 'cubic-bezier(0.2, 0, 0, 1)' }}>
            {activeTask ? (
              <div className="w-[272px]">
                <TaskCardView
                  task={activeTask}
                  assignee={activeTask.assigneeId ? usersById.get(activeTask.assigneeId) : undefined}
                  density={settings.cardDensity}
                  showLabels={settings.showLabels}
                  searchQuery={searchQuery}
                  overlay
                />
              </div>
            ) : activeColumn ? (
              <div className="h-[60vh]">
                <ColumnView
                  column={activeColumn}
                  visibleTasks={visibleTasksFor(activeColumn)}
                  usersById={usersById}
                  settings={settings}
                  searchQuery={searchQuery}
                  dragDisabled
                  overlay
                />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      {/* New column dialog */}
      {isAddingColumn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm" onClick={() => setIsAddingColumn(false)}>
          <motion.div
            initial={{ scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="New column"
            className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-sm"
          >
            <h3 className="text-base font-semibold mb-4 text-slate-900 dark:text-white">New column</h3>
            <Input
              autoFocus
              type="text"
              value={newColumnTitle}
              onChange={(e) => setNewColumnTitle(e.target.value)}
              placeholder="Column title..."
              className="mb-5"
              onKeyDown={(e) => {
                if (e.key === 'Enter') onCreateColumn();
                if (e.key === 'Escape') setIsAddingColumn(false);
              }}
            />
            <div className="flex gap-3">
              <Button fullWidth variant="outline" color="slate" onClick={() => setIsAddingColumn(false)}>Cancel</Button>
              <Button fullWidth color="teal" onClick={onCreateColumn} disabled={!newColumnTitle.trim()}>Create column</Button>
            </div>
          </motion.div>
        </div>
      )}

      <TaskDetailModal
        task={selectedTask as React.ComponentProps<typeof TaskDetailModal>['task']}
        isOpen={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        onDelete={onDeleteTask}
        isPro={isPro}
      />

      <ColumnSettingsModal
        column={selectedSettingsColumn as React.ComponentProps<typeof ColumnSettingsModal>['column']}
        isOpen={!!selectedSettingsColumn}
        onClose={() => setSelectedSettingsColumn(null)}
        onUpdate={onUpdateColumn}
        onDelete={onDeleteColumn}
      />

      <UpgradeModal isOpen={upgradeModalOpen} onClose={() => setUpgradeModalOpen(false)} />
    </div>
  );
}
