"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Target, 
  Users, 
  TrendingUp, 
  Sparkles,
  RefreshCcw,
  ArrowRight
} from 'lucide-react';
import Button from './ui/Button';

interface ZenithSimulatorProps {
  marketingSpend: number;
  setMarketingSpend: (val: number) => void;
  retentionRate: number;
  setRetentionRate: (val: number) => void;
  upsellVelocity: number;
  setUpsellVelocity: (val: number) => void;
  onReset: () => void;
}

export default function ZenithSimulator({ 
  marketingSpend, setMarketingSpend,
  retentionRate, setRetentionRate,
  upsellVelocity, setUpsellVelocity,
  onReset
}: ZenithSimulatorProps) {
  
  // Simulation Logic (Simulated multipliers)
  const currentGrowth = 12.5;
  const simulatedGrowth = currentGrowth + (marketingSpend * 0.5) + (retentionRate * 0.8) + (upsellVelocity * 0.3);
  const revenueImpact = (simulatedGrowth - currentGrowth) * 1200;

  return (
    <div className="p-6 bg-slate-50 dark:bg-slate-900/40 rounded-lg border border-slate-200 dark:border-slate-800/50 relative overflow-hidden group/sim">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 h-64 w-64 bg-teal-500/5 rounded-full blur-3xl pointer-events-none group-hover/sim:bg-teal-500/10 transition-colors" />
      
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-teal-500/10 rounded-md text-teal-400">
            <RefreshCcw className="h-5 w-5 animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">Scenario Laboratory</h3>
            <p className="text-[10px] text-slate-500 dark:text-slate-500 uppercase font-bold tracking-widest mt-0.5">Zenith growth modeler (BETA)</p>
          </div>
        </div>
        <Button variant="ghost" size="xs" color="slate" onClick={onReset} className="text-[9px] font-black uppercase tracking-widest px-2">
          Reset parameters
        </Button>
      </div>

      <div className="space-y-6 relative z-10">
        {/* Marketing Spend Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">
              <Target className="h-3.5 w-3.5 text-indigo-400" />
              Marketing Spend
            </label>
            <span className="text-xs font-black text-indigo-600 dark:text-indigo-400">+{marketingSpend}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={marketingSpend}
            onChange={(e) => setMarketingSpend(parseInt(e.target.value))}
            className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full appearance-none cursor-pointer accent-indigo-500 transition-all" 
          />
        </div>

        {/* Retention Focus Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">
              <Users className="h-3.5 w-3.5 text-teal-400" />
              Retention Focus
            </label>
            <span className="text-xs font-black text-teal-600 dark:text-teal-400">+{retentionRate}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={retentionRate}
            onChange={(e) => setRetentionRate(parseInt(e.target.value))}
            className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full appearance-none cursor-pointer accent-teal-500 transition-all" 
          />
        </div>

        {/* Upsell Velocity Slider */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">
              <TrendingUp className="h-3.5 w-3.5 text-teal-400" />
              Upsell Velocity
            </label>
            <span className="text-xs font-black text-teal-600 dark:text-teal-400">+{upsellVelocity}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={upsellVelocity}
            onChange={(e) => setUpsellVelocity(parseInt(e.target.value))}
            className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full appearance-none cursor-pointer accent-teal-500 transition-all" 
          />
        </div>
      </div>

      {/* Impact Card */}
      <motion.div 
        layout
        className="mt-8 p-4 bg-white dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800 shadow-lg shadow-teal-500/5 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <Sparkles className="h-12 w-12 text-teal-500" />
        </div>
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="h-12 w-12 rounded-full bg-linear-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
            <Zap className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-0.5">Projected revenue lift</p>
            <h4 className="text-2xl font-black text-slate-900 dark:text-white leading-none">
              +${revenueImpact.toLocaleString()}<span className="text-sm font-bold text-slate-400 ml-1">/mo</span>
            </h4>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/50 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <p className="text-[11px] font-bold text-teal-500 uppercase tracking-widest">{simulatedGrowth.toFixed(1)}%</p>
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">New growth rate</p>
          </div>
          <Button size="xs" variant="soft" color="teal" className="gap-1 px-3">
            Commit Strategy <ArrowRight className="h-3 w-3" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
