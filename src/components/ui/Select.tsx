"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Option {
  value: string;
  label: string;
}

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  className?: string;
  placeholder?: string;
}

export default function Select({ value, onChange, options, className, placeholder }: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(opt => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={cn("relative", className)} ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-full flex items-center justify-between px-4 py-2 text-sm font-medium transition-all transition-duration-200 cursor-pointer outline-none",
          "bg-white dark:bg-[#32363b] border border-slate-200 dark:border-slate-800 rounded-md",
          "text-slate-900 dark:text-white hover:border-teal-500/50",
          isOpen && "ring-2 ring-teal-500/20 border-teal-500 shadow-lg shadow-teal-500/5"
        )}
      >
        <span className="truncate">{selectedOption ? selectedOption.label : placeholder || 'Select option'}</span>
        <ChevronDown className={cn("h-4 w-4 text-slate-400 transition-transform duration-200 ml-2", isOpen && "rotate-180 text-teal-500")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.1, ease: "easeOut" }}
            className="absolute z-50 w-full mt-2 bg-white dark:bg-[#32363b] border border-slate-200 dark:border-slate-800 rounded-md shadow-2xl overflow-hidden py-1.5"
          >
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2 text-sm transition-colors relative group",
                  value === option.value 
                    ? "bg-teal-500/10 text-teal-600 dark:text-teal-400 font-bold" 
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/80"
                )}
              >
                <span className="truncate relative z-10">{option.label}</span>
                {value === option.value && (
                  <Check className="h-3.5 w-3.5 text-teal-500 shrink-0" />
                )}
                {/* Custom Hover Highlight */}
                <div className="absolute inset-0 bg-teal-500/0 group-hover:bg-teal-500/5 transition-colors duration-150" />
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
