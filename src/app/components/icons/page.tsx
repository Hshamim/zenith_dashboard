"use client";

import React, { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import { 
  Search, Home, Users, BarChart3, Mail, MessageSquare, Calendar, LayoutGrid, Layers, Table, 
  Map, PieChart, FileText, Settings, Bell, Search as SearchIcon, Maximize2, Moon, Sun, 
  ChevronDown, User, Plus, ArrowUpRight, ArrowDownRight, Filter, Download, MoreHorizontal, 
  Edit2, Trash2, ExternalLink, Smartphone, CheckCircle2, AlertCircle, Clock, Briefcase, 
  MapPin, Shield, Camera, Award, Bookmark, Box, Briefcase as Briefcase2, ChevronRight, 
  Clipboard, Cloud, Code, Cpu, CreditCard, Database, Eye, Gift, Globe, HardDrive, 
  Image as ImageIcon, Key, Laptop, LifeBuoy, Link, List, Lock, LogOut, Mic, Monitor, 
  Package, Paperclip, Phone, Play, Printer, Radio, Save, Send, Share2, ShoppingCart, 
  Star, Tag, Terminal, ThumbsUp, Trash, Truck, Tv, Upload, Video, Wallet, Zap
} from 'lucide-react';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHouse, faUser, faChartLine, faEnvelope, faComments, faCalendarDays, faTableCells, 
  faLayerGroup, faTable, faLocationDot, faChartPie, faFileLines, faGear, faBell, 
  faMagnifyingGlass, faExpand, faMoon, faSun, faChevronDown, faUserCheck, faPlus, 
  faArrowTrendUp, faArrowTrendDown, faFilter, faDownload, faEllipsis, faPenToSquare, 
  faTrashCan, faArrowUpRightFromSquare, faMobileScreenButton, faCircleCheck, faTriangleExclamation,
  faClock, faBriefcase, faMapPin, faShieldHalved, faCamera, faAward, faBookmark, 
  faBoxOpen, faChevronRight, faClipboardList, faCloud, faCode, faMicrochip, faCreditCard, 
  faDatabase, faEye, faGift, faGlobe, faHardDrive, faImage, faKey, faLaptop, 
  faLifeRing, faLink, faListUl, faLock, faRightFromBracket, faMicrophone, faDesktop, 
  faBox, faPaperclip, faPhone, faPlay, faPrint, faTowerBroadcast, faFloppyDisk, 
  faPaperPlane, faShareNodes, faCartShopping, faStar, faTag, faTerminal, faThumbsUp, 
  faTrash, faTruck, faTv, faUpload, faVideo, faWallet, faBolt
} from '@fortawesome/free-solid-svg-icons';

import { 
  faGithub, faTwitter, faFacebook, faLinkedin, faInstagram, faYoutube, faDiscord, 
  faSlack, faApple, faGoogle, faAmazon, faMicrosoft 
} from '@fortawesome/free-brands-svg-icons';

import { cn } from '@/lib/utils';

const lucideIcons = [
  { name: 'Home', icon: Home }, { name: 'Users', icon: Users }, { name: 'Analytics', icon: BarChart3 }, { name: 'Email', icon: Mail },
  { name: 'Chat', icon: MessageSquare }, { name: 'Calendar', icon: Calendar }, { name: 'Layout', icon: LayoutGrid }, { name: 'Components', icon: Layers },
  { name: 'Table', icon: Table }, { name: 'Maps', icon: Map }, { name: 'Charts', icon: PieChart }, { name: 'Files', icon: FileText },
  { name: 'Settings', icon: Settings }, { name: 'Notifications', icon: Bell }, { name: 'Search', icon: SearchIcon }, { name: 'Fullscreen', icon: Maximize2 },
  { name: 'Dark Mode', icon: Moon }, { name: 'Light Mode', icon: Sun }, { name: 'Dropdown', icon: ChevronDown }, { name: 'Profile', icon: User },
  { name: 'Add', icon: Plus }, { name: 'Up Trend', icon: ArrowUpRight }, { name: 'Down Trend', icon: ArrowDownRight }, { name: 'Filter', icon: Filter },
  { name: 'Download', icon: Download }, { name: 'More', icon: MoreHorizontal }, { name: 'Edit', icon: Edit2 }, { name: 'Delete', icon: Trash2 },
  { name: 'External', icon: ExternalLink }, { name: 'Mobile', icon: Smartphone }, { name: 'Success', icon: CheckCircle2 }, { name: 'Error', icon: AlertCircle },
  { name: 'Time', icon: Clock }, { name: 'Business', icon: Briefcase }, { name: 'Location', icon: MapPin }, { name: 'Security', icon: Shield },
  { name: 'Camera', icon: Camera }, { name: 'Award', icon: Award }, { name: 'Bookmark', icon: Bookmark }, { name: 'Box', icon: Box },
  { name: 'Next', icon: ChevronRight }, { name: 'Clipboard', icon: Clipboard }, { name: 'Cloud', icon: Cloud }, { name: 'Code', icon: Code },
  { name: 'CPU', icon: Cpu }, { name: 'Card', icon: CreditCard }, { name: 'Database', icon: Database }, { name: 'View', icon: Eye },
  { name: 'Gift', icon: Gift }, { name: 'Globe', icon: Globe }, { name: 'Storage', icon: HardDrive }, { name: 'Gallery', icon: ImageIcon },
  { name: 'Key', icon: Key }, { name: 'Laptop', icon: Laptop }, { name: 'Support', icon: LifeBuoy }, { name: 'Link', icon: Link },
  { name: 'List', icon: List }, { name: 'Lock', icon: Lock }, { name: 'Logout', icon: LogOut }, { name: 'Mic', icon: Mic },
  { name: 'Desktop', icon: Monitor }, { name: 'Package', icon: Package }, { name: 'Attach', icon: Paperclip }, { name: 'Phone', icon: Phone },
  { name: 'Play', icon: Play }, { name: 'Print', icon: Printer }, { name: 'Live', icon: Radio }, { name: 'Save', icon: Save },
  { name: 'Send', icon: Send }, { name: 'Social', icon: Share2 }, { name: 'Cart', icon: ShoppingCart }, { name: 'Star', icon: Star },
  { name: 'Tag', icon: Tag }, { name: 'Terminal', icon: Terminal }, { name: 'Like', icon: ThumbsUp }, { name: 'Trash', icon: Trash },
  { name: 'Shipping', icon: Truck }, { name: 'TV', icon: Tv }, { name: 'Upload', icon: Upload }, { name: 'Video', icon: Video },
  { name: 'Wallet', icon: Wallet }, { name: 'Zap', icon: Zap }
];

const fontAwesomeIcons = [
  { name: 'Home', icon: faHouse }, { name: 'User', icon: faUser }, { name: 'Chart', icon: faChartLine }, { name: 'Envelope', icon: faEnvelope },
  { name: 'Comments', icon: faComments }, { name: 'Calendar', icon: faCalendarDays }, { name: 'Grid', icon: faTableCells }, { name: 'Layers', icon: faLayerGroup },
  { name: 'Table', icon: faTable }, { name: 'Location', icon: faLocationDot }, { name: 'Pie', icon: faChartPie }, { name: 'Lines', icon: faFileLines },
  { name: 'Gear', icon: faGear }, { name: 'Bell', icon: faBell }, { name: 'Search', icon: faMagnifyingGlass }, { name: 'Expand', icon: faExpand },
  { name: 'Moon', icon: faMoon }, { name: 'Sun', icon: faSun }, { name: 'Chevron', icon: faChevronDown }, { name: 'Verified', icon: faUserCheck },
  { name: 'Plus', icon: faPlus }, { name: 'Trend Up', icon: faArrowTrendUp }, { name: 'Trend Down', icon: faArrowTrendDown }, { name: 'Filter', icon: faFilter },
  { name: 'Download', icon: faDownload }, { name: 'Ellipsis', icon: faEllipsis }, { name: 'Edit', icon: faPenToSquare }, { name: 'Delete', icon: faTrashCan },
  { name: 'Square Up', icon: faArrowUpRightFromSquare }, { name: 'Mobile', icon: faMobileScreenButton }, { name: 'Check', icon: faCircleCheck }, { name: 'Warning', icon: faTriangleExclamation },
  { name: 'Clock', icon: faClock }, { name: 'Briefcase', icon: faBriefcase }, { name: 'Map Pin', icon: faMapPin }, { name: 'Shield', icon: faShieldHalved }, 
  { name: 'Camera', icon: faCamera }, { name: 'Award', icon: faAward }, { name: 'Bookmark', icon: faBookmark }, { name: 'Open Box', icon: faBoxOpen },
  { name: 'Right', icon: faChevronRight }, { name: 'Clipboard', icon: faClipboardList }, { name: 'Cloud', icon: faCloud }, { name: 'Code', icon: faCode },
  { name: 'Microchip', icon: faMicrochip }, { name: 'Payment', icon: faCreditCard }, { name: 'Database', icon: faDatabase }, { name: 'Eye', icon: faEye },
  { name: 'Gift', icon: faGift }, { name: 'Globe', icon: faGlobe }, { name: 'Hard Drive', icon: faHardDrive }, { name: 'Image', icon: faImage },
  { name: 'Key', icon: faKey }, { name: 'Laptop', icon: faLaptop }, { name: 'Support', icon: faLifeRing }, { name: 'Link', icon: faLink },
  { name: 'List', icon: faListUl }, { name: 'Lock', icon: faLock }, { name: 'Log Out', icon: faRightFromBracket }, { name: 'Microphone', icon: faMicrophone },
  { name: 'Desktop', icon: faDesktop }, { name: 'Box', icon: faBox }, { name: 'Paperclip', icon: faPaperclip }, { name: 'Phone', icon: faPhone },
  { name: 'Play', icon: faPlay }, { name: 'Print', icon: faPrint }, { name: 'Tower', icon: faTowerBroadcast }, { name: 'Floppy', icon: faFloppyDisk },
  { name: 'Paper Plane', icon: faPaperPlane }, { name: 'Share', icon: faShareNodes }, { name: 'Cart', icon: faCartShopping }, { name: 'Star', icon: faStar },
  { name: 'Tag', icon: faTag }, { name: 'Terminal', icon: faTerminal }, { name: 'Thumbs Up', icon: faThumbsUp }, { name: 'Trash', icon: faTrash },
  { name: 'Truck', icon: faTruck }, { name: 'Television', icon: faTv }, { name: 'Upload', icon: faUpload }, { name: 'Video', icon: faVideo },
  { name: 'Wallet', icon: faWallet }, { name: 'Bolt', icon: faBolt },
  { name: 'Github', icon: faGithub, brand: true }, { name: 'Twitter', icon: faTwitter, brand: true }, { name: 'Facebook', icon: faFacebook, brand: true }, 
  { name: 'Linkedin', icon: faLinkedin, brand: true }, { name: 'Instagram', icon: faInstagram, brand: true }, { name: 'Youtube', icon: faYoutube, brand: true }, 
  { name: 'Discord', icon: faDiscord, brand: true }, { name: 'Slack', icon: faSlack, brand: true }, { name: 'Apple', icon: faApple, brand: true }, 
  { name: 'Google', icon: faGoogle, brand: true }, { name: 'Amazon', icon: faAmazon, brand: true }, { name: 'Microsoft', icon: faMicrosoft, brand: true }
];

export default function IconsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<'lucide' | 'fontawesome'>('lucide');

  const filteredLucide = lucideIcons.filter(icon => 
    icon.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredFA = fontAwesomeIcons.filter(icon => 
    icon.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full space-y-6 pb-12">
      <PageHeader 
        title="Icons Library" 
        breadcrumbs={["Zenith", "Components", "Icons"]} 
      />

      {/* Tabs & Search */}
      <div className="bg-white dark:bg-[#32363b] p-6 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-md">
            <button 
                onClick={() => setActiveTab('lucide')}
                className={cn(
                    "px-4 py-2 text-xs font-bold uppercase rounded transition-all",
                    activeTab === 'lucide' ? "bg-white dark:bg-slate-700 text-teal-600 shadow-sm" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                )}
            >
                Lucide Icons ({lucideIcons.length})
            </button>
            <button 
                onClick={() => setActiveTab('fontawesome')}
                className={cn(
                    "px-4 py-2 text-xs font-bold uppercase rounded transition-all",
                    activeTab === 'fontawesome' ? "bg-white dark:bg-slate-700 text-teal-600 shadow-sm" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                )}
            >
                Font Awesome ({fontAwesomeIcons.length})
            </button>
        </div>

        <div className="w-full max-w-md relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input 
            type="text"
            placeholder={`Search ${activeTab === 'lucide' ? 'Lucide' : 'Font Awesome'} icons...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Icons Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {activeTab === 'lucide' ? (
            filteredLucide.map((item, i) => (
                <div key={i} className="group bg-white dark:bg-[#32363b] p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm hover:border-teal-500/50 hover:shadow-md transition-all text-center">
                    <div className="h-12 w-12 mx-auto bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 group-hover:text-teal-600 transition-colors mb-3">
                        <item.icon className="h-6 w-6" />
                    </div>
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider group-hover:text-slate-900 dark:group-hover:text-white transition-colors truncate px-1">
                        {item.name}
                    </p>
                </div>
            ))
        ) : (
            filteredFA.map((item, i) => (
                <div key={i} className="group bg-white dark:bg-[#32363b] p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm hover:border-teal-500/50 hover:shadow-md transition-all text-center">
                    <div className="h-12 w-12 mx-auto bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 group-hover:text-teal-600 transition-colors mb-3">
                        <FontAwesomeIcon icon={item.icon} className="h-5 w-5" />
                    </div>
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider group-hover:text-slate-900 dark:group-hover:text-white transition-colors truncate px-1">
                        {item.name}
                    </p>
                </div>
            ))
        )}
      </div>

      {((activeTab === 'lucide' && filteredLucide.length === 0) || (activeTab === 'fontawesome' && filteredFA.length === 0)) && (
        <div className="text-center py-12">
           <p className="text-slate-500">No icons found matching "{searchTerm}"</p>
        </div>
      )}

      {/* Usage Guide */}
      <div className="mt-12 bg-slate-900 border border-slate-800 p-8 rounded-lg shadow-xl">
        <h4 className="text-lg font-bold text-teal-400 mb-4">How to use Icons</h4>
        <div className="space-y-8">
          
          <div className="space-y-4">
            <h5 className="text-sm font-bold text-white uppercase tracking-widest border-l-2 border-teal-500 pl-3">1. Lucide React (Default)</h5>
            <p className="text-sm text-slate-400">Lightweight, stroke-based icons. Best for dashboards and thin-line aesthetics.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <pre className="bg-slate-800/50 p-4 rounded border border-slate-700 text-xs text-slate-300 overflow-x-auto">
                <code>{`import { Home } from 'lucide-react';`}</code>
              </pre>
              <pre className="bg-slate-800/50 p-4 rounded border border-slate-700 text-xs text-slate-300 overflow-x-auto">
                <code>{`<Home className="h-4 w-4 text-teal-600" />`}</code>
              </pre>
            </div>
          </div>

          <div className="space-y-4">
            <h5 className="text-sm font-bold text-white uppercase tracking-widest border-l-2 border-teal-500 pl-3">2. Font Awesome (Solid & Brands)</h5>
            <p className="text-sm text-slate-400">Industry standard for solid icons and company logos. Best for variety and brand representation.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <pre className="bg-slate-800/50 p-4 rounded border border-slate-700 text-xs text-slate-300 overflow-x-auto">
                <code>{`import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';\nimport { faHouse } from '@fortawesome/free-solid-svg-icons';\nimport { faGithub } from '@fortawesome/free-brands-svg-icons';`}</code>
              </pre>
              <pre className="bg-slate-800/50 p-4 rounded border border-slate-700 text-xs text-slate-300 overflow-x-auto">
                <code>{`<FontAwesomeIcon icon={faHouse} className="h-4 w-4" />\n<FontAwesomeIcon icon={faGithub} className="h-4 w-4" />`}</code>
              </pre>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
