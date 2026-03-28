"use client";

import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import { 
  Folder, 
  File, 
  FileText, 
  Image as ImageIcon, 
  Video, 
  Music, 
  MoreVertical, 
  Plus, 
  Search, 
  Grid, 
  List, 
  Filter,
  Download,
  Trash2,
  Share2,
  HardDrive,
  Cloud,
  ChevronRight,
  Clock,
  Star
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { motion } from 'framer-motion';

// Mock Data
const storageStats = [
  { name: 'Documents', type: 'doc', size: '12.4 GB', count: 1240, color: 'bg-teal-500', icon: FileText },
  { name: 'Images', type: 'image', size: '24.8 GB', count: 850, color: 'bg-amber-500', icon: ImageIcon },
  { name: 'Videos', type: 'video', size: '48.2 GB', count: 120, color: 'bg-rose-500', icon: Video },
  { name: 'Others', type: 'other', size: '8.4 GB', count: 450, color: 'bg-slate-400', icon: Folder },
];

const folders = [
  { name: 'Projects', items: 24, size: '2.4 GB', updated: '2 days ago' },
  { name: 'Assets', items: 156, size: '1.2 GB', updated: 'Today' },
  { name: 'Personal', items: 12, size: '450 MB', updated: 'Yesterday' },
  { name: 'Templates', items: 8, size: '120 MB', updated: 'Oct 12' },
];

const files = [
  { name: 'Quarterly_Report_Q4.pdf', type: 'doc', size: '2.4 MB', updated: '10:45 AM', icon: FileText, starred: true },
  { name: 'Main_Dashboard_Final.png', type: 'image', size: '8.2 MB', updated: '09:12 AM', icon: ImageIcon, starred: false },
  { name: 'Marketing_Pitch_Video.mp4', type: 'video', size: '124.5 MB', updated: 'Yesterday', icon: Video, starred: true },
  { name: 'Brand_Guidelines_v2.pdf', type: 'doc', size: '12.8 MB', updated: 'Oct 22', icon: FileText, starred: false },
  { name: 'User_Feedback_raw.csv', type: 'doc', size: '1.2 MB', updated: 'Oct 20', icon: FileText, starred: false },
];

export default function FileManagerPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [fileList, setFileList] = useState(files);
  const [folderList, setFolderList] = useState(folders);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const FileManagerSkeleton = () => (
    <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-white dark:bg-[#22262b] p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-md">
                    <div className="h-10 w-10 bg-slate-50 dark:bg-slate-800 rounded-lg mb-4" />
                    <div className="h-4 w-24 bg-slate-100 dark:bg-slate-800 rounded-md mb-2" />
                    <div className="h-3 w-32 bg-slate-50 dark:bg-slate-800/50 rounded-md" />
                </div>
            ))}
        </div>
        <div className="bg-white dark:bg-[#22262b] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl p-6">
            <div className="h-4 w-48 bg-slate-100 dark:bg-slate-800 rounded-md mb-8" />
            {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="bg-slate-50 dark:bg-[#1a1d21]/50 rounded-xl border border-slate-100 dark:border-slate-800 p-4">
                            <div className="h-24 w-full bg-slate-100 dark:bg-slate-800 rounded-lg mb-4" />
                            <div className="space-y-2">
                                <div className="h-4 w-3/4 bg-slate-100 dark:bg-slate-800 rounded-md" />
                                <div className="h-3 w-1/2 bg-slate-50 dark:bg-slate-800/50 rounded-md" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="space-y-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex items-center justify-between py-4 border-b border-slate-100 dark:border-slate-800/50">
                            <div className="flex items-center gap-3">
                                <div className="h-9 w-9 bg-slate-100 dark:bg-slate-800 rounded-lg" />
                                <div className="space-y-1">
                                    <div className="h-4 w-48 bg-slate-100 dark:bg-slate-800 rounded-md" />
                                    <div className="h-2 w-24 bg-slate-50 dark:bg-slate-800/50 rounded-md" />
                                </div>
                            </div>
                            <div className="h-4 w-12 bg-slate-50 dark:bg-slate-800/50 rounded-md" />
                        </div>
                    ))}
                </div>
            )}
        </div>
    </div>
  );

  // Handlers
  const handleDeleteFile = (fileName: string) => {
    setFileList(prev => prev.filter(f => f.name !== fileName));
  };

  const toggleStar = (fileName: string) => {
    setFileList(prev => prev.map(f => 
      f.name === fileName ? { ...f, starred: !f.starred } : f
    ));
  };

  const handleUpload = () => {
    const newFile = {
      name: `New_Upload_${Math.floor(Math.random() * 1000)}.pdf`,
      type: 'doc',
      size: '1.2 MB',
      updated: 'Just now',
      icon: FileText,
      starred: false
    };
    setFileList(prev => [newFile, ...prev]);
  };

  // Filtered lists
  const filteredFolders = folderList.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const filteredFiles = fileList.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <PageHeader 
          title="File Manager" 
          breadcrumbs={["Zenith", "Apps", "Files"]} 
        />
        <div className="flex items-center gap-3">
            <Button variant="outline" color="slate" icon={Cloud}>Cloud Sync</Button>
            <Button 
              variant="solid" 
              color="teal" 
              icon={Plus}
              onClick={handleUpload}
            >
              Upload
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Left: Storage Stats & Navigation */}
        <div className="space-y-6">
           <div className="bg-white dark:bg-[#22262b] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl p-6">
              <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest mb-6">Storage Usage</h3>
              
              <div className="relative h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-6 flex">
                 <div className="h-full bg-teal-500 w-[20%]" />
                 <div className="h-full bg-amber-500 w-[30%]" />
                 <div className="h-full bg-rose-500 w-[40%]" />
              </div>

              <div className="space-y-4">
                 {storageStats.map(stat => (
                    <div key={stat.name} className="flex items-center justify-between group cursor-pointer">
                       <div className="flex items-center gap-3">
                          <div className={cn("h-8 w-8 rounded-lg flex items-center justify-center text-white shadow-sm", stat.color)}>
                             <stat.icon className="h-4 w-4" />
                          </div>
                          <div>
                             <p className="text-xs font-bold text-slate-900 dark:text-white">{stat.name}</p>
                             <p className="text-[10px] text-slate-400 uppercase font-bold">{stat.count} Files</p>
                          </div>
                       </div>
                       <p className="text-xs font-black text-slate-700 dark:text-slate-300">{stat.size}</p>
                    </div>
                 ))}
              </div>

              <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
                 <div className="bg-teal-600 rounded-xl p-4 text-white relative overflow-hidden group">
                    <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-all duration-700" />
                    <p className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-80">Free Upgrade</p>
                    <p className="text-sm font-bold mb-3 italic">"Unlock 1TB of redundant storage."</p>
                    <Button variant="solid" color="white" size="xs" className="text-teal-600 font-black">GET OFFER</Button>
                 </div>
              </div>
           </div>

           <div className="bg-white dark:bg-[#22262b] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl p-4">
              <nav className="space-y-1">
                 {['All Files', 'Recent', 'Starred', 'Shared', 'Trash'].map((item, i) => (
                    <button 
                      key={item} 
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-bold transition-all uppercase tracking-widest",
                        i === 0 ? "bg-teal-500/10 text-teal-600" : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800"
                      )}
                    >
                       <Folder className="h-4 w-4" />
                       {item}
                    </button>
                 ))}
              </nav>
           </div>
        </div>

        {/* Right: Explorer */}
        <div className="xl:col-span-3 space-y-6">
           {/* Explorer Toolbar */}
           <div className="bg-white dark:bg-[#22262b] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                 <div className="relative max-w-sm flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input 
                      type="text" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Locate file..." 
                      className="w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 font-medium"
                    />
                 </div>
                 <Button variant="ghost" color="slate" size="xs" icon={Filter} className="p-2" />
              </div>
              <div className="flex items-center gap-2">
                 <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                    <button 
                      disabled={isLoading}
                      onClick={() => setViewMode('grid')}
                      className={cn("p-1.5 rounded transition-all", viewMode === 'grid' ? "bg-white dark:bg-[#22262b] shadow-sm text-teal-600" : "text-slate-400")}
                    >
                       <Grid className="h-4 w-4" />
                    </button>
                    <button 
                      disabled={isLoading}
                      onClick={() => setViewMode('list')}
                      className={cn("p-1.5 rounded transition-all", viewMode === 'list' ? "bg-white dark:bg-[#22262b] shadow-sm text-teal-600" : "text-slate-400")}
                    >
                       <List className="h-4 w-4" />
                    </button>
                 </div>
              </div>
           </div>

           {isLoading ? (
               <FileManagerSkeleton />
           ) : (
               <>
                {/* Quick Folders */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {filteredFolders.map(folder => (
                        <div key={folder.name} className="bg-white dark:bg-[#22262b] p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-md group hover:border-teal-500 transition-all cursor-pointer">
                            <div className="flex justify-between items-start mb-4">
                                <div className="h-10 w-10 bg-teal-500/10 rounded-lg flex items-center justify-center text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-all shadow-sm">
                                    <Folder className="h-6 w-6" />
                                </div>
                                <Button variant="ghost" color="slate" size="xs" icon={MoreVertical} className="p-1 opacity-0 group-hover:opacity-100" />
                            </div>
                            <h4 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-tight mb-1">{folder.name}</h4>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{folder.items} Items • {folder.size}</p>
                        </div>
                    ))}
                </div>

                {/* Files Table / Grid */}
                <div className="bg-white dark:bg-[#22262b] rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#1a1d21]/30 flex justify-between items-center">
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                            {viewMode === 'grid' ? 'Objects Gallery' : 'Recent Objects'}
                        </h3>
                        <span className="text-[10px] font-bold text-teal-600 hover:underline cursor-pointer">View Archive</span>
                    </div>
                    
                    <div className="p-6">
                        {viewMode === 'list' ? (
                        <div className="-mx-6 -my-6">
                            <Table>
                                <TableHeader>
                                    <TableRow className="border-b border-slate-100 dark:border-slate-800/50">
                                        <TableHead>Name</TableHead>
                                        <TableHead>Size</TableHead>
                                        <TableHead>Modified</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredFiles.map(file => (
                                    <TableRow key={file.name} className="group cursor-pointer">
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div className={cn(
                                                "h-9 w-9 rounded-lg flex items-center justify-center border",
                                                file.type === 'doc' && "text-teal-600 bg-teal-50 border-teal-100 dark:bg-teal-900/10 dark:border-teal-900/20",
                                                file.type === 'image' && "text-amber-600 bg-amber-50 border-amber-100 dark:bg-amber-900/10 dark:border-amber-900/20",
                                                file.type === 'video' && "text-rose-600 bg-rose-50 border-rose-100 dark:bg-rose-900/10 dark:border-rose-900/20",
                                                )}>
                                                    <file.icon className="h-5 w-5" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-teal-600 transition-colors truncate">{file.name}</p>
                                                    {file.starred && (
                                                    <span className="text-[9px] font-black text-amber-500 uppercase flex items-center gap-1 mt-0.5">
                                                        <Star className="h-2 w-2 fill-current" /> Priority Object
                                                    </span>
                                                    )}
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-slate-500 dark:text-slate-400">{file.size}</TableCell>
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-tighter">{file.updated}</span>
                                                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">2026-10-24</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Button 
                                                variant="ghost" 
                                                color="slate" 
                                                size="xs" 
                                                icon={Star} 
                                                className={cn("p-2", file.starred && "text-amber-500")}
                                                onClick={(e) => { e.stopPropagation(); toggleStar(file.name); }} 
                                                />
                                                <Button variant="ghost" color="slate" size="xs" icon={Download} className="p-2" />
                                                <Button 
                                                variant="ghost" 
                                                color="slate" 
                                                size="xs" 
                                                icon={Trash2} 
                                                className="p-2 hover:text-rose-500 transition-colors" 
                                                onClick={(e) => { e.stopPropagation(); handleDeleteFile(file.name); }}
                                                />
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                        ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredFiles.map(file => (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                key={file.name} 
                                className="group bg-slate-50 dark:bg-[#1a1d21]/50 rounded-xl border border-slate-100 dark:border-slate-800 p-4 hover:border-teal-500/50 hover:shadow-lg transition-all cursor-pointer relative"
                            >
                                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                                <Button 
                                    variant="ghost" 
                                    color="slate" 
                                    size="xs" 
                                    icon={Star} 
                                    className={cn("p-1.5 h-7 w-7", file.starred && "text-amber-500 opacity-100")}
                                    onClick={(e) => { e.stopPropagation(); toggleStar(file.name); }} 
                                />
                                <Button 
                                    variant="ghost" 
                                    color="slate" 
                                    size="xs" 
                                    icon={Trash2} 
                                    className="p-1.5 h-7 w-7 hover:text-rose-500 transition-colors" 
                                    onClick={(e) => { e.stopPropagation(); handleDeleteFile(file.name); }}
                                />
                                </div>

                                <div className={cn(
                                "h-24 w-full rounded-lg mb-4 flex items-center justify-center border",
                                file.type === 'doc' && "text-teal-600 bg-teal-50 border-teal-100 dark:bg-teal-900/10 dark:border-teal-900/20",
                                file.type === 'image' && "text-amber-600 bg-amber-50 border-amber-100 dark:bg-amber-900/10 dark:border-amber-900/20",
                                file.type === 'video' && "text-rose-600 bg-rose-50 border-rose-100 dark:bg-rose-900/10 dark:border-rose-900/20",
                                )}>
                                <file.icon className="h-10 w-10" />
                                </div>
                                
                                <div className="space-y-1">
                                <p className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-teal-600 transition-colors">{file.name}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{file.size}</span>
                                    <span className="text-[10px] font-bold text-slate-500">{file.updated}</span>
                                </div>
                                </div>
                            </motion.div>
                            ))}
                        </div>
                        )}
                    </div>
                </div>
               </>
           )}
        </div>
      </div>
    </div>
  );
}
