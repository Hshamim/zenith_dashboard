"use client";

import React from 'react';
import PageHeader from '@/components/PageHeader';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Clock, 
  MousePointer2,
  ChevronDown,
  Download
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';

const sassMetricsData = [
  { month: 'Jan', mrr: 120000, target: 115000 },
  { month: 'Feb', mrr: 135000, target: 130000 },
  { month: 'Mar', mrr: 158000, target: 150000 },
  { month: 'Apr', mrr: 182000, target: 180000 },
  { month: 'May', mrr: 210000, target: 215000 },
  { month: 'Jun', mrr: 245000, target: 240000 },
];

const churnData = [
  { name: 'Expansion', value: 45 },
  { name: 'Contraction', value: 15 },
  { name: 'Canceled', value: 25 },
  { name: 'New', value: 100 },
];

const COLORS = ['#0d9488', '#10b981', '#f43f5e', '#6366f1'];

const activeUsersData = [
  { day: 'Mon', count: 1200 },
  { day: 'Tue', count: 1500 },
  { day: 'Wed', count: 1800 },
  { day: 'Thu', count: 1400 },
  { day: 'Fri', count: 2100 },
  { day: 'Sat', count: 2500 },
  { day: 'Sun', count: 2300 },
];

export default function AnalyticsPage() {
  const [timeframe, setTimeframe] = React.useState("last-30-days");
  const [mrrData, setMrrData] = React.useState(sassMetricsData);
  const [activeUserData, setActiveUserData] = React.useState(activeUsersData);

  // Simple mock filtering logic
  React.useEffect(() => {
    console.log("Timeframe changed:", timeframe);
    if (timeframe === "last-7-days") {
      setMrrData(sassMetricsData.slice(-2));
      setActiveUserData(activeUsersData.slice(-3));
    } else if (timeframe === "last-30-days") {
      setMrrData(sassMetricsData.slice(-4));
      setActiveUserData(activeUsersData);
    } else {
      setMrrData(sassMetricsData);
      setActiveUserData(activeUsersData);
    }
  }, [timeframe]);

  const handleExport = () => {
    console.log("Export triggered for timeframe:", timeframe);
    
    try {
      // Collect data for export
      const headers = ["Month", "Actual MRR", "Target MRR", "Active Users"];
      const rows = mrrData.map((m, i) => [
        m.month,
        m.mrr,
        m.target,
        activeUserData[i]?.count || 0
      ]);

      // Create CSV content
      const csvContent = [
        headers.join(","),
        ...rows.map(r => r.join(","))
      ].join("\n");

      // Create download link
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `analytics_report_${timeframe}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      console.log("Clicking virtual link...");
      link.click();
      document.body.removeChild(link);
      
      // Cleanup
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export failed:", error);
    }
  };

  return (
    <div className="w-full space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <PageHeader 
        title="Data Analytics" 
        subtitle="Analyze your performance metrics and customer behavior in real-time."
        breadcrumbs={["Zenith", "Main", "Analytics"]} 
      />
        <div className="flex items-center gap-3">
          <Select 
            value={timeframe}
            onChange={setTimeframe}
            options={[
              { value: "last-7-days", label: "Last 7 Days" },
              { value: "last-30-days", label: "Last 30 Days" },
              { value: "last-90-days", label: "Last 90 Days" },
              { value: "this-year", label: "This Year" },
            ]}
            className="min-w-[160px]"
          />
          <Button 
            variant="solid" 
            color="teal" 
            size="sm" 
            icon={Download} 
            onClick={handleExport}
          >
            Export
          </Button>
        </div>
      </div>

      {/* Analytics KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "MRR", value: "$245,000", diff: "+15.2%", icon: TrendingUp, color: "teal" },
          { label: "ARR", value: "$2.94M", diff: "+12.1%", icon: Users, color: "teal" },
          { label: "Churn Rate", value: "2.4%", diff: "-0.5%", icon: Clock, color: "slate" },
          { label: "LTV", value: "$4,820", diff: "+4.2%", icon: MousePointer2, color: "teal" },
        ].map((kpi, i) => (
          <div key={i} className="bg-white dark:bg-[#32363b] p-5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{kpi.label}</span>
              <div className={cn(
                "h-8 w-8 rounded flex items-center justify-center",
                kpi.color === 'teal' ? "bg-teal-500/10 text-teal-600" : 
                kpi.color === 'slate' ? "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
              )}>
                <kpi.icon className="h-4 w-4" />
              </div>
            </div>
            <div className="flex items-end justify-between">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">{kpi.value}</h3>
              <span className={cn(
                "text-[10px] font-extrabold",
                kpi.diff.startsWith('+') ? "text-teal-500" : "text-rose-500"
              )}>
                {kpi.diff}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Revenue Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-[#32363b] p-6 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">MRR Growth vs Target</h4>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-teal-600" />
                <span className="text-[10px] font-bold text-slate-500 uppercase">Actual MRR</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-slate-400" />
                <span className="text-[10px] font-bold text-slate-500 uppercase">Target</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mrrData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.1} />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: 'none', 
                    borderRadius: '4px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(value: any) => [`$${value.toLocaleString()}`, "Amount"]}
                />
                <Bar dataKey="mrr" fill="#0d9488" radius={[4, 4, 0, 0]} barSize={32} />
                <Bar dataKey="target" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Traffic Sources - Pie Chart */}
        <div className="bg-white dark:bg-[#32363b] p-6 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-8">Churn Analysis</h4>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={churnData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {churnData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {churnData.map((data, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{data.name}</span>
                </div>
                <span className="text-xs font-bold text-slate-900 dark:text-white">{data.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Session Duration - Area Chart */}
        <div className="lg:col-span-3 bg-white dark:bg-[#32363b] p-6 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-8">Active Users Growth</h4>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={activeUserData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: 'none', 
                    borderRadius: '4px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Area type="monotone" dataKey="count" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Smart Insights & Alerts */}
        <div className="lg:col-span-3 bg-slate-900 dark:bg-slate-950 p-6 rounded-lg border border-slate-800 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <TrendingUp className="h-32 w-32 text-teal-500" />
          </div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
            Smart Insights
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
            <div className="bg-slate-800/50 p-4 rounded-md border border-slate-700/50">
              <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest block mb-1">Growth Opportunity</span>
              <p className="text-sm text-slate-300 font-medium">Your MRR is growing 15% faster than your target. Consider increasing your customer acquisition budget by 10%.</p>
            </div>
            <div className="bg-slate-800/50 p-4 rounded-md border border-slate-700/50">
              <span className="text-[10px] font-bold text-rose-400 uppercase tracking-widest block mb-1">Risk Alert</span>
              <p className="text-sm text-slate-300 font-medium">Churn rate for the "Expansion" cohort has spiked by 2%. Investigation of recent feature changes recommended.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
