"use client";

import React from 'react';
import Link from 'next/link';
import { User, Mail, Lock, Eye, EyeOff, Chrome, Github, Zap, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { premiumVariants } from '@/lib/animations';
import Logo from '@/components/Logo';
import { useAuth } from '@/components/AuthProvider';
import Button from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { useToast } from '@/components/ui/Toast';

export default function RegisterPage() {
  const { login } = useAuth(); // We'll use login for auto-auth after register
  const router = useRouter();
  const [formData, setFormData] = React.useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = React.useState(false);

  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        showToast('Welcome to Zenith! Account created.', 'success');
        // Small delay to let the toast show
        setTimeout(() => {
          window.location.href = '/';
        }, 1000);
      } else {
        showToast(data.error || 'Registration failed', 'error');
        setLoading(false);
      }
    } catch (error) {
      console.error('Registration error:', error);
      showToast('An error occurred during registration', 'error');
      setLoading(false);
    }
  };
  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl bg-white dark:bg-[#32363b] rounded-lg border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden flex flex-col md:flex-row"
      >
        {/* Left Side: Brand/Premium Showcase */}
        <div className="md:w-5/12 bg-[#1a1d21] p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden hidden md:flex">
          {/* Background Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-full bg-[url('/brain/a61c9979-95f1-47dc-bea1-3cf4141ae01f/_1773418700573.png')] bg-cover bg-center opacity-20" />
          <div className="absolute top-0 left-0 w-full h-full bg-linear-to-br from-teal-500/20 via-transparent to-slate-900/50 pointer-events-none" />
          
          <div className="relative z-10">
             <div className="flex justify-center mb-8">
              <Logo brandName="Zenith" className="text-white" />
            </div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl font-extrabold leading-[1.1] mb-6 tracking-tight text-white"
            >
               Modern SaaS <br />
               <span className="text-teal-400">Intelligence.</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-300 text-base leading-relaxed max-w-sm"
            >
              Start your journey with the world's most advanced SaaS management platform. Built for performance, designed for clarity.
            </motion.p>
          </div>

          <div className="relative z-10 space-y-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/5 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-2xl"
            >
               <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Users</span>
                  <span className="text-[10px] font-bold text-teal-400 bg-teal-400/10 px-2 py-0.5 rounded">Real-time</span>
               </div>
               <div className="text-2xl font-bold">12,402</div>
               <div className="mt-3 flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-6 w-6 rounded-full border border-slate-800 bg-slate-700" />
                  ))}
                  <div className="h-6 w-6 rounded-full border border-slate-800 bg-teal-600 flex items-center justify-center text-[8px] font-bold">+99</div>
               </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white/5 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-2xl ml-6"
            >
               <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Security Status</div>
                    <div className="text-sm font-bold">Verified</div>
                  </div>
               </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="relative z-10 text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold"
          >
            © 2026 Zenith / Advanced Engineering
          </motion.div>
        </div>

        {/* Right Side: Form */}
        <div className="md:w-7/12 p-8 md:p-12 bg-white dark:bg-[#32363b]">
          <div className="max-w-md mx-auto">
            <div className="md:hidden flex justify-center mb-8">
              <Logo brandName="Zenith" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Create Account</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-8">
              Already have an account? <Link href="/auth/login" className="text-teal-600 hover:underline font-bold">Sign In</Link>
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">First Name</label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input 
                            type="text" 
                            required
                            value={formData.firstName}
                            onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                            placeholder="John"
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-slate-900 dark:text-white"
                        />
                    </div>
                </div>
                <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Last Name</label>
                    <input 
                        type="text" 
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                        placeholder="Doe"
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-slate-900 dark:text-white"
                    />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="john@example.com"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-slate-900 dark:text-white"
                    />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Password</label>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input 
                        type="password" 
                        required
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-slate-900 dark:text-white"
                    />
                </div>
              </div>

              <div className="flex items-center gap-2 py-2">
                <input type="checkbox" id="terms" required className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500" />
                <label htmlFor="terms" className="text-xs text-slate-500">
                    I agree to the <Link href="#" className="text-teal-600 hover:underline">Terms of Service</Link> and <Link href="#" className="text-teal-600 hover:underline">Privacy Policy</Link>
                </label>
              </div>

              <Button 
                type="submit"
                isLoading={loading}
                fullWidth
                size="lg"
                className="mt-4"
              >
                {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
              </Button>

              <div className="relative flex items-center justify-center py-6">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-100 dark:border-slate-800"></div>
                </div>
                <span className="relative px-4 bg-white dark:bg-[#32363b] text-[10px] font-bold text-slate-400 uppercase tracking-widest">OR REGISTER WITH</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button 
                  type="button" 
                  variant="outline"
                  color="slate"
                  fullWidth
                  icon={Chrome}
                  size="md"
                >
                    Google
                </Button>
                <Button 
                  type="button" 
                  variant="outline"
                  color="slate"
                  fullWidth
                  icon={Github}
                  size="md"
                >
                    Github
                </Button>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
