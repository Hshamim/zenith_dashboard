"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface LogoProps {
  className?: string;
  showText?: boolean;
  isCollapsed?: boolean;
  brandName?: string;
}

/**
 * A premium, modern logo component for the SaaS dashboard.
 * Features a geometric SVG icon with smooth animations.
 */
export default function Logo({ 
  className, 
  showText = true, 
  isCollapsed = false,
  brandName = "Zenith"
}: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3 select-none group", className)}>
      <motion.div 
        className="relative flex items-center justify-center h-10 w-10 shrink-0"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Premium Wordmark Symbol (Initial + Logical Accent) */}
        <div className="h-full w-full bg-slate-900 dark:bg-white rounded-lg flex items-center justify-center shadow-md group-hover:shadow-teal-500/30 group-hover:bg-slate-800 dark:group-hover:bg-slate-50 transition-all duration-300">
          <span className="text-white dark:text-slate-950 font-black text-xl leading-none select-none">
            {brandName.charAt(0)}
          </span>
          {/* Logical Accent Dot - Subtle Breathing */}
          <motion.div 
            className="absolute top-2 right-2 h-1.5 w-1.5 bg-teal-500 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>

      {showText && !isCollapsed && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col"
        >
          <div className="flex items-baseline gap-1">
            <motion.span 
              className="text-xl font-black text-inherit uppercase leading-none"
              animate={{ letterSpacing: "0.4em" }}
              whileHover={{ letterSpacing: "0.45em" }}
              transition={{ duration: 0.3 }}
            >
              {brandName}
            </motion.span>
            <motion.span 
              className="h-1.5 w-1.5 bg-teal-500 rounded-full mb-0.5"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <span className="text-[8px] font-black text-teal-600 dark:text-teal-400/70 uppercase tracking-[0.4em] mt-1.5 opacity-80 leading-none">
            Strategic Engine
          </span>
        </motion.div>
      )}
    </div>
  );
}
