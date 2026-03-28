"use client";

import React, { useState, useRef } from 'react';
import PageHeader from '@/components/PageHeader';
import { 
  Mail, Inbox, Send, File, Trash2, Star, Archive, Search, MoreVertical, Reply, Forward, 
  ChevronRight, Plus, Filter, User, Clock, Printer, Ban, X, Menu, Bold, Italic, Underline, 
  Link2, Image as ImageIcon, AlignLeft, AlignCenter, AlignRight, List, ListOrdered, 
  RefreshCcw, Check, Trash, ShieldAlert, Undo, Redo, Palette, Type, Eraser, 
  Link as LinkIcon, ChevronDown
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Data
// Mock Data
const initialEmails = [
  {
    id: 1,
    sender: 'Sarah Jenkins',
    email: 'sarah.j@company.com',
    subject: 'Project Update - Phase 2 Design',
    excerpt: 'I wanted to share the latest mockups for the new dashboard feature. Let me know...',
    content: `Hi Team,\n\nI wanted to share the latest mockups for the new dashboard feature. We've focused on improving the data visualization and layout responsiveness.\n\nPlease take a look and provide your feedback by tomorrow end of day.\n\nBest,\nSarah`,
    time: '09:45 AM',
    date: 'Oct 24',
    read: false,
    starred: true,
    folder: 'inbox',
    tags: ['Work', 'Update']
  },
  {
    id: 2,
    sender: 'AWS Cloud Services',
    email: 'no-reply@aws.amazon.com',
    subject: 'Monthly Billing Statement',
    excerpt: 'Your billing statement for the month of October is now available. Total amount...',
    content: `Dear Customer,\n\nYour billing statement for the month of October is now available in your account. The total amount due is $1,240.50.\n\nYou can view the details of your usage in the AWS Management Console.\n\nThank you for choosing AWS.`,
    time: '08:12 AM',
    date: 'Oct 24',
    read: true,
    starred: false,
    folder: 'inbox',
    tags: ['Finance']
  },
  {
    id: 3,
    sender: 'Johnathan Doe',
    email: 'j.doe@network.net',
    subject: 'Meeting Invitation: Quarterly Review',
    excerpt: 'Hey, I’ve scheduled a meeting to discuss our goals for the next quarter. Please...',
    content: `Hi everyone,\n\nI’ve scheduled a meeting to discuss our goals for the next quarter. It's important that we align our technical roadmap with the product vision.\n\nDate: Oct 28\nTime: 2:00 PM\nLocation: Room 4B / Zoom\n\nSee you there.`,
    time: 'Yesterday',
    date: 'Oct 23',
    read: true,
    starred: false,
    folder: 'inbox',
    tags: ['Meeting']
  },
  {
    id: 4,
    sender: 'Draft: Support Ticket #1024',
    email: 'draft@scoxe.com',
    subject: 'Re: API Connectivity Issues',
    excerpt: 'I am writing to update you on the progress regarding the API timeout errors...',
    content: `Working draft for ticket #1024...`,
    time: '2 days ago',
    date: 'Oct 22',
    read: true,
    starred: false,
    folder: 'drafts',
    tags: ['Support']
  },
  {
    id: 5,
    sender: 'You',
    email: 'you@zenith.com',
    subject: 'Project Proposal - Q4',
    excerpt: 'Attached is the final version of the project proposal for the upcoming quarter...',
    content: `Hi team,\n\nI've finalized the Q4 project proposal. It includes the new architecture plans and timeline.\n\nPlease review and let me know if you have any changes.\n\nBest,\nMe`,
    time: '3 hours ago',
    date: 'Oct 24',
    read: true,
    starred: false,
    folder: 'sent',
    tags: ['Work']
  },
  {
    id: 6,
    sender: 'Newsletter: SaaS Weekly',
    email: 'info@saasmemo.com',
    subject: '10 Tips for Premium UI Design',
    excerpt: 'This week we dive deep into the world of micro-interactions and high-end aesthetics...',
    content: `Hello designers,\n\nIn this week's edition, we analyze how the world's top SaaS products use motion to guide user behavior.\n\nKey takeaways:\n1. Less is more\n2. Constant transitions > complex animations\n3. Use mono fonts for technical strings\n\nRead more on our blog.`,
    time: 'Yesterday',
    date: 'Oct 23',
    read: true,
    starred: false,
    folder: 'archive',
    tags: ['Learning']
  },
  {
    id: 7,
    sender: 'Unknown Sender',
    email: 'lottery@scam.net',
    subject: 'You have won $1,000,000!!!',
    excerpt: 'Congratulations! Your email was selected as the winner of our annual global lottery...',
    content: `Dear Winner,\n\nYou have been selected as the winner of $1,000,000. Please click the link below to claim your prize immediately.\n\nCLAIM NOW`,
    time: 'Oct 22',
    date: 'Oct 22',
    read: false,
    starred: false,
    folder: 'spam',
    tags: ['Spam']
  }
];

export default function EmailApp() {
  const [emails, setEmails] = useState(initialEmails);
  const [activeFolder, setActiveFolder] = useState('inbox');
  const [selectedEmailId, setSelectedEmailId] = useState<number | null>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [newMail, setNewMail] = useState({ to: '', subject: '', content: '' });
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [mobileView, setMobileView] = useState<'list' | 'detail'>('list');
  const [tagFilter, setTagFilter] = useState('All');
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const replyRef = useRef<HTMLDivElement>(null);

  const activeEmail = emails.find(e => e.id === selectedEmailId);

  const getFilteredEmails = () => {
    return emails.filter(e => {
      const matchesSearch = e.sender.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           e.subject.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesTag = tagFilter === 'All' || e.tags.includes(tagFilter);
      
      if (activeFolder === 'starred') return e.starred && matchesSearch && e.folder !== 'trash' && matchesTag;
      return e.folder === activeFolder && matchesSearch && matchesTag;
    });
  };

  const filteredEmails = getFilteredEmails();

  const getFolderCount = (folderId: string) => {
    if (folderId === 'starred') return emails.filter(e => e.starred && e.folder !== 'trash').length;
    return emails.filter(e => e.folder === folderId).length;
  };

  const folders = [
    { name: 'Inbox', icon: Inbox, id: 'inbox', count: getFolderCount('inbox') },
    { name: 'Sent', icon: Send, id: 'sent', count: getFolderCount('sent') },
    { name: 'Drafts', icon: File, id: 'drafts', count: getFolderCount('drafts') },
    { name: 'Starred', icon: Star, id: 'starred', count: getFolderCount('starred') },
    { name: 'Archive', icon: Archive, id: 'archive', count: getFolderCount('archive') },
    { name: 'Spam', icon: Ban, id: 'spam', count: getFolderCount('spam') },
    { name: 'Trash', icon: Trash2, id: 'trash', count: getFolderCount('trash') },
  ];

  const toggleStar = (id: number) => {
    setEmails(emails.map(e => e.id === id ? { ...e, starred: !e.starred } : e));
  };

  const updateFolder = (id: number, folder: string) => {
    setEmails(emails.map(e => e.id === id ? { ...e, folder } : e));
  };

  const markAsRead = (id: number) => {
    setEmails(emails.map(e => e.id === id ? { ...e, read: true } : e));
  };

  const markAsUnread = (id: number) => {
    setEmails(emails.map(e => e.id === id ? { ...e, read: false } : e));
    setIsMoreMenuOpen(false);
  };

  const scrollToReply = () => {
    replyRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormat = (command: string, value: string = '') => {
    if (command === 'createLink') {
      const url = prompt('Enter the link URL (e.g., https://example.com):', 'https://');
      if (url) document.execCommand(command, false, url);
    } else {
      document.execCommand(command, false, value);
    }
  };

  const handleCompose = () => {
    const content = document.getElementById('compose-editor')?.innerHTML || '';
    if (!newMail.to || !newMail.subject) return;
    const mail = {
      id: Date.now(),
      sender: 'You',
      email: 'you@zenith.com',
      subject: newMail.subject,
      excerpt: content.replace(/<[^>]*>/g, '').substring(0, 50) + '...',
      content: content,
      time: 'Just now',
      date: 'Oct 24',
      read: true,
      starred: false,
      folder: 'sent',
      tags: ['Sent']
    };
    setEmails([mail, ...emails]);
    setNewMail({ to: '', subject: '', content: '' });
    setIsComposeOpen(false);
  };

  const handleReply = () => {
    const editors = document.querySelectorAll('[contentEditable]');
    editors.forEach(e => {
      if (e.id !== 'compose-editor') e.innerHTML = '';
    });
    // In a real app, we would add the reply to the thread here
  };

  const handleFolderChange = (folderId: string) => {
    setActiveFolder(folderId);
    
    // We need to find the first email that would match the new active folder
    // and the current search/tag filters.
    setTimeout(() => {
      setEmails(currentEmails => {
        const folderEmails = currentEmails.filter(e => {
           const matchesSearch = e.sender.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                e.subject.toLowerCase().includes(searchQuery.toLowerCase());
           const matchesTag = tagFilter === 'All' || e.tags.includes(tagFilter);
           
           if (folderId === 'starred') return e.starred && e.folder !== 'trash' && matchesSearch && matchesTag;
           return e.folder === folderId && matchesSearch && matchesTag;
        });

        if (folderEmails.length > 0) {
          setSelectedEmailId(folderEmails[0].id);
        } else {
          setSelectedEmailId(null);
        }
        return currentEmails;
      });
    }, 0);
  };

  return (
    <div className="w-full px-6 lg:px-10 pb-10 h-[calc(100vh-140px)] flex flex-col min-h-0 relative">
      <div className="flex-1 flex bg-white dark:bg-[#1a1d21]/60 backdrop-blur-xl rounded-2xl border border-slate-200 dark:border-slate-800/60 shadow-2xl overflow-hidden relative">
        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {isMobileSidebarOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMobileSidebarOpen(false)}
                className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
              />
              <motion.aside 
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 left-0 w-72 bg-white dark:bg-[#22262b] z-50 p-6 flex flex-col lg:hidden border-r border-slate-200 dark:border-slate-800"
              >
                <div className="flex items-center justify-between mb-8">
                   <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-[0.2em]">Folders</h3>
                   <button onClick={() => setIsMobileSidebarOpen(false)} className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                      <X className="h-5 w-5" />
                   </button>
                </div>
                {/* Folder Content (Same as desktop) */}
                <Button 
                  variant="solid" 
                  color="teal" 
                  fullWidth 
                  icon={Plus} 
                  className="mb-8 py-3.5 shadow-lg shadow-teal-500/20 text-[11px] font-black tracking-widest"
                  onClick={() => { setIsComposeOpen(true); setIsMobileSidebarOpen(false); }}
                >
                  COMPOSE
                </Button>

                <nav className="space-y-1 mb-8">
                  {folders.map(folder => (
                    <button
                      key={folder.id}
                      onClick={() => { handleFolderChange(folder.id); setIsMobileSidebarOpen(false); setMobileView('list'); }}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-3 rounded-lg text-[11px] font-black uppercase tracking-[0.15em] transition-all group",
                        activeFolder === folder.id 
                          ? "bg-teal-600 text-white shadow-lg shadow-teal-600/20" 
                          : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-teal-600 dark:hover:text-teal-400"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <folder.icon className={cn("h-4 w-4", activeFolder === folder.id ? "text-white" : "text-slate-400 group-hover:text-teal-600")} />
                        {folder.name}
                      </div>
                      {folder.count > 0 && (
                        <span className={cn(
                          "text-[9px] px-2 py-0.5 rounded-full font-black",
                          activeFolder === folder.id ? "bg-white/20 text-white" : "bg-teal-500/10 text-teal-600"
                        )}>
                          {folder.count}
                        </span>
                      )}
                    </button>
                  ))}
                </nav>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Sidebar - Folders (Desktop) */}
        <aside className="w-64 hidden lg:flex flex-col border-r border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#1a1d21]/50 p-6">
          <Button 
            variant="solid" 
            color="teal" 
            fullWidth 
            icon={Plus} 
            className="mb-8 py-3.5 shadow-lg shadow-teal-500/20 text-[11px] font-black tracking-widest"
            onClick={() => setIsComposeOpen(true)}
          >
            COMPOSE
          </Button>

          <nav className="space-y-1 mb-8">
            {folders.map(folder => (
              <button
                key={folder.id}
                onClick={() => handleFolderChange(folder.id)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-3 rounded-lg text-[11px] font-black uppercase tracking-[0.15em] transition-all group",
                  activeFolder === folder.id 
                    ? "bg-teal-600 text-white shadow-lg shadow-teal-600/20" 
                    : "text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-teal-600 dark:hover:text-teal-400"
                )}
              >
                <div className="flex items-center gap-3">
                  <folder.icon className={cn("h-4 w-4", activeFolder === folder.id ? "text-white" : "text-slate-400 group-hover:text-teal-600")} />
                  {folder.name}
                </div>
                {folder.count > 0 && (
                  <span className={cn(
                    "text-[9px] px-2 py-0.5 rounded-full font-black",
                    activeFolder === folder.id ? "bg-white/20 text-white" : "bg-teal-500/10 text-teal-600"
                  )}>
                    {folder.count}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div className="mt-auto">
            <p className="px-3 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 opacity-60">Status Indicators</p>
            <div className="space-y-3 px-3">
               {['Work', 'Finance', 'Meeting', 'Support'].map(label => (
                 <div 
                   key={label} 
                   onClick={() => { setTagFilter(label); setMobileView('list'); }}
                   className={cn(
                     "flex items-center justify-between group cursor-pointer p-2 rounded-lg transition-all",
                     tagFilter === label ? "bg-teal-500/10" : "hover:bg-slate-100 dark:hover:bg-slate-800"
                   )}
                 >
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "h-2 w-2 rounded-full shadow-sm",
                        label === 'Work' && "bg-teal-500",
                        label === 'Finance' && "bg-amber-500",
                        label === 'Meeting' && "bg-rose-500",
                        label === 'Support' && "bg-blue-500"
                      )} />
                      <span className={cn(
                        "text-[10px] font-bold uppercase tracking-widest transition-colors",
                        tagFilter === label ? "text-teal-600 dark:text-teal-400" : "text-slate-500 dark:text-slate-400 group-hover:text-teal-500"
                      )}>{label}</span>
                    </div>
                    {tagFilter === label && (
                      <X 
                        className="h-3 w-3 text-teal-500" 
                        onClick={(e) => { e.stopPropagation(); setTagFilter('All'); }}
                      />
                    )}
                 </div>
               ))}
            </div>
          </div>
        </aside>

        {/* Middle Pane - Email List */}
        <section className={cn(
          "w-full lg:w-[420px] border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#22262b] flex-col",
          mobileView === 'detail' ? 'hidden lg:flex' : 'flex'
        )}>
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-4 bg-slate-50/30 dark:bg-slate-900/10">
             <button 
               onClick={() => setIsMobileSidebarOpen(true)}
               className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-teal-500 transition-colors"
             >
                <Menu className="h-5 w-5" />
             </button>
             <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search incoming signals..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-teal-500/50 transition-all placeholder:text-slate-400 placeholder:uppercase placeholder:text-[10px] placeholder:tracking-widest"
                />
             </div>
              <div className="relative">
                <Button 
                  variant="ghost" 
                  color={tagFilter !== 'All' ? "teal" : "slate"} 
                  size="xs" 
                  icon={Filter} 
                  onClick={() => setIsFilterMenuOpen(!isFilterMenuOpen)}
                  className={cn("p-2.5 rounded-lg transition-all", isFilterMenuOpen && "bg-teal-500/10 text-teal-600")} 
                />
                
                <AnimatePresence>
                  {isFilterMenuOpen && (
                    <>
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsFilterMenuOpen(false)}
                        className="fixed inset-0 z-40"
                      />
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#1e2227] border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl z-50 overflow-hidden"
                      >
                         <div className="p-2 space-y-1">
                            <div className="px-3 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 mb-1">Filter by Tag</div>
                            {['All', 'Work', 'Finance', 'Meeting', 'Support'].map(tag => (
                              <button
                                key={tag}
                                onClick={() => { setTagFilter(tag); setIsFilterMenuOpen(false); }}
                                className={cn(
                                  "w-full flex items-center justify-between px-3 py-2 text-[11px] font-bold rounded-lg transition-all",
                                  tagFilter === tag 
                                    ? "bg-teal-500/10 text-teal-600" 
                                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                                )}
                              >
                                {tag}
                                {tagFilter === tag && <div className="h-1.5 w-1.5 rounded-full bg-teal-500" />}
                              </button>
                            ))}
                         </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar">
              {filteredEmails.length > 0 ? (
                filteredEmails.map(email => (
                  <div
                    key={email.id}
                    onClick={() => { 
                      setSelectedEmailId(email.id); 
                      markAsRead(email.id); 
                      if (window.innerWidth < 1024) setMobileView('detail');
                    }}
                    className={cn(
                      "p-6 border-b border-slate-100 dark:border-slate-800/60 cursor-pointer transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/20 relative group",
                      selectedEmailId === email.id && "bg-teal-500/5 dark:bg-teal-500/10",
                      !email.read && "after:content-[''] after:absolute after:left-0 after:top-0 after:bottom-0 after:w-1 after:bg-teal-500 after:shadow-[0_0_15px_rgba(20,184,166,0.5)]"
                    )}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className={cn("text-[11px] font-black uppercase tracking-widest truncate", !email.read ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400")}>
                        {email.sender}
                      </h4>
                      <span className="text-[9px] font-mono font-bold text-slate-400 whitespace-nowrap ml-2 uppercase tracking-tight opacity-70">
                        {email.time}
                      </span>
                    </div>
                    <p className={cn("text-[13px] font-bold truncate mb-2 leading-tight transition-colors", selectedEmailId === email.id ? "text-teal-600 dark:text-teal-400" : "text-slate-800 dark:text-slate-200")}>
                      {email.subject}
                    </p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400 line-clamp-1 leading-relaxed mb-4 opacity-80">
                      {email.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        {email.tags.map(tag => (
                          <span key={tag} className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-[4px] bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-200/60 dark:border-slate-700/60">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button 
                           onClick={(e) => { e.stopPropagation(); toggleStar(email.id); }}
                           className={cn("p-1 transition-colors", email.starred ? "text-amber-500" : "text-slate-300 hover:text-amber-500")}
                         >
                           <Star className={cn("h-4 w-4", email.starred && "fill-amber-500")} />
                         </button>
                         <button 
                           onClick={(e) => { e.stopPropagation(); updateFolder(email.id, 'trash'); }}
                           className="p-1 text-slate-300 hover:text-rose-500 transition-colors"
                         >
                           <Trash2 className="h-4 w-4" />
                         </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div 
                  className="h-full flex flex-col items-center justify-center p-12 text-center"
                >
                  <div className="h-16 w-16 bg-slate-100 dark:bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
                    <Mail className="h-8 w-8 text-slate-300" />
                  </div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Zone Clear</p>
                  <p className="text-[11px] text-slate-500 mt-2">All incoming signals have been processed.</p>
                </div>
              )}
          </div>
        </section>

        {/* Right Pane - Content View */}
        <section className={cn(
          "flex-1 flex-col bg-slate-50/20 dark:bg-[#1a1d21]/20 h-full overflow-hidden",
          mobileView === 'list' ? 'hidden lg:flex' : 'flex'
        )}>
            {activeEmail ? (
              <div 
                key={activeEmail?.id}
                className="flex flex-col h-full overflow-hidden"
              >
                {/* Email Action Bar */}
                <div className="h-[70px] border-b border-slate-200 dark:border-slate-800 px-4 md:px-8 flex items-center justify-between bg-white dark:bg-[#22262b] shrink-0">
                   <div className="flex items-center gap-1.5">
                      <button 
                        onClick={() => setMobileView('list')}
                        className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-teal-500 transition-colors mr-2"
                      >
                         <ChevronRight className="h-5 w-5 rotate-180" />
                      </button>
                      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                        <Button variant="outline" color="slate" size="xs" onClick={() => updateFolder(activeEmail?.id, 'archive')} icon={Archive} className="p-2.5 rounded-lg">Archive</Button>
                        <Button variant="outline" color="slate" size="xs" onClick={() => updateFolder(activeEmail?.id, 'spam')} icon={Ban} className="p-2.5 rounded-lg">Spam</Button>
                        <Button variant="outline" color="rose" size="xs" onClick={() => updateFolder(activeEmail?.id, 'trash')} icon={Trash2} className="p-2.5 rounded-lg">Delete</Button>
                        <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-2" />
                        <Button variant="ghost" color="slate" size="xs" onClick={scrollToReply} icon={Reply} className="p-2.5 rounded-lg text-teal-600 dark:text-teal-400">Reply</Button>
                        <Button variant="ghost" color="slate" size="xs" onClick={scrollToReply} icon={Forward} className="p-2.5 rounded-lg">Forward</Button>
                      </div>
                   </div>
                    <div className="flex items-center gap-1.5">
                      <Button 
                        variant="ghost" 
                        color="slate" 
                        size="xs" 
                        icon={Star} 
                        onClick={() => toggleStar(activeEmail?.id)}
                        className={cn("p-2.5 rounded-lg transition-all", activeEmail?.starred ? "text-amber-500 bg-amber-500/10" : "hover:text-amber-500")} 
                      />
                      <Button variant="ghost" color="slate" size="xs" icon={Printer} onClick={() => window.print()} className="p-2.5 rounded-lg" />
                      
                      <div className="relative">
                        <button 
                          onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                          className={cn(
                            "p-2.5 rounded-lg transition-all text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800",
                            isMoreMenuOpen && "bg-slate-100 dark:bg-slate-800 text-teal-600"
                          )}
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>
                        
                        <AnimatePresence>
                          {isMoreMenuOpen && (
                            <>
                              <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setIsMoreMenuOpen(false)}
                                className="fixed inset-0 z-[60]"
                              />
                              <motion.div 
                                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#1e2227] border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl z-[70] overflow-hidden"
                              >
                                 <div className="p-2 space-y-1">
                                    <button 
                                      onClick={() => markAsUnread(activeEmail?.id)}
                                      className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-teal-500/5 hover:text-teal-600 dark:hover:text-teal-400 rounded-lg transition-all text-left"
                                    >
                                       Mark as Unread
                                    </button>
                                    <button 
                                      onClick={() => { setIsMoreMenuOpen(false); updateFolder(activeEmail?.id, 'archive'); }}
                                      className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-teal-500/5 hover:text-teal-600 dark:hover:text-teal-400 rounded-lg transition-all text-left"
                                    >
                                       Move to Archive
                                    </button>
                                    <div className="h-px bg-slate-100 dark:bg-slate-800 my-1 mx-2" />
                                    <button 
                                      onClick={() => { setIsMoreMenuOpen(false); window.print(); }}
                                      className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-teal-500/5 hover:text-teal-600 dark:hover:text-teal-400 rounded-lg transition-all text-left"
                                    >
                                       Print Message
                                    </button>
                                    <button 
                                      onClick={() => { setIsMoreMenuOpen(false); updateFolder(activeEmail?.id, 'spam'); }}
                                      className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-rose-500 hover:bg-rose-500/5 rounded-lg transition-all text-left"
                                    >
                                       Report Spam
                                    </button>
                                 </div>
                              </motion.div>
                            </>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 overflow-y-auto custom-scrollbar p-10">
                   <div className="max-w-4xl mx-auto">
                      <div className="mb-10">
                         <div className="flex items-center gap-2 mb-4">
                            {activeEmail?.tags.map(tag => (
                              <span key={tag} className="text-[10px] font-black uppercase tracking-[0.2em] text-teal-600 bg-teal-500/10 px-3 py-1 rounded-full border border-teal-500/10">
                                {tag}
                              </span>
                            ))}
                         </div>
                         <h1 className="text-3xl font-black text-slate-900 dark:text-white leading-[1.1] uppercase tracking-tight">
                           {activeEmail?.subject}
                         </h1>
                      </div>
                      
                      <div className="flex items-center justify-between mb-12 p-6 bg-white dark:bg-white/2 border border-slate-100 dark:border-slate-800 rounded-lg shadow-sm">
                        <div className="flex items-center gap-5">
                          <div className="h-14 w-14 rounded-full bg-teal-600 flex items-center justify-center text-white text-xl font-bold shadow-xl shadow-teal-500/20 ring-4 ring-teal-500/10">
                            {activeEmail?.sender.charAt(0)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                             <h4 className="text-[13px] font-black text-slate-900 dark:text-white uppercase tracking-widest">{activeEmail?.sender}</h4>
                            </div>
                            <p className="text-[11px] font-mono text-slate-400 font-medium mt-0.5">{activeEmail?.email}</p>
                            <div className="flex items-center gap-1 mt-2">
                               <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                                 To: Systems Architecture Team
                               </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{activeEmail?.date}, 2026</p>
                           <p className="text-[11px] text-teal-600 dark:text-teal-400 mt-1 font-bold">{activeEmail?.time}</p>
                        </div>
                      </div>

                      <div className="bg-white dark:bg-[#1a1d21] border border-slate-200 dark:border-slate-800 rounded-lg p-10 shadow-sm mb-10">
                         <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-wrap font-medium">
                           {activeEmail?.content}
                         </div>

                         <div className="mt-16 pt-10 border-t border-slate-100 dark:border-slate-800">
                            <h5 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em] mb-6 inline-flex items-center gap-2">
                               <Archive className="h-3.5 w-3.5" /> Payload Attachments (2)
                            </h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                               {[1, 2].map(i => (
                                 <div key={i} className="group border border-slate-200 dark:border-slate-800 rounded-md p-4 cursor-pointer hover:border-teal-500 hover:bg-teal-500/2 transition-all flex items-center gap-4 shadow-sm hover:shadow-md">
                                    <div className="h-10 w-10 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-teal-600 group-hover:scale-110 transition-transform shadow-inner">
                                       <File className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                       <p className="text-[11px] font-black text-slate-900 dark:text-slate-200 truncate uppercase tracking-widest">Document_X_0{i}.pdf</p>
                                       <p className="text-[9px] text-slate-500 uppercase font-black opacity-60">2.4 MB • Encrypted</p>
                                    </div>
                                 </div>
                               ))}
                            </div>
                         </div>
                      </div>

                      {/* Reply Integration Area */}
                      <div ref={replyRef} className="bg-slate-900 dark:bg-[#111418] rounded-2xl p-8 border border-white/5 dark:border-slate-800 shadow-2xl overflow-hidden relative group">
                         <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/3 blur-[100px] -mr-32 -mt-32 pointer-events-none" />
                         <div className="relative z-10">
                            <div className="flex items-center justify-between mb-6">
                               <h3 className="text-[11px] font-black text-white uppercase tracking-widest flex items-center gap-3">
                                  <Reply className="h-4 w-4 text-teal-500" /> Reply to Message
                               </h3>
                               <div className="flex gap-2">
                                  <Button variant="ghost" color="slate" size="xs" icon={Printer} className="text-white/40 hover:text-white hover:bg-white/5 transition-all" />
                                  <Button variant="ghost" color="slate" size="xs" icon={Star} className="text-white/40 hover:text-white hover:bg-white/5 transition-all" />
                                </div>
                            </div>
                            <div className="w-full bg-white/2 border border-white/10 rounded-xl focus-within:ring-1 focus-within:ring-teal-500 transition-all shadow-inner relative">
                                {/* Reply Toolbar */}
                                <div className="flex flex-wrap items-center gap-1 border-b border-white/5 p-2 bg-black/20" onMouseDown={(e) => e.preventDefault()}>
                                  <button onClick={() => handleFormat('undo')} title="Undo" className="p-1.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-md transition-colors"><Undo className="h-3.5 w-3.5" /></button>
                                  <button onClick={() => handleFormat('redo')} title="Redo" className="p-1.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-md transition-colors"><Redo className="h-3.5 w-3.5" /></button>
                                  <div className="w-px h-3.5 bg-white/10 mx-1" />
                                  <button onClick={() => handleFormat('bold')} title="Bold" className="p-1.5 text-slate-400 hover:text-teal-400 hover:bg-white/5 rounded-md transition-colors"><Bold className="h-3.5 w-3.5" /></button>
                                  <button onClick={() => handleFormat('italic')} title="Italic" className="p-1.5 text-slate-400 hover:text-teal-400 hover:bg-white/5 rounded-md transition-colors"><Italic className="h-3.5 w-3.5" /></button>
                                  <button onClick={() => handleFormat('underline')} title="Underline" className="p-1.5 text-slate-400 hover:text-teal-400 hover:bg-white/5 rounded-md transition-colors"><Underline className="h-3.5 w-3.5" /></button>
                                  <div className="w-px h-3.5 bg-white/10 mx-1" />
                                  <div className="flex items-center gap-1.5 px-1.5">
                                    <button onClick={() => handleFormat('foreColor', '#2dd4bf')} title="Teal Text" className="w-3.5 h-3.5 rounded-full bg-[#2dd4bf] ring-1 ring-white/10 hover:scale-125 transition-transform" />
                                    <button onClick={() => handleFormat('foreColor', '#f43f5e')} title="Rose Text" className="w-3.5 h-3.5 rounded-full bg-[#f43f5e] ring-1 ring-white/10 hover:scale-125 transition-transform" />
                                    <button onClick={() => handleFormat('foreColor', '#f59e0b')} title="Amber Text" className="w-3.5 h-3.5 rounded-full bg-[#f59e0b] ring-1 ring-white/10 hover:scale-125 transition-transform" />
                                    <button onClick={() => handleFormat('foreColor', '#ffffff')} title="White Text" className="w-3.5 h-3.5 rounded-full bg-[#ffffff] ring-1 ring-white/10 hover:scale-125 transition-transform" />
                                  </div>
                                  <div className="w-px h-3.5 bg-white/10 mx-1" />
                                  <div className="relative group/size z-50">
                                    <button onMouseDown={(e) => e.preventDefault()} title="Font Size" className="px-2 py-1.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-md transition-colors flex items-center gap-1 text-[11px] font-bold">
                                      Size <ChevronDown className="h-3.5 w-3.5" />
                                    </button>
                                    <div className="absolute top-full left-0 mt-1 w-28 bg-slate-800 border border-slate-700 rounded-lg shadow-xl py-1 opacity-0 invisible group-hover/size:opacity-100 group-hover/size:visible transition-all">
                                      {[ {label: '10px', val: '1'}, {label: '13px', val: '2'}, {label: '16px', val: '3'}, {label: '18px', val: '4'}, {label: '24px', val: '5'}, {label: '32px', val: '6'}, {label: '48px', val: '7'} ].map(s => (
                                         <button key={s.val} onMouseDown={(e) => { e.preventDefault(); handleFormat('fontSize', s.val); }} className="w-full text-left px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-700 hover:text-teal-400 font-medium">
                                           {s.label}
                                         </button>
                                      ))}
                                    </div>
                                  </div>
                                  <div className="w-px h-3.5 bg-white/10 mx-1" />
                                  <button onClick={() => handleFormat('justifyLeft')} title="Align Left" className="p-1.5 text-slate-400 hover:text-teal-400 hover:bg-white/5 rounded-md transition-colors"><AlignLeft className="h-3.5 w-3.5" /></button>
                                  <button onClick={() => handleFormat('justifyCenter')} title="Align Center" className="p-1.5 text-slate-400 hover:text-teal-400 hover:bg-white/5 rounded-md transition-colors"><AlignCenter className="h-3.5 w-3.5" /></button>
                                  <div className="w-px h-3.5 bg-white/10 mx-1" />
                                  <button onClick={() => handleFormat('insertUnorderedList')} title="Bullet List" className="p-1.5 text-slate-400 hover:text-teal-400 hover:bg-white/5 rounded-md transition-colors"><List className="h-3.5 w-3.5" /></button>
                                  <button onClick={() => handleFormat('createLink')} title="Insert Link" className="p-1.5 text-slate-400 hover:text-teal-400 hover:bg-white/5 rounded-md transition-colors"><LinkIcon className="h-3.5 w-3.5" /></button>
                                  <button onClick={() => handleFormat('removeFormat')} title="Clear Formatting" className="p-1.5 text-rose-400/60 hover:text-rose-400 hover:bg-white/5 rounded-md transition-colors ml-auto"><Eraser className="h-3.5 w-3.5" /></button>
                                </div>
                                <style>{`#reply-editor::selection, #reply-editor *::selection { background-color: #14b8a6 !important; color: #ffffff !important; }`}</style>
                                <div 
                                  id="reply-editor"
                                  contentEditable
                                  className="w-full min-h-[120px] bg-transparent px-6 py-4 text-sm font-medium text-white focus:outline-none resize-none empty:before:content-['Direct_entry_to_Sarah_Jenkins...'] empty:before:text-white/20 [&_ul]:list-disc [&_ul]:ml-6 [&_ol]:list-decimal [&_ol]:ml-6 rounded-b-xl overflow-hidden"
                                />
                            </div>
                            <div className="flex justify-between items-center mt-6">
                               <div className="flex gap-3">
                                  <button className="text-white/40 hover:text-white text-[10px] font-bold uppercase tracking-widest transition-all">Templates</button>
                                  <button className="text-white/40 hover:text-white text-[10px] font-bold uppercase tracking-widest transition-all">Variable Input</button>
                               </div>
                               <Button size="md" color="teal" onClick={handleReply} className="px-8 font-black tracking-widest text-[11px] shadow-xl shadow-teal-600/30">DISPATCH MESSAGE</Button>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            ) : (
              <div 
                 key="empty-state"
                 className="h-full flex flex-col items-center justify-center p-20 text-center select-none bg-slate-50/20 dark:bg-transparent"
              >
                 <div className="h-20 w-20 bg-slate-100 dark:bg-slate-800/50 rounded-2xl flex items-center justify-center mb-8 border border-slate-200 dark:border-slate-800">
                    <Mail className="h-8 w-8 text-slate-300 dark:text-slate-600" />
                 </div>
                 <h2 className="text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                   {activeFolder === 'sent' ? 'No Sent Messages' : 
                    activeFolder === 'trash' ? 'Trash is Empty' : 
                    activeFolder === 'spam' ? 'No Spam Detected' : 
                    activeFolder === 'archive' ? 'Archive is Empty' : 
                    'No Email Selected'}
                 </h2>
                 <p className="text-[11px] text-slate-500 mt-4 max-w-[240px] leading-relaxed">
                   {activeFolder === 'sent' ? 'You haven\'t dispatched any messages from this terminal yet.' :
                    activeFolder === 'trash' ? 'No messages have been deleted recently.' :
                    'Select a message from the list to view detailed communication metadata and content.'}
                 </p>
              </div>
            )}
        </section>
      </div>

      {/* Compose Signal Modal */}
      <AnimatePresence>
         {isComposeOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
               <motion.div 
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                 onClick={() => setIsComposeOpen(false)}
                 className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
               />
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9, y: 20 }} 
                 animate={{ opacity: 1, scale: 1, y: 0 }}
                 exit={{ opacity: 0, scale: 0.9, y: 20 }}
                 className="relative w-full max-w-2xl bg-white dark:bg-[#22262b] rounded-lg shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] border border-slate-200 dark:border-slate-800 overflow-hidden"
               >
                  <div className="px-10 py-10 border-b border-white/5 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-black/20">
                     <div>
                        <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-widest">Compose New Email</h3>
                     </div>
                     <button onClick={() => setIsComposeOpen(false)} className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-teal-500 hover:rotate-90 transition-all duration-500">
                        <Plus className="h-6 w-6 rotate-45" />
                     </button>
                  </div>
                  <div className="p-10 space-y-8">
                     <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Destination Address</label>
                        <input 
                           autoFocus
                           type="email" 
                           placeholder="recipient@network.com"
                           className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 py-4 text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none transition-all placeholder:text-slate-400/50"
                           value={newMail.to}
                           onChange={(e) => setNewMail({...newMail, to: e.target.value})}
                        />
                     </div>
                     <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Subject Metadata</label>
                           <input 
                              type="text" 
                              placeholder="Classification or title..."
                              className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 py-4 text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-teal-500 outline-none"
                              value={newMail.subject}
                              onChange={(e) => setNewMail({...newMail, subject: e.target.value})}
                           />
                     </div>
                     <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Content Payload</label>
                        <div className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl focus-within:ring-2 focus-within:ring-teal-500 transition-all relative">
                            <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 dark:border-slate-800 p-2 bg-white/50 dark:bg-black/20" onMouseDown={(e) => e.preventDefault()}>
                               <button onClick={() => handleFormat('undo')} title="Undo" className="p-2 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"><Undo className="h-4 w-4" /></button>
                               <button onClick={() => handleFormat('redo')} title="Redo" className="p-2 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"><Redo className="h-4 w-4" /></button>
                               <div className="w-px h-4 bg-slate-200 dark:bg-slate-800 mx-1" />
                               <button onClick={() => handleFormat('bold')} title="Bold" className="p-2 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"><Bold className="h-4 w-4" /></button>
                               <button onClick={() => handleFormat('italic')} title="Italic" className="p-2 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"><Italic className="h-4 w-4" /></button>
                               <button onClick={() => handleFormat('underline')} title="Underline" className="p-2 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"><Underline className="h-4 w-4" /></button>
                               <div className="w-px h-4 bg-slate-200 dark:bg-slate-800 mx-1" />
                               <div className="flex items-center gap-1.5 px-2">
                                  <button onClick={() => handleFormat('foreColor', '#2dd4bf')} title="Teal Text" className="w-4 h-4 rounded-full bg-[#2dd4bf] ring-1 ring-slate-200 dark:ring-white/10 hover:scale-125 transition-transform" />
                                  <button onClick={() => handleFormat('foreColor', '#f43f5e')} title="Rose Text" className="w-4 h-4 rounded-full bg-[#f43f5e] ring-1 ring-slate-200 dark:ring-white/10 hover:scale-125 transition-transform" />
                                  <button onClick={() => handleFormat('foreColor', '#f59e0b')} title="Amber Text" className="w-4 h-4 rounded-full bg-[#f59e0b] ring-1 ring-slate-200 dark:ring-white/10 hover:scale-125 transition-transform" />
                                  <button onClick={() => handleFormat('foreColor', '#0f172a')} title="Slate Text" className="w-4 h-4 rounded-full bg-[#0f172a] dark:bg-white ring-1 ring-slate-200 dark:ring-white/10 hover:scale-125 transition-transform" />
                               </div>
                               <div className="w-px h-4 bg-slate-200 dark:bg-slate-800 mx-1" />
                               <div className="relative group/size z-50">
                                 <button onMouseDown={(e) => e.preventDefault()} title="Font Size" className="px-2 py-2 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-1 text-[11px] font-bold">
                                   Size <ChevronDown className="h-4 w-4" />
                                 </button>
                                 <div className="absolute top-full left-0 mt-1 w-28 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl py-1 opacity-0 invisible group-hover/size:opacity-100 group-hover/size:visible transition-all">
                                   {[ {label: '10px', val: '1'}, {label: '13px', val: '2'}, {label: '16px', val: '3'}, {label: '18px', val: '4'}, {label: '24px', val: '5'}, {label: '32px', val: '6'}, {label: '48px', val: '7'} ].map(s => (
                                      <button key={s.val} onMouseDown={(e) => { e.preventDefault(); handleFormat('fontSize', s.val); }} className="w-full text-left px-3 py-1.5 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-teal-500 font-medium">
                                        {s.label}
                                      </button>
                                   ))}
                                 </div>
                               </div>
                               <div className="w-px h-4 bg-slate-200 dark:bg-slate-800 mx-1" />
                               <button onClick={() => handleFormat('justifyLeft')} title="Align Left" className="p-2 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"><AlignLeft className="h-4 w-4" /></button>
                               <button onClick={() => handleFormat('justifyCenter')} title="Align Center" className="p-2 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"><AlignCenter className="h-4 w-4" /></button>
                               <button onClick={() => handleFormat('justifyRight')} title="Align Right" className="p-2 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"><AlignRight className="h-4 w-4" /></button>
                               <div className="w-px h-4 bg-slate-200 dark:bg-slate-800 mx-1" />
                               <button onClick={() => handleFormat('insertUnorderedList')} title="Bullet List" className="p-2 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"><List className="h-4 w-4" /></button>
                               <button onClick={() => handleFormat('insertOrderedList')} title="Numbered List" className="p-2 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"><ListOrdered className="h-4 w-4" /></button>
                               <button onClick={() => handleFormat('createLink')} title="Insert Link" className="p-2 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors"><LinkIcon className="h-4 w-4" /></button>
                               <button onClick={() => handleFormat('removeFormat')} title="Clear Formatting" className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors ml-auto"><Eraser className="h-4 w-4" /></button>
                            </div>
                            <style>{`#compose-editor::selection, #compose-editor *::selection { background-color: #14b8a6 !important; color: #ffffff !important; }`}</style>
                            <div 
                               id="compose-editor"
                               contentEditable
                               className="w-full min-h-[200px] bg-transparent px-6 py-5 text-sm font-bold text-slate-900 dark:text-white outline-none resize-none empty:before:content-['Enter_your_message_body...'] empty:before:text-slate-400/50 [&_ul]:list-disc [&_ul]:ml-6 [&_ol]:list-decimal [&_ol]:ml-6 rounded-b-2xl overflow-hidden"
                            />
                         </div>
                     </div>
                  </div>
                  <div className="p-10 pt-4 flex gap-4">
                     <Button fullWidth variant="solid" color="teal" onClick={handleCompose} className="py-5 text-[11px] font-black tracking-[0.2em] uppercase shadow-2xl shadow-teal-500/30">DISPATCH SIGNAL</Button>
                     <Button variant="ghost" color="slate" onClick={() => setIsComposeOpen(false)} className="px-10 py-5 text-[11px] font-black tracking-widest uppercase opacity-60 hover:opacity-100 transition-opacity">CANCEL</Button>
                   </div>
                </motion.div>
             </div>
         )}
      </AnimatePresence>
    </div>
  );
}
