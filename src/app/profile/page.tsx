"use client";

import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import { 
  User, 
  Mail, 
  MapPin, 
  Briefcase, 
  Calendar, 
  Camera, 
  Settings, 
  CheckCircle2, 
  Clock, 
  Layout, 
  Layers, 
  Box,
  ChevronRight,
  ExternalLink,
  Shield,
  Smartphone
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import { useAuth } from '@/components/AuthProvider';

export default function ProfilePage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('Overview');

  const tabs = ['Overview', 'Account Settings', 'Security'];

  return (
    <div className="w-full space-y-6 pb-12">
      <PageHeader 
        title="User Profile" 
        subtitle="Personalize your account presence and public identity."
        breadcrumbs={["Zenith", "Pages", "Profile"]} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Column: Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-[#32363b] rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden text-center p-6">
            <div className="relative inline-block mb-4">
              <div className="h-24 w-24 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center border-4 border-white dark:border-slate-800 shadow-md overflow-hidden">
                {user?.avatarUrl ? (
                  <img src={user.avatarUrl} alt={user?.name} className="h-full w-full object-cover" />
                ) : (
                  <User className="h-12 w-12 text-slate-300" />
                )}
              </div>
              <button className="absolute bottom-0 right-0 h-8 w-8 bg-teal-600 text-white rounded-full flex items-center justify-center border-2 border-white dark:border-slate-800 hover:bg-teal-700 transition-colors">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{user?.name || 'User'}</h3>
            <p className="text-xs font-bold text-teal-600 uppercase tracking-widest mb-4">System Administrator</p>
            
            <div className="flex items-center justify-center gap-4 py-4 border-y border-slate-100 dark:border-slate-800">
               <div className="text-center">
                 <p className="text-sm font-bold text-slate-900 dark:text-white">12.8k</p>
                 <p className="text-[10px] font-bold text-slate-400 uppercase">Followers</p>
               </div>
               <div className="h-8 w-px bg-slate-100 dark:bg-slate-800" />
               <div className="text-center">
                 <p className="text-sm font-bold text-slate-900 dark:text-white">1,504</p>
                 <p className="text-[10px] font-bold text-slate-400 uppercase">Projects</p>
               </div>
            </div>

            <div className="mt-6 space-y-4 text-left">
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                <Mail className="h-4 w-4 text-slate-400" />
                {user?.email || 'user@zenith.com'}
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                <MapPin className="h-4 w-4 text-slate-400" />
                San Francisco, CA
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                <Briefcase className="h-4 w-4 text-slate-400" />
                Zenith Digital Solutions
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Content Tabs */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white dark:bg-[#32363b] rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-6 py-4 text-sm font-bold uppercase tracking-wider transition-all relative min-w-max",
                    activeTab === tab 
                      ? "text-teal-600" 
                      : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                  )}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600" />
                  )}
                </button>
              ))}
            </div>

            <div className="p-6">
              {activeTab === 'Overview' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* About & Activity */}
                    <div className="space-y-8">
                        <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-4">About Me</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-800/30 p-4 rounded-lg border border-slate-100 dark:border-slate-800">
                                Lead developer and systems analyst with over 8 years of experience in scaling enterprise SaaS platforms. 
                                Focused on building beautiful, efficient, and data-driven user experiences that drive business growth. 
                                Passionate about modern web technologies and minimalist design principles.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-4">Activity Feed</h4>
                            <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
                                {[
                                    { title: "Updated Dashboard Analytics", time: "2 hours ago", type: "update" },
                                    { title: "Added New Customer: Acme Corp", time: "5 hours ago", type: "add" },
                                    { title: "Redesigned Login Page", time: "Yesterday", type: "design" },
                                    { title: "Fixed API timeout issue", time: "2 days ago", type: "fix" }
                                ].map((activity, i) => (
                                    <div key={i} className="relative">
                                        <div className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-teal-600 border-2 border-white dark:border-[#32363b] ring-4 ring-slate-50 dark:ring-slate-800/20" />
                                        <p className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">{activity.title}</p>
                                        <p className="text-[11px] text-slate-500 font-medium uppercase tracking-tighter">{activity.time}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Skill Meta */}
                    <div className="space-y-8">
                        <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-4">Competencies</h4>
                            <div className="flex flex-wrap gap-2">
                                {["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "GraphQL", "Framer Motion", "UI Design"].map((skill) => (
                                    <span key={skill} className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-600 dark:text-slate-400 rounded uppercase tracking-wider">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-4">System Stats</h4>
                            <div className="space-y-4">
                                {[
                                    { name: "Server Uptime", value: 99.9, color: "teal" },
                                    { name: "Storage Remaining", value: 42, color: "teal" },
                                    { name: "CPU Utilization", value: 15, color: "slate" }
                                ].map((stat) => (
                                    <div key={stat.name} className="space-y-1.5">
                                        <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest">
                                            <span className="text-slate-500">{stat.name}</span>
                                            <span className={`text-${stat.color}-600`}>{stat.value}{stat.name.includes("Utilization") || stat.name.includes("Remaining") || stat.name.includes("Uptime") ? "%" : ""}</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                            <div className={cn("h-full rounded-full transition-all duration-1000", `bg-${stat.color}-600`)} style={{ width: `${stat.value}%` }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-slate-100 dark:border-slate-800">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-6 border-b border-slate-100 dark:border-slate-800 pb-2">Project Showcase</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { 
                                title: "Zenith Neural Core", 
                                desc: "AI-driven predictive analytics engine for enterprise data modeling.", 
                                status: "COMPLETED", 
                                color: "emerald",
                                progress: 100,
                                tags: ["React", "PyTorch", "AWS"]
                            },
                            { 
                                title: "CloudFlow Automator", 
                                desc: "Low-code workflow automation tool for multi-cloud environments.", 
                                status: "IN-PROGRESS", 
                                color: "teal",
                                progress: 74,
                                tags: ["Node.js", "Terraform", "Go"]
                            },
                            { 
                                title: "Nexus Security Suite", 
                                desc: "Zero-trust architecture framework for decentralized team management.", 
                                status: "PLANNING", 
                                color: "blue",
                                progress: 12,
                                tags: ["Rust", "WASM", "Solana"]
                            }
                        ].map((item, i) => (
                            <div key={i} className="group relative bg-slate-50 dark:bg-slate-800/20 p-5 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-teal-500/30 transition-all hover:shadow-lg hover:-translate-y-1">
                                <div className="flex items-center justify-between mb-4">
                                    <div className={cn(
                                        "h-10 w-10 rounded-lg flex items-center justify-center",
                                        item.color === 'emerald' && "bg-emerald-500/10 text-emerald-500",
                                        item.color === 'teal' && "bg-teal-500/10 text-teal-500",
                                        item.color === 'blue' && "bg-blue-500/10 text-blue-500"
                                    )}>
                                        <Box className="h-5 w-5" />
                                    </div>
                                    <span className={cn(
                                        "text-[10px] font-black px-2 py-0.5 rounded-full border",
                                        item.status === 'COMPLETED' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                                        item.status === 'IN-PROGRESS' ? "bg-teal-500/10 text-teal-500 border-teal-500/20" :
                                        "bg-slate-500/10 text-slate-500 border-slate-500/20"
                                    )}>
                                        {item.status}
                                    </span>
                                </div>
                                <h5 className="text-sm font-bold text-slate-900 dark:text-white mb-2">{item.title}</h5>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2 leading-relaxed">
                                    {item.desc}
                                </p>
                                
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                        <span>Progress</span>
                                        <span>{item.progress}%</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700/50 rounded-full overflow-hidden">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            animate={{ width: `${item.progress}%` }}
                                            className={cn(
                                                "h-full rounded-full transition-all duration-1000",
                                                item.color === 'emerald' && "bg-emerald-500",
                                                item.color === 'teal' && "bg-teal-500",
                                                item.color === 'blue' && "bg-blue-500"
                                            )}
                                        />
                                    </div>
                                    <div className="flex gap-2 pt-1">
                                        {item.tags.map(tag => (
                                            <span key={tag} className="text-[9px] text-slate-400 border border-slate-200 dark:border-slate-800 px-1.5 py-0.5 rounded uppercase font-bold tracking-tighter">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 'Account Settings' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Full Name</label>
                      <input type="text" defaultValue={user?.name || ''} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded px-4 py-2 text-sm focus:outline-none focus:border-teal-500" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
                      <input type="email" defaultValue={user?.email || ''} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded px-4 py-2 text-sm focus:outline-none focus:border-teal-500" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Job Title</label>
                      <input type="text" defaultValue="System Administrator" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded px-4 py-2 text-sm focus:outline-none focus:border-teal-500" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Location</label>
                      <input type="text" defaultValue="San Francisco, CA" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded px-4 py-2 text-sm focus:outline-none focus:border-teal-500" />
                    </div>
                  </div>
                  <Button 
                    onClick={() => console.log("Update Profile")}
                    size="lg"
                    className="shadow-lg"
                  >
                    Update Profile
                  </Button>
                </div>
              )}

              {activeTab === 'Security' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2">
                  <div className="flex items-center justify-between p-4 bg-teal-500/10 rounded-lg border border-teal-500/20">
                    <div className="flex gap-3">
                      <CheckCircle2 className="h-5 w-5 text-teal-500" />
                      <div>
                        <p className="text-sm font-bold text-teal-700 dark:text-teal-400">Two-Factor Authentication is Enabled</p>
                        <p className="text-xs text-teal-600/80">Your account is currently protected with a secondary app.</p>
                      </div>
                    </div>
                    <button className="text-xs font-bold text-teal-700 underline">Manage</button>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest">Change Password</h4>
                    <div className="space-y-4 max-w-sm">
                      <input type="password" placeholder="Current Password" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded px-4 py-2 text-sm focus:outline-none focus:border-teal-500" />
                      <input type="password" placeholder="New Password" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded px-4 py-2 text-sm focus:outline-none focus:border-teal-500" />
                      <input type="password" placeholder="Confirm New Password" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded px-4 py-2 text-sm focus:outline-none focus:border-teal-500" />
                      <Button 
                        fullWidth
                        onClick={() => console.log("Update Password")}
                        color="slate"
                        size="md"
                      >
                        Update Password
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
