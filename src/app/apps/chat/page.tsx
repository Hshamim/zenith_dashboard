"use client";

import React, { useState, useRef, useEffect } from 'react';
import PageHeader from '@/components/PageHeader';
import { 
  Search, 
  MoreVertical, 
  Send, 
  Paperclip, 
  Smile, 
  Phone, 
  Video, 
  Info,
  Circle,
  Plus,
  Settings,
  X,
  CheckCheck,
  Menu,
  ChevronLeft,
  Download,
  FileText,
  File,
  Image as ImageIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import IconButton from '@/components/ui/IconButton';
import Input, { Textarea } from '@/components/ui/Input';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatFile {
  name: string;
  size: string;
  type: string;
}

interface Message {
  id: number;
  senderId: number;
  text: string;
  time: string;
  isMe: boolean;
  file?: ChatFile;
}

// Mock Data
const contacts = [
  { id: 1, name: 'Sarah Jenkins', avatar: 'SJ', status: 'online', lastMessage: 'The new designs look amazing!', time: '10 min ago', unread: 2 },
  { id: 2, name: 'Johnathan Doe', avatar: 'JD', status: 'away', lastMessage: 'Meeting rescheduled to 2 PM', time: '1 hour ago', unread: 0 },
  { id: 3, name: 'Alex Rivera', avatar: 'AR', status: 'online', lastMessage: 'Can you review the PR?', time: '2 hours ago', unread: 0 },
  { id: 4, name: 'AWS Support', avatar: 'AW', status: 'offline', lastMessage: 'Ticket #1024 has been resolved.', time: '5 hours ago', unread: 0 },
  { id: 5, name: 'Emily Chen', avatar: 'EC', status: 'online', lastMessage: 'Dinner tonight?', time: 'Yesterday', unread: 0 },
];

const initialMessages: Message[] = [
  { id: 1, senderId: 1, text: 'Hi! Have you seen the latest design updates?', time: '10:05 AM', isMe: false },
  { id: 2, senderId: 0, text: 'Hey Sarah, just checking them now. The typography looks much cleaner.', time: '10:10 AM', isMe: true },
  { id: 3, senderId: 1, text: 'Glad you like it! I worked on the letter spacing specifically.', time: '10:11 AM', isMe: false },
  { id: 4, senderId: 1, text: 'The new designs look amazing!', time: '10:15 AM', isMe: false },
];

export default function ChatPage() {
  const [selectedContactId, setSelectedContactId] = useState(1);
  const [contactsList, setContactsList] = useState(contacts);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [isEmojiOpen, setIsEmojiOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isNewChatOpen, setIsNewChatOpen] = useState(false);
  const [isAttachmentOpen, setIsAttachmentOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [mobileView, setMobileView] = useState<'contacts' | 'chat'>('contacts');
  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedContact = contactsList.find(c => c.id === selectedContactId);

  const filteredContacts = contactsList.filter(contact => 
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg = {
      id: messages.length + 1,
      senderId: 0,
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    setMessages([...messages, msg]);
    setNewMessage('');
  };

  const handleAddContact = (name: string) => {
    if (contactsList.some(c => c.name === name)) {
      const existing = contactsList.find(c => c.name === name);
      if (existing) setSelectedContactId(existing.id);
      setIsNewChatOpen(false);
      return;
    }
    const newContact = {
      id: contactsList.length + 1,
      name,
      avatar: name.split(' ').map(n => n[0]).join(''),
      status: 'offline',
      lastMessage: 'Started a new conversation',
      time: 'Just now',
      unread: 0
    };
    setContactsList([newContact, ...contactsList]);
    setSelectedContactId(newContact.id);
    setIsNewChatOpen(false);
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Simulate upload with a new message
    const msg = {
      id: messages.length + 1,
      senderId: 0,
      text: '', // Empty text for file-only messages
      file: {
        name: file.name,
        size: (file.size / 1024).toFixed(1) + ' KB',
        type: file.type
      },
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    setMessages([...messages, msg]);
    setIsAttachmentOpen(false);
    
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="w-full h-[calc(100vh-150px)] min-h-[620px] flex flex-col">
      <PageHeader
        title="Chat"
        subtitle="Message teammates and customers in real time."
        breadcrumbs={["Zenith", "Apps", "Chat"]}
        className="mb-6"
      />
    <div className="flex-1 min-h-0 flex bg-slate-50 dark:bg-[#1a1d21]/50 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden relative">
      <AnimatePresence>
        {isMobileSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileSidebarOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.aside 
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              className="fixed inset-y-0 left-0 w-80 bg-white/90 dark:bg-[#22262b]/90 backdrop-blur-xl z-50 flex flex-col md:hidden border-r border-slate-200 dark:border-slate-800"
            >
              <div className="p-6 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between mb-6">
                   <h2 className="text-xl font-bold text-slate-900 dark:text-white">Messages</h2>
                   <IconButton icon={X} label="Close contacts" size="md" onClick={() => setIsMobileSidebarOpen(false)} />
                </div>
                <Input
                  icon={Search}
                  type="text"
                  placeholder="Search contacts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {filteredContacts.map(contact => (
                  <div
                    key={contact.id}
                    onClick={() => {
                      setSelectedContactId(contact.id);
                      setIsMobileSidebarOpen(false);
                      setMobileView('chat');
                    }}
                    className={cn(
                      "p-4 border-b border-slate-50 dark:border-slate-800/30 cursor-pointer transition-all hover:bg-slate-50 dark:hover:bg-slate-800/40 flex items-center gap-4 relative",
                      selectedContactId === contact.id && "bg-slate-100 dark:bg-slate-800/60"
                    )}
                  >
                    {selectedContactId === contact.id && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-500" />
                    )}
                    <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300">
                      {contact.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                       <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate tracking-tight">{contact.name}</h4>
                       <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{contact.lastMessage}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Contact List Sidebar (Desktop) */}
      <aside className={cn(
        "w-80 border-r border-slate-200 dark:border-slate-800 flex-col bg-white/70 dark:bg-[#22262b]/70 backdrop-blur-xl",
        mobileView === 'chat' ? 'hidden lg:flex' : 'flex'
      )}>
        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-6">
             <h2 className="text-xl font-bold text-slate-900 dark:text-white">Messages</h2>
             <div className="flex gap-1">
                <IconButton
                    icon={Settings}
                    label="Settings"
                    color={isSettingsOpen ? "teal" : "slate"}
                    active={isSettingsOpen}
                    onClick={() => setIsSettingsOpen(true)}
                />
                <IconButton
                    icon={Plus}
                    label="New conversation"
                    variant="solid"
                    color="teal"
                    onClick={() => setIsNewChatOpen(true)}
                />
             </div>
          </div>
          <Input
            icon={Search}
            type="text"
            placeholder="Search contacts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {filteredContacts.map(contact => (
            <div
              key={contact.id}
              onClick={() => {
                setSelectedContactId(contact.id);
                if (window.innerWidth < 1024) setMobileView('chat');
              }}
              className={cn(
                "p-4 border-b border-slate-50 dark:border-slate-800/30 cursor-pointer transition-all hover:bg-slate-50 dark:hover:bg-slate-800/40 flex items-center gap-4 relative",
                selectedContactId === contact.id && "bg-slate-100 dark:bg-slate-800/60"
              )}
            >
              {selectedContactId === contact.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-500" />
              )}
              <div className="relative">
                 <div className="h-12 w-12 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-600 dark:text-slate-300 shadow-sm">
                    {contact.avatar}
                 </div>
                 <div className={cn(
                   "absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white dark:border-[#22262b] shadow-sm",
                   contact.status === 'online' ? "bg-teal-500 shadow-[0_0_8px_rgba(20,184,166,0.4)]" : contact.status === 'away' ? "bg-amber-500" : "bg-slate-400"
                 )} />
              </div>
              <div className="flex-1 min-w-0">
                 <div className="flex justify-between items-center mb-1">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate tracking-tight">{contact.name}</h4>
                    <span className="text-[11px] text-slate-400 font-bold">{contact.time}</span>
                 </div>
                 <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate pr-2">{contact.lastMessage}</p>
                    {contact.unread > 0 && (
                      <span className="h-4 w-4 bg-teal-600 text-[11px] font-bold text-white flex items-center justify-center rounded-full">
                        {contact.unread}
                      </span>
                    )}
                 </div>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Chat Area */}
      <section className={cn(
        "flex-1 flex flex-row bg-slate-50/10 dark:bg-[#1a1d21]/20 relative overflow-hidden",
        mobileView === 'contacts' ? 'hidden lg:flex' : 'flex'
      )}>
        {selectedContact ? (
          <>
            <div className="flex-1 flex flex-col min-w-0 h-full relative">
               {/* Chat Top Bar */}
               <header className="h-[70px] bg-white/70 dark:bg-[#22262b]/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 px-4 md:px-6 flex items-center justify-between sticky top-0 z-10 shrink-0">
                  <div className="flex items-center gap-4">
                     <IconButton
                       icon={ChevronLeft}
                       label="Back to contacts"
                       size="md"
                       onClick={() => setMobileView('contacts')}
                       className="lg:hidden -ml-2"
                     />
                     <IconButton
                       icon={Menu}
                       label="Open contacts"
                       size="md"
                       onClick={() => setIsMobileSidebarOpen(true)}
                       className="lg:hidden"
                     />
                     <div className="relative">
                       <div className="h-10 w-10 rounded-full bg-teal-600/10 flex items-center justify-center text-teal-600 font-bold">
                          {selectedContact.avatar}
                       </div>
                     </div>
                     <div>
                       <h3 className="text-sm font-bold text-slate-900 dark:text-white">{selectedContact.name}</h3>
                       <div className="flex items-center gap-1.5 mt-0.5">
                          <Circle className={cn("h-1.5 w-1.5 fill-current", selectedContact.status === 'online' ? "text-teal-500" : "text-slate-400")} />
                          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{selectedContact.status}</span>
                       </div>
                     </div>
                  </div>
                  <div className="flex items-center gap-1">
                     <IconButton icon={Phone} label="Voice call" size="md" />
                     <IconButton icon={Video} label="Video call" size="md" />
                     <IconButton
                        icon={Info}
                        label="Contact info"
                        size="md"
                        color={isInfoOpen ? "teal" : "slate"}
                        active={isInfoOpen}
                        onClick={() => setIsInfoOpen(!isInfoOpen)}
                     />
                     <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-2" />
                     <IconButton icon={MoreVertical} label="More options" size="md" />
                  </div>
               </header>

               {/* Messages Thread */}
               <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 custom-scrollbar bg-slate-50/50 dark:bg-transparent">
                 <div className="flex justify-center mb-8">
                   <span className="px-3 py-1 bg-slate-200/50 dark:bg-slate-800/50 rounded-full text-[11px] font-bold text-slate-400 uppercase tracking-wider">Today</span>
                 </div>
                 
                 {messages.map((msg) => (
                   <div 
                     key={msg.id} 
                     className={cn(
                       "flex flex-col max-w-[80%] md:max-w-[70%]",
                       msg.isMe ? "ml-auto items-end" : "mr-auto items-start"
                     )}
                   >
                     <div className={cn(
                       "p-4 rounded-2xl shadow-sm border text-sm relative group transition-all",
                       msg.isMe 
                         ? "bg-linear-to-br from-teal-500 to-teal-600 text-white rounded-tr-none border-teal-400 shadow-teal-500/10" 
                         : "bg-white dark:bg-[#32363b] text-slate-700 dark:text-slate-200 border-slate-100 dark:border-slate-800 rounded-tl-none shadow-slate-900/5 group-hover:border-teal-500/30"
                     )}>
                       {msg.text}
                       
                       {msg.file && (
                         <div className={cn(
                           "flex items-center gap-3 p-3 rounded-xl border bg-white/5",
                           msg.isMe ? "border-white/20" : "border-slate-200 dark:border-slate-700"
                         )}>
                           <div className={cn(
                             "h-10 w-10 rounded-lg flex items-center justify-center",
                             msg.isMe ? "bg-white/20 text-white" : "bg-teal-500/10 text-teal-600"
                           )}>
                             {msg.file?.type?.includes('image') ? <ImageIcon className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
                           </div>
                           <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold truncate">{msg.file?.name}</p>
                              <p className={cn("text-[11px] uppercase font-bold opacity-60", msg.isMe ? "text-white/80" : "text-slate-400")}>{msg.file?.size}</p>
                           </div>
                           <IconButton
                             icon={Download}
                             label="Download file"
                             size="xs"
                             color={msg.isMe ? "white" : "teal"}
                             className="opacity-0 group-hover:opacity-100 transition-opacity"
                             onClick={() => msg.file && alert(`Downloading ${msg.file.name}...`)}
                           />
                         </div>
                       )}
                       
                       {/* Message Actions (Subtle on hover) */}
                       <div className={cn(
                         "absolute top-0 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap",
                         msg.isMe ? "right-full mr-2" : "left-full ml-2"
                       )}>
                         <IconButton icon={Smile} label="Add reaction" size="xs" />
                       </div>
                     </div>
                     <div className="flex items-center gap-1.5 mt-2">
                        <span className="text-[11px] font-bold text-slate-400 uppercase">{msg.time}</span>
                        {msg.isMe && <CheckCheck className="h-3 w-3 text-teal-500" />}
                     </div>
                   </div>
                 ))}
                 <div ref={chatEndRef} />
               </div>

               {/* Message Input */}
               <div className="p-6 bg-white/70 dark:bg-[#22262b]/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 shrink-0">
                  <form onSubmit={handleSendMessage} className="flex items-end gap-4 relative">
                     <div className="flex items-center gap-1 mb-1">
                       <div className="relative">
                          <IconButton
                            icon={Plus}
                            label="More actions"
                            color={isAttachmentOpen ? "teal" : "slate"}
                            active={isAttachmentOpen}
                            onClick={() => setIsAttachmentOpen(!isAttachmentOpen)}
                          />
                          <AnimatePresence>
                            {isAttachmentOpen && (
                              <motion.div 
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                className="absolute bottom-full mb-4 left-0 p-2 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 z-50 flex flex-col w-48 overflow-hidden"
                              >
                                {[
                                  { icon: Paperclip, label: 'Upload File', color: 'text-blue-500', onClick: triggerFileUpload },
                                  { icon: Smile, label: 'Emoji Tray', color: 'text-amber-500', onClick: () => { setIsEmojiOpen(true); setIsAttachmentOpen(false); } },
                                  { icon: Settings, label: 'Configuration', color: 'text-slate-500', onClick: () => { setIsSettingsOpen(true); setIsAttachmentOpen(false); } }
                                ].map((item, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    className="flex items-center gap-3 w-full p-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors text-left group"
                                    onClick={item.onClick}
                                  >
                                    <item.icon className={cn("h-4 w-4", item.color)} />
                                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{item.label}</span>
                                  </button>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                       </div>
                       <div className="relative">
                          <IconButton
                            icon={Smile}
                            label="Emoji"
                            color={isEmojiOpen ? "teal" : "slate"}
                            active={isEmojiOpen}
                            onClick={() => setIsEmojiOpen(!isEmojiOpen)}
                          />
                          
                          <AnimatePresence>
                            {isEmojiOpen && (
                              <motion.div 
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                className="absolute bottom-full mb-4 left-0 p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 z-50 grid grid-cols-6 gap-2 w-max"
                              >
                                {['😊', '😂', '🔥', '🚀', '✨', '👍', '🙏', '❤️', '✅', '👋', '🎉', '💡'].map(emoji => (
                                  <button
                                    key={emoji}
                                    type="button"
                                    onClick={() => {
                                      setNewMessage(prev => prev + emoji);
                                      setIsEmojiOpen(false);
                                    }}
                                    className="h-8 w-8 flex items-center justify-center text-lg hover:bg-slate-100 dark:hover:bg-slate-700/50 rounded-lg transition-colors"
                                  >
                                    {emoji}
                                  </button>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                       </div>
                     </div>
                     <div className="flex-1 relative">
                        <Textarea
                           value={newMessage}
                           onChange={(e) => setNewMessage(e.target.value)}
                           onKeyDown={(e) => {
                             if (e.key === 'Enter' && !e.shiftKey) {
                               e.preventDefault();
                               handleSendMessage(e);
                             }
                           }}
                           placeholder="Type a message..."
                           className="resize-none max-h-32"
                           rows={1}
                        />
                     </div>
                      <div className="flex items-center gap-2 mb-1">
                        <input 
                          type="file" 
                          ref={fileInputRef} 
                          onChange={handleFileUpload} 
                          className="hidden" 
                        />
                        <IconButton
                          icon={Paperclip}
                          label="Attach file"
                          onClick={triggerFileUpload}
                        />
                        <IconButton
                          type="submit"
                          icon={Send}
                          label="Send message"
                          size="lg"
                          variant="solid"
                          color="teal"
                          disabled={!newMessage.trim()}
                        />
                     </div>
                  </form>
               </div>
            </div>

            {/* Contact Info Slide-over */}
            <AnimatePresence>
               {isInfoOpen && selectedContact && (
                 <motion.aside
                   initial={{ x: '100%' }}
                   animate={{ x: 0 }}
                   exit={{ x: '100%' }}
                   transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                   className="w-80 h-full bg-white dark:bg-[#22262b] border-l border-slate-200 dark:border-slate-800 flex flex-col shadow-2xl relative z-20 shrink-0"
                 >
                   <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-800/20 shrink-0">
                     <h3 className="text-sm font-bold text-slate-900 dark:text-white">Contact Info</h3>
                     <IconButton icon={X} label="Close contact info" size="md" onClick={() => setIsInfoOpen(false)} />
                   </div>
                   
                   <div className="flex-1 overflow-y-auto p-8 flex flex-col items-center text-center custom-scrollbar">
                     <div className="h-24 w-24 rounded-full bg-teal-600/10 flex items-center justify-center text-teal-600 font-bold text-2xl mb-6 ring-4 ring-teal-500/5 shadow-sm">
                       {selectedContact.avatar}
                     </div>
                     <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">{selectedContact.name}</h2>
                     <div className="flex items-center gap-2 mb-8">
                        <Circle className={cn("h-2 w-2 fill-current", selectedContact.status === 'online' ? "text-teal-500 animate-pulse" : "text-slate-400")} />
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{selectedContact.status}</span>
                     </div>
                     
                     <div className="w-full space-y-6 text-left">
                        <div>
                          <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">About</label>
                          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            Professional Product Architect & UI Specialist. Contributing to next-gen communication protocols.
                          </p>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3">
                           <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                             <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1 opacity-60">Shared Files</span>
                             <span className="text-lg font-bold text-slate-900 dark:text-white">124</span>
                           </div>
                           <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                             <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1 opacity-60">Groups</span>
                             <span className="text-lg font-bold text-slate-900 dark:text-white">3</span>
                           </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                           <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-3">Settings</label>
                           <div className="space-y-2">
                              <Button variant="ghost" color="slate" size="xs" className="w-full justify-start">Mute Notifications</Button>
                              <Button variant="ghost" color="rose" size="xs" className="w-full justify-start">Block Contact</Button>
                           </div>
                        </div>
                     </div>
                   </div>
                 </motion.aside>
               )}
            </AnimatePresence>
          </>
        ) : (
          <div className="h-full flex-1 flex flex-col items-center justify-center p-12 text-center opacity-30 select-none">
             <div className="h-24 w-24 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                <Send className="h-10 w-10 text-slate-400" />
             </div>
             <h2 className="text-xl font-bold text-slate-500">Select a conversation</h2>
             <p className="text-sm mt-2 text-slate-400 max-w-xs">Start a real-time communication stream with your network.</p>
          </div>
        )}
      </section>
      {/* Settings Slide-over */}
      <AnimatePresence>
        {isSettingsOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsSettingsOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-70"
            />
            <motion.aside
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              className="fixed inset-y-0 right-0 w-80 bg-white dark:bg-[#22262b] border-l border-slate-200 dark:border-slate-800 z-80 flex flex-col shadow-2xl"
            >
              <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">App Settings</h3>
                <IconButton icon={X} label="Close settings" size="md" onClick={() => setIsSettingsOpen(false)} />
              </div>
              <div className="p-8 space-y-8 overflow-y-auto custom-scrollbar">
                <div className="space-y-4">
                   <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Appearance</label>
                   <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">Professional Dark Mode</span>
                      <div 
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        className={cn(
                          "h-6 w-11 rounded-full relative p-1 cursor-pointer transition-colors duration-200",
                          isDarkMode ? "bg-teal-500" : "bg-slate-300 dark:bg-slate-700"
                        )}
                      >
                        <motion.div 
                          animate={{ x: isDarkMode ? 20 : 0 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                          className="h-4 w-4 bg-white rounded-full shadow-sm" 
                        />
                      </div>
                   </div>
                </div>
                <div className="space-y-4">
                   <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Notifications</label>
                   <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">Desktop Alerts</span>
                      <div className="h-6 w-11 bg-teal-500 rounded-full relative p-1 cursor-pointer">
                        <div className="h-4 w-4 bg-white rounded-full absolute right-1" />
                      </div>
                   </div>
                </div>
                <div className="space-y-4">
                   <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Security</label>
                   <div className="space-y-2">
                     <Button variant="ghost" color="slate" size="xs" className="w-full justify-start">End-to-End Encryption</Button>
                     <Button variant="ghost" color="slate" size="xs" className="w-full justify-start">Privacy Controls</Button>
                   </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* New Conversation Modal (Plus Icon) */}
      <AnimatePresence>
        {isNewChatOpen && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsNewChatOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white dark:bg-[#22262b] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">New Conversation</h3>
                <p className="text-sm text-slate-500">Search for a member of your network to start chatting.</p>
              </div>
              <div className="p-8">
                <Input
                  icon={Search}
                  size="lg"
                  type="text"
                  placeholder="Search by name or email..."
                  wrapperClassName="mb-6"
                />
                <div className="space-y-2">
                   {['Sarah Jenkins', 'John Doe', 'Michael Watts', 'Elena Soroka'].map(name => (
                     <button 
                       key={name} 
                       onClick={() => handleAddContact(name)}
                       className="w-full p-4 flex items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-2xl transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700 group text-left"
                     >
                        <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-500">{name[0]}</div>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{name}</span>
                        <div className="ml-auto opacity-0 group-hover:opacity-100"><Plus className="h-4 w-4 text-teal-500" /></div>
                     </button>
                   ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
    </div>
  );
}
