"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import StatCard from '@/components/StatCard';
import TransactionTable from '@/components/TransactionTable';
import PageHeader from '@/components/PageHeader';
import Button from '@/components/ui/Button';
import AIInsightCard from '@/components/AIInsightCard';
import ZenithActionModal from '@/components/ZenithActionModal';
import ZenithSimulator from '@/components/ZenithSimulator';
import { useAuth } from '@/components/AuthProvider';
import { useLayout } from '@/components/LayoutProvider';
import { 
  DollarSign, 
  Users, 
  Activity, 
  CreditCard,
  ArrowUpRight,
  TrendingUp,
  TrendingDown,
  Sparkles,
  Brain,
  Shield,
  ShieldCheck,
  BarChart3,
  MessageSquare,
  Calendar,
  Layout,
  Zap,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { premiumVariants } from '@/lib/animations';
import { calculateZenithStats, getZenithRecommendation, ActionableItem } from '@/lib/zenith-engine';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';

// Revenue data for the interactive chart
const revenueData = [
  { month: 'Oct', revenue: 82000, target: 78000 },
  { month: 'Nov', revenue: 91000, target: 88000 },
  { month: 'Dec', revenue: 98000, target: 95000 },
  { month: 'Jan', revenue: 108000, target: 105000 },
  { month: 'Feb', revenue: 118000, target: 112000 },
  { month: 'Mar', revenue: 128430, target: 120000 },
];

// Activity Feed data
const activityFeed = [
  {
    id: 1,
    type: 'ai',
    icon: Zap,
    title: 'Neutral Core Training Sync',
    description: 'Neural core batch #842 synchronized successfully.',
    time: '2m ago',
    color: 'emerald',
  },
  {
    id: 2,
    type: 'security',
    icon: ShieldCheck,
    title: 'Zero-Trust Audit Complete',
    description: 'All 1,204 endpoints verified for Acme Corp.',
    time: '5m ago',
    color: 'teal',
  },
  {
    id: 3,
    type: 'finance',
    icon: BarChart3,
    title: 'Revenue Milestone Hit',
    description: 'Q1 target achieved: $2.4M (104% of goal)',
    time: '12m ago',
    color: 'indigo',
  },
  {
    id: 4,
    type: 'team',
    icon: Users,
    title: 'New Enterprise Lead',
    description: 'Global Widgets requested an API demo.',
    time: '1h ago',
    color: 'emerald',
  },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1e2227] border border-slate-700 rounded-lg px-4 py-3 shadow-xl">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{label}</p>
        <div className="space-y-1">
          <p className="text-sm font-bold text-teal-400">
            Revenue: ${payload[0].value.toLocaleString()}
          </p>
          <p className="text-sm font-medium text-slate-500">
            Target: ${payload[1].value.toLocaleString()}
          </p>
        </div>
      </div>
    );
  }
  return null;
};


export default function Home() {
  const { user } = useAuth();
  const { setUpgradeModalOpen } = useLayout();
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalConfig, setModalConfig] = React.useState<{
    title: string;
    items: ActionableItem[];
    type: 'churn' | 'expansion' | 'mrr';
  }>({
    title: '',
    items: [],
    type: 'churn'
  });

  const [marketingSpend, setMarketingSpend] = React.useState(0);
  const [retentionRate, setRetentionRate] = React.useState(0);
  const [upsellVelocity, setUpsellVelocity] = React.useState(0);

  const stats = calculateZenithStats();
  const recommendation = getZenithRecommendation(stats);

  const openActionModal = (type: 'churn' | 'expansion' | 'mrr', title: string) => {
    const items = stats.actionableItems.filter(item => item.type === type);
    setModalConfig({ title, items, type });
    setModalOpen(true);
  };

  const resetSimulation = () => {
    setMarketingSpend(0);
    setRetentionRate(0);
    setUpsellVelocity(0);
  };

  // Calculate Simulated Revenue Path
  const simulatedRevenueData = revenueData.map((d, i) => {
    if (i < revenueData.length - 1) return { ...d, simulated: d.revenue };
    const simulatedGrowth = (marketingSpend * 0.05) + (retentionRate * 0.08) + (upsellVelocity * 0.03);
    const simulatedRevenue = d.revenue * (1 + (simulatedGrowth / 100));
    return { ...d, simulated: Math.round(simulatedRevenue) };
  });

  return (
    <div className="w-full space-y-8">
      {/* Welcome Section */}
      <PageHeader 
        title="Dashboard Overview" 
        subtitle={`Welcome back, ${user?.name || 'User'}. Here's what's happening with your store today.`}
        breadcrumbs={["Zenith", "Dashboard"]} 
      />
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button 
            size="md"
            icon={ArrowUpRight}
            iconPosition="right"
          >
            Download Report
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <motion.div 
        variants={premiumVariants.staggeredContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <StatCard 
          title="Total Revenue" 
          value="$128,430" 
          trend="12.5%" 
          isPositive={true} 
          icon={DollarSign}
        />
        <StatCard 
          title="New Customers" 
          value="2,450" 
          trend="18.2%" 
          isPositive={true} 
          icon={Users}
        />
        <StatCard 
          title="Active Subscriptions" 
          value="1,200" 
          trend="4.4%" 
          isPositive={false} 
          icon={Activity}
        />
        <StatCard 
          title="Pending Payments" 
          value="$15,200" 
          trend="2.1%" 
          isPositive={true} 
          icon={CreditCard}
        />
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          {/* Interactive Revenue Chart (Recharts) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-8 bg-white dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue Growth</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Monthly breakdown of gross revenue vs target.</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-teal-600" />
                  <span className="text-[10px] font-bold text-slate-500 uppercase">Revenue</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-slate-400" />
                  <span className="text-[10px] font-bold text-slate-500 uppercase">Target</span>
                </div>
                <span className="flex items-center gap-1 text-teal-500 text-sm font-bold">
                  <ArrowUpRight className="h-4 w-4" /> 24%
                </span>
              </div>
            </div>
            <div className="h-64 w-full relative">
              {/* Only render chart when parent has dimensions to prevent Recharts warnings and infinite render loops */}
              <ResponsiveContainer width="100%" height={256}>
                <AreaChart data={simulatedRevenueData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                  <defs>
                    <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="targetGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="simGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.08} />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fontWeight: 700, fill: '#94a3b8' }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }}
                    tickFormatter={(v) => `$${v / 1000}k`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="target" 
                    stroke="#94a3b8" 
                    strokeWidth={2} 
                    strokeDasharray="5 5"
                    fillOpacity={1} 
                    fill="url(#targetGrad)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#0d9488" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#revenueGrad)" 
                    dot={{ r: 4, fill: '#0d9488', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 6, fill: '#0d9488', stroke: '#fff', strokeWidth: 3, filter: 'drop-shadow(0 0 6px rgba(13,148,136,0.5))' }}
                  />
                  {(marketingSpend > 0 || retentionRate > 0 || upsellVelocity > 0) && (
                    <Area 
                      type="monotone" 
                      dataKey="simulated" 
                      stroke="#6366f1" 
                      strokeWidth={3} 
                      strokeDasharray="5 5"
                      fillOpacity={1} 
                      fill="url(#simGrad)" 
                      animationDuration={500}
                    />
                  )}
                </AreaChart>
              </ResponsiveContainer>

              {/* AI Insight Overlay */}
              <div className="absolute top-0 right-4 z-10 hidden xl:block pointer-events-none">
                <AIInsightCard 
                  title={marketingSpend > 0 || retentionRate > 0 || upsellVelocity > 0 ? "Strategic Forecast" : "Revenue Flash"}
                  description={marketingSpend > 0 || retentionRate > 0 || upsellVelocity > 0 
                    ? `Simulated strategy projected to lift revenue by $${((simulatedRevenueData[5].simulated - 128430)).toLocaleString()}/mo.`
                    : "Predicted +32% growth for Q1 based on current customer expansion trends."
                  }
                  trend="up"
                  impact="High ROI"
                  className="pointer-events-auto"
                />
              </div>
            </div>
          </motion.div>

          {/* Zenith Predictive Engine */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white dark:bg-[#32363b] rounded border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
              <Brain className="h-40 w-40 text-teal-500" />
            </div>
            
            <div className="p-8 relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-teal-500/10 rounded-md text-teal-400">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black text-teal-600 dark:text-teal-400 uppercase tracking-[0.2em]">Zenith Predictive Engine</span>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500" />
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">AI-powered forecasts · Updated 3 min ago</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* MRR Forecast */}
                <div 
                  onClick={() => openActionModal('mrr', 'Revenue Forecast Intelligence')}
                  className="bg-slate-50 dark:bg-slate-900/40 p-5 rounded border border-slate-100 dark:border-slate-800/50 hover:border-teal-500/30 transition-all group/card cursor-pointer relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">MRR Forecast</span>
                    <TrendingUp className="h-4 w-4 text-teal-500" />
                  </div>
                  <div className="flex items-baseline gap-1 mb-1">
                    <h4 className="text-2xl font-black text-teal-600 dark:text-white">{stats.mrrForecast}</h4>
                    <span className="text-xs text-teal-500 font-bold">{stats.mrrGrowth}</span>
                  </div>
                  <p className="text-[11px] text-slate-500">3-month projection based on current expansion rate</p>
                  <div className="mt-4 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${stats.confidence.mrr}%` }}
                      transition={{ delay: 0.8, duration: 1.5, ease: 'easeOut' }}
                      className="h-full bg-linear-to-r from-teal-500 to-teal-700 rounded-full"
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1.5 ">
                    <p className="text-[10px] text-slate-600 font-medium">{stats.confidence.mrr}% confidence</p>
                    <ChevronRight className="h-3 w-3 text-slate-400 opacity-0 group-hover/card:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* Churn Prediction */}
                <div 
                  onClick={() => openActionModal('churn', 'Account Churn Intelligence')}
                  className="bg-slate-50 dark:bg-slate-900/40 p-5 rounded border border-slate-100 dark:border-slate-800/50 hover:border-rose-500/30 transition-all group/card cursor-pointer relative"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Churn Risk</span>
                    <Shield className="h-4 w-4 text-rose-400" />
                  </div>
                  <div className="flex items-baseline gap-1 mb-1">
                    <h4 className="text-2xl font-black text-slate-900 dark:text-white">{stats.churnRate}</h4>
                    <span className="text-xs text-teal-500 font-bold">{stats.churnTrend}</span>
                  </div>
                  <p className="text-[11px] text-slate-500">EU segment at elevated risk — {stats.actionableItems.filter(i => i.type === 'churn').length} accounts flagged</p>
                  <div className="mt-4 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${stats.confidence.churn}%` }}
                      transition={{ delay: 1, duration: 1.5, ease: 'easeOut' }}
                      className="h-full bg-linear-to-r from-teal-600 to-teal-500 rounded-full"
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1.5 ">
                    <p className="text-[10px] text-slate-600 font-medium">{stats.confidence.churn}% confidence</p>
                    <ChevronRight className="h-3 w-3 text-slate-400 opacity-0 group-hover/card:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* Customer Expansion */}
                <div 
                  onClick={() => openActionModal('expansion', 'Expansion Opportunity Intelligence')}
                  className="bg-slate-50 dark:bg-slate-900/40 p-5 rounded border border-slate-100 dark:border-slate-800/50 hover:border-indigo-500/30 transition-all group/card cursor-pointer relative"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Expansion</span>
                    <TrendingUp className="h-4 w-4 text-indigo-400" />
                  </div>
                  <div className="flex items-baseline gap-1 mb-1">
                    <h4 className="text-2xl font-black text-teal-600 dark:text-white">+{stats.expansionSeats}</h4>
                    <span className="text-xs text-teal-500 font-bold">users</span>
                  </div>
                  <p className="text-[11px] text-slate-500">Predicted net new seats from high-usage accounts Q2</p>
                  <div className="mt-4 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${stats.confidence.expansion}%` }}
                      transition={{ delay: 1.2, duration: 1.5, ease: 'easeOut' }}
                      className="h-full bg-linear-to-r from-indigo-500 to-violet-500 rounded-full"
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1.5 ">
                    <p className="text-[10px] text-slate-600 font-medium">{stats.confidence.expansion}% confidence</p>
                    <ChevronRight className="h-3 w-3 text-slate-400 opacity-0 group-hover/card:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/40 rounded border border-slate-100 dark:border-slate-800/50">
                <p className="text-xs text-slate-400 font-medium">
                  <span className="text-teal-600 dark:text-teal-400 font-bold">Recommendation:</span> {recommendation}
                </p>
                <Button variant="ghost" color="white" size="xs" className="text-[9px] font-black tracking-widest uppercase shrink-0 ml-4">
                  View Full Report
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Scenario Modeler */}
          <ZenithSimulator 
            marketingSpend={marketingSpend}
            setMarketingSpend={setMarketingSpend}
            retentionRate={retentionRate}
            setRetentionRate={setRetentionRate}
            upsellVelocity={upsellVelocity}
            setUpsellVelocity={setUpsellVelocity}
            onReset={resetSimulation}
          />

          <TransactionTable />
        </div>

        {/* Sidebar Info Panel */}
        <div className="space-y-6">
          {user?.subscription === 'pro' || user?.subscription === 'enterprise' ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 bg-linear-to-br from-emerald-600 via-teal-700 to-teal-900 rounded-xl text-white shadow-2xl relative overflow-hidden border border-white/10 group"
            >
              {/* Shimmer effect for premium members too */}
              <motion.div 
                animate={{ x: ['100%', '-200%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent -skew-x-12 pointer-events-none"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="h-10 w-10 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-inner">
                    <CheckCircle2 className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="px-3 py-1.5 rounded-full bg-emerald-400 text-emerald-950 text-[9.5px] font-black uppercase tracking-widest shadow-sm leading-none">
                      {user?.subscription} plan
                    </span>
                    <span className="text-[10px] text-teal-100 font-bold mt-1.5 opacity-80 uppercase tracking-tighter">Plan Active</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-black text-white tracking-tight leading-none uppercase italic italic-none">Zenith {user?.subscription}</h3>
                <p className="text-teal-50 text-xs mt-3 font-medium opacity-90 leading-relaxed">
                  Your strategic engine is fully operational. Next billing cycle: <span className="font-bold border-b border-white/30">April 26, 2026</span>.
                </p>
                
                <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10">
                   <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] text-teal-50 font-bold uppercase tracking-wider">Storage Usage</span>
                      <span className="text-[10px] text-white font-black italic">12.4 GB / 50 GB</span>
                   </div>
                   <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '25%' }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.5)]" 
                      />
                   </div>
                   <p className="text-[9px] text-teal-200 mt-2 font-bold uppercase tracking-widest text-center">Optimized for high velocity</p>
                </div>

                <Link href="/billing" className="block mt-6 cursor-pointer">
                  <Button 
                    fullWidth
                    color="white"
                    size="md"
                    className="shadow-lg transition-colors py-3 hover:bg-white/90 hover:text-teal-700"
                  >
                    Manage Subscription
                  </Button>
                </Link>
              </div>
              
              {/* Subtle background branding */}
              <Sparkles className="absolute -bottom-6 -left-6 h-28 w-28 text-white opacity-10 blur-[2px]" />
            </motion.div>
          ) : (
            <motion.div 
              whileHover={{ y: -5, scale: 1.01 }}
              className="p-6 bg-linear-to-br from-slate-800 via-slate-900 to-black rounded-xl text-white shadow-2xl relative overflow-hidden group border border-white/5"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 rounded-lg bg-teal-500/10 backdrop-blur-md flex items-center justify-center border border-teal-500/20 shadow-inner">
                    <Zap className="h-5 w-5 text-teal-400 fill-teal-400/20" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-white tracking-tight leading-none">Quick Launch</h3>
                    <p className="text-[10px] text-teal-400 font-bold uppercase tracking-[0.2em] mt-1">Operational Goals</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {[
                    { title: "API Integration", icon: Layout, desc: "Connect your core systems", href: "/help" },
                    { title: "Team Access", icon: Users, desc: "Invite 3 collaborators", href: "/settings" },
                    { title: "Security Link", icon: Shield, desc: "Enable 2FA protocol", href: "/profile" }
                  ].map((step, idx) => (
                    <Link key={step.title} href={step.href} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 hover:border-teal-500/30 transition-all group/step">
                      <div className="h-8 w-8 rounded-md bg-slate-800 flex items-center justify-center border border-white/5 group-hover/step:border-teal-500/20">
                        <step.icon className="h-4 w-4 text-slate-400 group-hover/step:text-teal-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-[11px] font-bold text-white leading-none">{step.title}</p>
                        <p className="text-[9px] text-slate-500 mt-1 uppercase tracking-tighter">{step.desc}</p>
                      </div>
                      <ChevronRight className="h-3 w-3 text-slate-600 group-hover/step:text-teal-400 transform group-hover/step:translate-x-0.5 transition-all" />
                    </Link>
                  ))}
                </div>

            <div className="mt-8">
              <Button 
                onClick={() => setUpgradeModalOpen({
                  name: "Pro Engine",
                  icon: Zap,
                  description: "Unlock the full neural processing power and advanced SaaS orchestration."
                })}
                fullWidth
                variant="outline"
                color="teal"
                size="md"
                className="border-teal-500/30 text-teal-400 hover:bg-teal-500 hover:text-white transition-all font-black text-[10px] uppercase tracking-widest"
              >
                Upgrade to Pro Engine
              </Button>
            </div>
          </div>

            {/* Background Decorative Element */}
            <div className="absolute -bottom-12 -right-12 h-40 w-40 bg-teal-500/5 rounded-full blur-3xl" />
          </motion.div>
        )}

          {/* Cross-App Activity Feed (Workflow Automation Signals) */}
          <div className="p-6 bg-white dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500" />
                </span>
                Activity Feed
              </h3>
              <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-widest">Live</span>
            </div>

            <motion.div 
              variants={premiumVariants.staggeredContainer}
              initial="initial"
              animate="animate"
              className="space-y-0"
            >
              {activityFeed.map((event, i) => {
                const colorMap: Record<string, string> = {
                  teal: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20',
                  indigo: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
                  emerald: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
                  amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
                };
                const dotColorMap: Record<string, string> = {
                  teal: 'bg-teal-500',
                  indigo: 'bg-indigo-500',
                  emerald: 'bg-emerald-500',
                  amber: 'bg-amber-500',
                };

                return (
                  <motion.div
                    key={event.id}
                    variants={premiumVariants.slideInRight}
                    className="flex gap-3 py-3 group relative"
                  >
                    {/* Timeline line */}
                    {i < activityFeed.length - 1 && (
                      <div className="absolute left-[15px] top-[42px] bottom-0 w-px bg-slate-100 dark:bg-slate-800" />
                    )}

                    {/* Icon */}
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 border ${colorMap[event.color]}`}>
                      <event.icon className="h-3.5 w-3.5" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-bold text-slate-900 dark:text-white leading-snug truncate">
                        {event.title}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug truncate mt-0.5">
                        {event.description}
                      </p>
                    </div>

                    {/* Time */}
                    <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap shrink-0 mt-0.5">
                      {event.time}
                    </span>
                  </motion.div>
                );
              })}
            </motion.div>

            <Button 
              variant="ghost" 
              color="teal" 
              fullWidth 
              className="mt-4 text-[11px] font-bold uppercase tracking-widest"
            >
              View All Signals →
            </Button>
          </div>
        </div>
      </div>

      {/* Action Modals */}
      <ZenithActionModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalConfig.title}
        items={modalConfig.items}
        type={modalConfig.type}
      />
    </div>
  );
}
