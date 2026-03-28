"use client";

import React from 'react';
import Link from 'next/link';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Chrome,
  Github,
  Layout,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { premiumVariants } from '@/lib/animations';
import Logo from '@/components/Logo';
import { useAuth } from '@/components/AuthProvider';
import Button from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = React.useState('admin@zenith.com');
  const [password, setPassword] = React.useState('password123');
  const [error, setError] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const success = await login({ email, password });
    if (success) {
      router.push('/');
    } else {
      setError('Invalid email or password');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-40px)] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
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
               The enterprise-grade dashboard for high-growth teams. Experience speed, precision, and state-of-the-art aesthetics.
            </motion.p>
          </div>

          {/* Floating UI Previews (Professional Aesthetic) */}
          <div className="relative z-10 space-y-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/5 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-2xl"
            >
               <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Revenue</span>
                  <span className="text-[10px] font-bold text-teal-400 bg-teal-400/10 px-2 py-0.5 rounded">+12.5%</span>
               </div>
               <div className="text-2xl font-bold">$128,430</div>
               <div className="mt-3 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '70%' }}
                    transition={{ delay: 1, duration: 1.5 }}
                    className="h-full bg-teal-500"
                  />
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
                    <Zap className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">System Health</div>
                    <div className="text-sm font-bold">Optimized</div>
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
            <div className="mb-10 text-center md:text-left">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Sign In</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  Don't have an account? <Link href="/auth/register" className="text-teal-600 hover:underline font-bold">Register Now</Link>
                </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-red-500 text-xs font-bold uppercase tracking-wider text-center">
                  {error}
                </div>
              )}
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="admin@zenith.com"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-slate-900 dark:text-white"
                    />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Password</label>
                    <Link href="#" className="text-[10px] font-bold text-teal-600 hover:underline uppercase tracking-widest">Forgot Password?</Link>
                </div>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input 
                        type="password" 
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-slate-900 dark:text-white"
                    />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500" />
                <label htmlFor="remember" className="text-xs text-slate-500">Keep me signed in</label>
              </div>

              <Button 
                type="submit"
                isLoading={loading}
                fullWidth
                size="lg"
                className="mt-2"
              >
                {loading ? "AUTHENTICATING..." : "SIGN IN"}
              </Button>

              <div className="relative flex items-center justify-center py-4">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-100 dark:border-slate-800"></div>
                </div>
                <span className="relative px-4 bg-white dark:bg-[#32363b] text-[10px] font-bold text-slate-400 uppercase tracking-widest">OR CONTINUE WITH</span>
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
