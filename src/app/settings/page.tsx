"use client";

import React from 'react';
import PageHeader from '@/components/PageHeader';
import { motion } from 'framer-motion';
import { 
  User, 
  Lock, 
  Bell, 
  Globe, 
  Shield, 
  Smartphone,
  Check,
  Save
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import IconButton from '@/components/ui/IconButton';
import Input, { Textarea } from '@/components/ui/Input';


import { useTheme } from 'next-themes';
import { useLayout } from '@/components/LayoutProvider';
import { useAuth } from '@/components/AuthProvider';
import { useToast } from '@/components/ui/Toast';

const tabs = [
  { id: 'general', name: 'General', icon: User },
  { id: 'security', name: 'Security', icon: Lock },
  { id: 'notifications', name: 'Notifications', icon: Bell },
  { id: 'display', name: 'Display & UI', icon: Globe },
];

export default function SettingsPage() {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = React.useState('general');
  const [isSaving, setIsSaving] = React.useState(false);
  const { theme, setTheme } = useTheme();
  const { layout, setLayout, sidebarMode, setSidebarMode } = useLayout();
  const { showToast } = useToast();

  const nameRef = React.useRef<HTMLInputElement>(null);
  const emailRef = React.useRef<HTMLInputElement>(null);

  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 800000) {
        showToast('File is too large. Max size is 800KB.', 'error');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        await updateUser({ avatar: base64String });
        showToast('Profile picture updated', 'success');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveAvatar = async () => {
    await updateUser({ avatar: '' });
    localStorage.removeItem('zenith_user_avatar');
    showToast('Profile picture removed', 'success');
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    const newName = nameRef.current?.value;
    const newEmail = emailRef.current?.value;

    if (newName || newEmail) {
      await updateUser({
        name: newName || user?.name,
        email: newEmail || user?.email
      });
      showToast('Profile updated successfully', 'success');
    }

    setIsSaving(false);
  };

  return (
    <div className="space-y-6 w-full">
      <PageHeader 
        title="Account Settings"
        subtitle="Manage your profile, security preferences, and dashboard settings."
        breadcrumbs={["Zenith", "Account", "Settings"]}
        actions={
          <Button
            onClick={handleSave}
            isLoading={isSaving}
            size="md"
            icon={Save}
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        }
      />

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="md:w-64 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-md transition-all text-sm font-medium",
                activeTab === tab.id 
                  ? "bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 border border-transparent"
              )}
            >
              <tab.icon className="h-4 w-4" />
              {tab.name}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white dark:bg-[#32363b] rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-6 md:p-8">
            {activeTab === 'general' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <div className="flex items-center gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                  <div className="relative group">
                    <div className="h-24 w-24 rounded-lg bg-linear-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white text-3xl font-bold shadow-xl overflow-hidden capitalize">
                      {user?.avatar ? (
                        <img src={user.avatar ?? undefined} alt={user.name ?? ""} className="h-full w-full object-cover" />
                      ) : (
                        user?.name?.charAt(0) || 'S'
                      )}
                    </div>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleAvatarChange} 
                      className="hidden" 
                      accept="image/*" 
                    />
                    <IconButton
                      icon={Smartphone}
                      label="Change photo"
                      variant="solid"
                      color="white"
                      size="md"
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute -bottom-2 -right-2 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 shadow-lg opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{user?.name || 'User'} Profile</h3>
                    <p className="text-sm text-slate-500 mt-1 mb-4">PNG, JPG or GIF. Max size of 800K</p>
                    <div className="flex gap-3">
                      <Button 
                        size="sm"
                        variant="soft"
                        color="teal"
                        className=""
                        onClick={() => fileInputRef.current?.click()}
                      >
                        Upload New
                      </Button>
                      <Button 
                        size="sm"
                        variant="ghost"
                        color="rose"
                        className=""
                        onClick={handleRemoveAvatar}
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                     <Input
                      ref={nameRef}
                      type="text"
                      defaultValue={user?.name || ''}
                     />
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                     <Input
                      ref={emailRef}
                      type="email"
                      defaultValue={user?.email || ''}
                     />
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phone Number</label>
                     <Input
                      type="text"
                      placeholder="+1 (555) 000-0000"
                     />
                  </div>
                  <div className="space-y-2">
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Location</label>
                     <Input
                      type="text"
                      defaultValue="San Francisco, CA"
                     />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Bio</label>
                  <Textarea
                    rows={4}
                    className="resize-none"
                    defaultValue="Lead UI/UX Designer at Zenith. Passionate about building world-class SaaS experiences."
                  />
                </div>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Change Password</h3>
                  <div className="space-y-4 max-w-md">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Current Password</label>
                      <Input type="password" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">New Password</label>
                      <Input type="password" />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Security Features</h3>
                  <div className="space-y-4">
                    {[
                      { title: 'Two-Factor Authentication', desc: 'Secure your account with 2FA.', enabled: true },
                      { title: 'Login Notifications', desc: 'Get notified when someone logs into your account.', enabled: false },
                      { title: 'Desktop Sessions', desc: 'Manage your active sessions on desktop devices.', enabled: true },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-md border border-slate-100 dark:border-slate-800">
                        <div className="flex gap-4">
                          <div className="h-10 w-10 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-600">
                            <Shield className="h-5 w-5" />
                          </div>
                          <div>
                             <p className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</p>
                             <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                          </div>
                        </div>
                        <div className={cn(
                          "h-5 w-10 rounded-full p-1 transition-all cursor-pointer",
                          item.enabled ? "bg-teal-600" : "bg-slate-300 dark:bg-slate-700"
                        )}>
                           <div className={cn(
                             "h-3 w-3 bg-white rounded-full transition-all",
                             item.enabled ? "ml-5" : "ml-0"
                           )} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'notifications' && (
              <motion.div 
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="space-y-6"
              >
                 <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Email Notifications</h3>
                 <div className="space-y-1">
                    {[
                      'Product updates and news',
                      'New customer registration alerts',
                      'Monthly performance reports',
                      'System maintenance notifications',
                      'Promotional offers and events'
                    ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3 py-3 border-b border-slate-50 dark:border-slate-800 last:border-0">
                         <div className="h-5 w-5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-white/5 flex items-center justify-center cursor-pointer hover:border-teal-500 transition-colors">
                            <Check className="h-3 w-3 text-teal-500" />
                         </div>
                         <span className="text-sm text-slate-600 dark:text-slate-400">{text}</span>
                      </div>
                    ))}
                 </div>
              </motion.div>
            )}

            {activeTab === 'display' && (
              <motion.div 
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="space-y-8"
              >
                 <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Appearance</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                     <div 
                      onClick={() => setTheme('light')}
                      className={cn(
                        "p-4 rounded-md bg-slate-50 dark:bg-white/5 border-2 transition-all cursor-pointer group",
                        theme === 'light' ? "border-teal-500 ring-2 ring-teal-500/20" : "border-transparent hover:border-slate-300 dark:hover:border-slate-700"
                      )}
                    >
                        <div className="h-24 w-full bg-white rounded-lg border border-slate-200 mb-3 relative overflow-hidden">
                           {theme === 'light' && <div className="absolute top-2 right-2 h-5 w-5 bg-teal-500 rounded-full flex items-center justify-center shadow-lg"><Check className="h-3 w-3 text-white" /></div>}
                        </div>
                        <p className="text-sm font-bold text-center">Light Mode</p>
                     </div>
                     <div 
                      onClick={() => setTheme('dark')}
                      className={cn(
                        "p-4 rounded-md bg-slate-50 dark:bg-white/5 border-2 transition-all cursor-pointer group",
                        theme === 'dark' ? "border-teal-500 ring-2 ring-teal-500/20" : "border-transparent hover:border-slate-300 dark:hover:border-slate-700"
                      )}
                    >
                        <div className="h-24 w-full bg-[#22262b] rounded-lg border border-slate-800 mb-3 relative overflow-hidden">
                           {theme === 'dark' && <div className="absolute top-2 right-2 h-5 w-5 bg-teal-500 rounded-full flex items-center justify-center shadow-lg"><Check className="h-3 w-3 text-white" /></div>}
                        </div>
                        <p className="text-sm font-bold text-center">Dark Mode</p>
                     </div>
                     {/* Horizontal Layout Option */}
                     <div 
                      onClick={() => setLayout('horizontal')}
                      className={cn(
                        "p-4 rounded-md bg-slate-50 dark:bg-white/5 border-2 transition-all cursor-pointer group",
                        layout === 'horizontal' ? "border-teal-500 ring-2 ring-teal-500/20" : "border-transparent hover:border-slate-300 dark:hover:border-slate-700"
                      )}
                    >
                        <div className="h-24 w-full bg-slate-800 rounded-lg border border-slate-700 mb-3 relative overflow-hidden">
                           <div className="h-4 w-full bg-teal-600/50" />
                           {layout === 'horizontal' && <div className="absolute top-2 right-2 h-5 w-5 bg-teal-500 rounded-full flex items-center justify-center shadow-lg"><Check className="h-3 w-3 text-white" /></div>}
                        </div>
                        <p className="text-sm font-bold text-center">Horizontal Nav</p>
                     </div>
                  </div>
                 </div>

                 <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Sidebar Mode</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <div 
                      onClick={() => { setLayout('vertical'); setSidebarMode('expanded'); }}
                      className={cn(
                        "p-4 rounded-md bg-slate-50 dark:bg-white/5 border transition-all flex items-center gap-3 cursor-pointer group",
                        (layout === 'vertical' && sidebarMode === 'expanded') ? "border-teal-500 bg-teal-500/5" : "border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-white/10"
                      )}
                    >
                        <div className={cn(
                          "h-5 w-5 rounded-full border-2 flex items-center justify-center transition-colors",
                          (layout === 'vertical' && sidebarMode === 'expanded') ? "border-teal-500" : "border-slate-300 dark:border-slate-700"
                        )}>
                           {(layout === 'vertical' && sidebarMode === 'expanded') && <div className="h-2.5 w-2.5 bg-teal-500 rounded-full" />}
                        </div>
                        <span className="text-sm font-bold">Standard Vertical</span>
                     </div>
                     <div 
                      onClick={() => { setLayout('vertical'); setSidebarMode('collapsed'); }}
                      className={cn(
                        "p-4 rounded-md bg-slate-50 dark:bg-white/5 border transition-all flex items-center gap-3 cursor-pointer group",
                        (layout === 'vertical' && sidebarMode === 'collapsed') ? "border-teal-500 bg-teal-500/5" : "border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-white/10"
                      )}
                    >
                        <div className={cn(
                          "h-5 w-5 rounded-full border-2 flex items-center justify-center transition-colors",
                          (layout === 'vertical' && sidebarMode === 'collapsed') ? "border-teal-500" : "border-slate-300 dark:border-slate-700"
                        )}>
                           {(layout === 'vertical' && sidebarMode === 'collapsed') && <div className="h-2.5 w-2.5 bg-teal-500 rounded-full" />}
                        </div>
                        <span className="text-sm font-bold">Mini Sidebar</span>
                     </div>
                  </div>
                 </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
