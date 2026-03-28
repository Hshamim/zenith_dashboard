import { Mail, MessageSquare, Calendar, Layout, Box } from 'lucide-react';

export interface AppConfig {
  name: string;
  href: string;
  icon: any;
  description: string;
  status: 'active' | 'beta' | 'coming-soon';
  category: string;
  isPremium?: boolean;
  progress?: number;
}

export const APPS_CONFIG: AppConfig[] = [
  {
    name: 'Email',
    href: '/apps/email',
    icon: Mail,
    description: 'Manage your inbox and communicate with your team seamlessly.',
    status: 'active',
    category: 'Communication',
    isPremium: true
  },
  {
    name: 'Chat',
    href: '/apps/chat',
    icon: MessageSquare,
    description: 'Real-time messaging platform for teams and external clients.',
    status: 'active',
    category: 'Communication',
    isPremium: true
  },
  {
    name: 'Calendar',
    href: '/apps/calendar',
    icon: Calendar,
    description: 'Schedule meetings, set reminders, and manage your time effectively.',
    status: 'active',
    category: 'Productivity'
  },
  {
    name: 'Kanban',
    href: '/apps/kanban',
    icon: Layout,
    description: 'Advanced task orchestration with magnetic interactions, global shortcuts, and real-time search.',
    status: 'active',
    category: 'Productivity',
    isPremium: true
  },
  {
    name: 'File Manager',
    href: '/apps/files',
    icon: Box,
    description: 'Cloud storage and file organization for all your business assets.',
    status: 'coming-soon',
    category: 'Development',
    isPremium: true
  }
];

export const appsNav = APPS_CONFIG.map(app => ({
  name: app.name,
  href: app.href,
  icon: app.icon,
  progress: app.progress,
  isPremium: app.isPremium
}));
