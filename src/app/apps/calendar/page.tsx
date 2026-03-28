"use client";

import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Search, 
  Filter,
  Users,
  Clock,
  MapPin,
  Calendar as CalendarIcon,
  MoreVertical
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Select from '@/components/ui/Select';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Data
const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

interface Event {
  id: number;
  title: number | string;
  date: Date;
  type: 'work' | 'meeting' | 'social';
  time: string;
  duration: string;
  attendees: number;
  description: string;
}

export default function CalendarPage() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 9, 24)); // Start in Oct 2026 for demo consistency
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2026, 9, 24));
  const [events, setEvents] = useState<Event[]>([
    { id: 1, title: 'Product Review', date: new Date(2026, 9, 24), type: 'work', time: '10:00 AM', duration: '1h', attendees: 4, description: 'Q4 Product roadmap review with the stakeholders.' },
    { id: 2, title: 'Team Sync', date: new Date(2026, 9, 24), type: 'meeting', time: '2:30 PM', duration: '30m', attendees: 8, description: 'Weekly engineering sync.' },
    { id: 3, title: 'Design Workshop', date: new Date(2026, 9, 26), type: 'meeting', time: '11:00 AM', duration: '2h', attendees: 3, description: 'Deep dive into the new typography system.' },
    { id: 4, title: 'Client Call', date: new Date(2026, 9, 28), type: 'social', time: '4:00 PM', duration: '45m', attendees: 2, description: 'Onboarding new enterprise client.' },
    { id: 5, title: 'Billing Audit', date: new Date(2026, 9, 30), type: 'work', time: '09:00 AM', duration: '3h', attendees: 2, description: 'Monthly financial reconciliation.' },
  ]);

  const [isAddingEvent, setIsAddingEvent] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', time: '09:00 AM', type: 'work' as 'work' | 'meeting' | 'social', description: '' });

  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const getDaysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month: number, year: number) => new Date(year, month, 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDayOfMonth = getFirstDayOfMonth(currentMonth, currentYear);
  const prevMonthDays = getDaysInMonth(currentMonth - 1, currentYear);

  const prevDays = Array.from({ length: firstDayOfMonth }, (_, i) => prevMonthDays - firstDayOfMonth + i + 1);
  const currentDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const totalSlots = 42; // 6 rows of 7 days
  const nextDays = Array.from({ length: totalSlots - (prevDays.length + currentDays.length) }, (_, i) => i + 1);

  const prevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  const goToToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  };

  const isSameDay = (d1: Date, d2: Date) => 
    d1.getDate() === d2.getDate() && 
    d1.getMonth() === d2.getMonth() && 
    d1.getFullYear() === d2.getFullYear();

  const eventsForSelectedDate = events.filter(e => isSameDay(e.date, selectedDate));

  const handleAddEvent = () => {
    if (!newEvent.title) return;
    const event: Event = {
      id: Date.now(),
      title: newEvent.title,
      date: new Date(selectedDate),
      type: newEvent.type,
      time: newEvent.time,
      duration: '1h',
      attendees: 1,
      description: newEvent.description || 'No description provided.'
    };
    setEvents([...events, event]);
    setNewEvent({ title: '', time: '09:00 AM', type: 'work', description: '' });
    setIsAddingEvent(false);
  };

  return (
    <div className="w-full space-y-6 min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <PageHeader 
          title="Calendar" 
          breadcrumbs={["Zenith", "Apps", "Calendar"]} 
        />
        <div className="flex items-center gap-3">
            <Button variant="solid" color="teal" icon={Plus} onClick={() => setIsAddingEvent(true)}>Event</Button>
            <Button variant="outline" color="slate" onClick={goToToday}>Today</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Left Side: Calendar Grid */}
        <div className="xl:col-span-3 bg-white dark:bg-[#22262b] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
          {/* Calendar Header */}
          <div className="px-8 py-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-[#1a1d21]/30">
             <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-[0.2em]">{months[currentMonth]} {currentYear}</h2>
             </div>
             <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800/50 rounded-lg p-1.5 transition-all">
                   <button className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white hover:bg-teal-600 rounded transition-all">Day</button>
                   <button className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white hover:bg-teal-600 rounded transition-all">Week</button>
                   <button className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest bg-teal-600 text-white rounded transition-all shadow-lg active:scale-95">Month</button>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" color="slate" size="xs" icon={ChevronLeft} onClick={prevMonth} className="p-2.5 rounded-full hover:bg-teal-500/10 hover:text-teal-500 transition-all" />
                  <Button variant="ghost" color="slate" size="xs" icon={ChevronRight} onClick={nextMonth} className="p-2.5 rounded-full hover:bg-teal-500/10 hover:text-teal-500 transition-all" />
                </div>
             </div>
          </div>

          <div className="grid grid-cols-7 border-b border-slate-200 dark:border-slate-800 transition-all bg-slate-50/30 dark:bg-slate-900/10">
            {days.map(day => (
              <div key={day} className="py-5 text-center text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.15em]">{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 border-l border-t border-slate-200 dark:border-slate-800">
             {/* Previous Month Days */}
             {prevDays.map((day) => (
                <div key={`prev-${day}`} className="min-h-[140px] p-3 border-r border-b border-slate-200 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-900/5 opacity-30 select-none flex flex-col items-end">
                   <span className="text-sm font-bold text-slate-400">{day}</span>
                </div>
             ))}

             {/* Current Month Days */}
             {currentDays.map((day) => {
               const dayDate = new Date(currentYear, currentMonth, day);
               const dayEvents = events.filter(e => isSameDay(e.date, dayDate));
               const isToday = isSameDay(dayDate, today);
               const isSelected = isSameDay(dayDate, selectedDate);
               
               return (
                 <div 
                   key={day} 
                   onClick={() => setSelectedDate(dayDate)}
                   className={cn(
                     "min-h-[140px] p-3 border-r border-b border-slate-200 dark:border-slate-800 cursor-pointer transition-all flex flex-col items-end group relative",
                     isSelected ? "bg-teal-500/5 dark:bg-teal-500/[0.03]" : "hover:bg-slate-50 dark:hover:bg-slate-800/20",
                     isToday && "bg-slate-50/50 dark:bg-slate-800/10"
                   )}
                 >
                   <span className={cn(
                     "text-sm font-bold flex items-center justify-center h-9 w-9 rounded-full mb-2 transition-all duration-300",
                     isToday ? "bg-teal-600 text-white shadow-xl shadow-teal-500/30 ring-4 ring-teal-500/10" : "text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors",
                     isSelected && !isToday && "border-2 border-teal-500 text-teal-600 dark:text-teal-400 scale-110"
                   )}>
                     {day}
                   </span>
                   
                   <div className="w-full space-y-1.5 mt-auto overflow-hidden">
                      {dayEvents.slice(0, 3).map(event => (
                        <div 
                          key={event.id}
                          className={cn(
                            "px-2.5 py-1.5 rounded-md text-[10px] font-bold truncate transition-all hover:scale-[1.03] hover:shadow-sm",
                            event.type === 'work' && "bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20",
                            event.type === 'meeting' && "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20",
                            event.type === 'social' && "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20"
                          )}
                        >
                          <span className="opacity-60">{event.time}</span> • {event.title}
                        </div>
                      ))}
                      {dayEvents.length > 3 && (
                        <div className="text-[9px] font-black text-slate-400 pl-2 uppercase tracking-widest">+ {dayEvents.length - 3} More</div>
                      )}
                   </div>
                 </div>
               );
             })}

             {/* Next Month Days */}
             {nextDays.map((day) => (
                <div key={`next-${day}`} className="min-h-[140px] p-3 border-r border-b border-slate-200 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-900/5 opacity-30 select-none flex flex-col items-end">
                   <span className="text-sm font-bold text-slate-400">{day}</span>
                </div>
             ))}
          </div>
        </div>

        {/* Right Side: Event Details */}
        <div className="flex flex-col gap-6">
           <div className="bg-white dark:bg-[#22262b] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl p-8 sticky top-6">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-[11px] font-black text-slate-900 dark:text-white uppercase tracking-[0.2em] flex items-center gap-2.5">
                    <CalendarIcon className="h-4 w-4 text-teal-500" />
                    Focus: {months[selectedDate.getMonth()].slice(0, 3)} {selectedDate.getDate()}
                 </h3>
                 <Button variant="ghost" color="slate" size="xs" icon={MoreVertical} className="hover:text-teal-500" />
              </div>

              <div className="space-y-5">
                 <AnimatePresence mode="popLayout">
                    {eventsForSelectedDate.length > 0 ? (
                      eventsForSelectedDate.map(event => (
                         <motion.div 
                           key={event.id}
                           initial={{ opacity: 0, y: 10 }}
                           animate={{ opacity: 1, y: 0 }}
                           exit={{ opacity: 0, scale: 0.95 }}
                           className="p-5 rounded-xl bg-slate-50/50 dark:bg-[#1a1d21]/60 border border-slate-200 dark:border-slate-800/60 group hover:border-teal-500 transition-all border-l-4 border-l-teal-600 shadow-sm"
                         >
                            <div className="flex justify-between items-start mb-2">
                               <h4 className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider">{event.title}</h4>
                               <button onClick={() => setEvents(events.filter(e => e.id !== event.id))} className="text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all">
                                  <MoreVertical className="h-3.5 w-3.5" />
                               </button>
                            </div>
                            <div className="flex flex-wrap items-center gap-4 text-[10px] text-slate-500 font-bold mb-4 uppercase tracking-widest">
                               <span className="flex items-center gap-1.5"><Clock className="h-3 w-3 text-teal-600" /> {event.time}</span>
                               <span className="flex items-center gap-1.5"><Users className="h-3 w-3 text-teal-600" /> {event.attendees}</span>
                            </div>
                            <p className="text-[11px] text-slate-400 leading-relaxed italic border-t border-slate-200/40 dark:border-slate-800 pt-3 opacity-80 group-hover:opacity-100 transition-opacity">
                               "{event.description}"
                            </p>
                         </motion.div>
                      ))
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }}
                        className="py-16 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl"
                      >
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No Signals Captured</p>
                      </motion.div>
                    )}
                 </AnimatePresence>
              </div>

              <div className="mt-10 space-y-3">
                 <Button fullWidth variant="solid" color="teal" onClick={() => setIsAddingEvent(true)} className="py-4 text-[10px] font-black tracking-[0.2em] shadow-xl shadow-teal-600/20">
                    CREATE SIGNAL
                 </Button>
                 <Button fullWidth variant="ghost" color="slate" className="py-3 text-[10px] font-bold tracking-widest uppercase opacity-60 hover:opacity-100 transition-opacity">
                    Archive View
                 </Button>
              </div>
           </div>
        </div>
      </div>

      {/* Add Event Modal */}
      <AnimatePresence>
         {isAddingEvent && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
               <motion.div 
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                 onClick={() => setIsAddingEvent(false)}
                 className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
               />
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9, y: 20 }} 
                 animate={{ opacity: 1, scale: 1, y: 0 }}
                 exit={{ opacity: 0, scale: 0.9, y: 20 }}
                 className="relative w-full max-w-lg bg-white dark:bg-[#22262b] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
               >
                  <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-white/[0.02]">
                     <h3 className="text-[13px] font-black text-slate-900 dark:text-white uppercase tracking-[0.2em]">New Schedule Signal</h3>
                     <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Targeting: {selectedDate.toDateString()}</p>
                  </div>
                  <div className="p-8 space-y-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Initial Title</label>
                        <input 
                           autoFocus
                           type="text" 
                           placeholder="Enter meeting or task name..."
                           className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-4 text-sm font-medium focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                           value={newEvent.title}
                           onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                        />
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Time Buffer</label>
                           <input 
                              type="text" 
                              placeholder="09:00 AM"
                              className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-4 text-sm font-medium focus:ring-2 focus:ring-teal-500 outline-none"
                              value={newEvent.time}
                              onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                           />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Classification</label>
                           <Select 
                              value={newEvent.type}
                              onChange={(val) => setNewEvent({...newEvent, type: val as any})}
                              options={[
                                { value: "work", label: "Work" },
                                { value: "meeting", label: "Meeting" },
                                { value: "social", label: "Social" },
                              ]}
                              className="w-full"
                           />
                        </div>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Context Description</label>
                        <textarea 
                           placeholder="Describe the objective..."
                           rows={3}
                           className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-4 text-sm font-medium focus:ring-2 focus:ring-teal-500 outline-none transition-all resize-none"
                           value={newEvent.description}
                           onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                        />
                     </div>
                  </div>
                  <div className="p-8 bg-slate-50/50 dark:bg-white/[0.01] border-t border-slate-100 dark:border-slate-800 flex gap-3">
                     <Button fullWidth variant="solid" color="teal" onClick={handleAddEvent} className="py-4 text-[10px] font-black tracking-widest uppercase">CONSOLIDATE SIGNAL</Button>
                     <Button fullWidth variant="ghost" color="slate" onClick={() => setIsAddingEvent(false)} className="py-4 text-[10px] font-black tracking-widest uppercase">DISCARD</Button>
                  </div>
               </motion.div>
            </div>
         )}
      </AnimatePresence>
    </div>
  );
}
