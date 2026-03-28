"use client";

import React from 'react';
import PageHeader from '@/components/PageHeader';
import { motion } from 'framer-motion';
import { 
  Search, 
  BookOpen, 
  MessageCircle, 
  LifeBuoy, 
  ChevronRight, 
  ArrowUpRight,
  PlayCircle,
  Clock,
  ExternalLink
} from 'lucide-react';
import Button from '@/components/ui/Button';

const FAQS = [
  { q: "How do I change my workspace?", a: "Click the workspace switcher in the top left header to toggle between your organizations." },
  { q: "Can I export my analytics data?", a: "Yes, all chart data can be exported as CSV or JSON via the Export button in the Analytics dashboard." },
  { q: "Is there a limit to API requests?", a: "The Pro plan includes 1 million requests per month. Limits vary based on your selected tier." },
  { q: "How do I reset my API keys?", a: "Go to Settings > Security and scroll down to the API Management section to rotate keys." },
];

export default function HelpPage() {
  return (
    <>
      <PageHeader 
        title="Help Center"
        subtitle="Search our knowledge base or browse categories below for assistance."
        breadcrumbs={["Zenith", "App", "Help"]}
      />
      <div className="space-y-12 w-full pb-12">
        {/* Hero Search Section */}
        <div className="text-center space-y-4 py-8">
           <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight"
           >
             How can we help?
           </motion.h1>
           <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
             Search our comprehensive documentation or reach out to our support team for personalized assistance.
           </p>
           
           <div className="max-w-xl mx-auto relative mt-8">
             <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-teal-500/10 rounded-4xl rotate-12 blur-3xl" />
             <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-teal-500/10 rounded-4xl -rotate-12 blur-3xl" />
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
             <input 
               type="text" 
               placeholder="Search for articles, guides, and more..."
               className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all shadow-sm outline-none"
             />
           </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: BookOpen, title: "Getting Started", desc: "Learn the basics of Zenith and set up your first workspace." },
            { icon: LifeBuoy, title: "Support Center", desc: "Browse common issues and find solutions for your technical needs." },
            { icon: MessageCircle, title: "Community", desc: "Join the discussion with other users and share tips." }
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-[#32363b] p-8 rounded-3xl border border-slate-200 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className="h-14 w-14 rounded-2xl bg-teal-50 dark:bg-teal-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <item.icon className="h-7 w-7 text-teal-600 dark:text-teal-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{item.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6">{item.desc}</p>
              <button className="flex items-center gap-2 text-teal-600 dark:text-teal-400 font-bold group/btn">
                Read More
                <ChevronRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8">
          <div className="space-y-6">
             <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Frequently Asked Questions</h2>
             <div className="space-y-4">
                {FAQS.map((faq, i) => (
                  <details key={i} className="bg-white dark:bg-[#32363b] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden group">
                    <summary className="px-6 py-5 cursor-pointer font-bold text-slate-900 dark:text-white list-none flex items-center justify-between">
                      {faq.q}
                      <ChevronRight className="h-5 w-5 text-slate-400 group-open:rotate-90 transition-transform" />
                    </summary>
                    <div className="px-6 pb-5 text-slate-500 dark:text-slate-400">
                      {faq.a}
                    </div>
                  </details>
                ))}
             </div>
          </div>

          <div className="space-y-6">
             <h2 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Tutorials & Resources</h2>
             <div className="grid gap-4">
                {[
                  { title: "Advanced Dashboard Mastery", time: "12 min", type: "Video" },
                  { title: "API Integration Guide", time: "8 min", type: "Article" },
                  { title: "Custom Theme Blueprint", time: "15 min", type: "Guide" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-5 bg-white dark:bg-[#32363b] rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-teal-500/50 transition-colors group cursor-pointer">
                    <div className="flex items-center gap-4">
                       <div className="h-10 w-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center">
                          {item.type === "Video" ? <PlayCircle className="h-5 w-5 text-teal-600" /> : <BookOpen className="h-5 w-5 text-slate-400" />}
                       </div>
                       <div>
                          <p className="font-bold text-slate-900 dark:text-white">{item.title}</p>
                          <div className="flex items-center gap-3 mt-1">
                             <span className="text-[10px] font-black uppercase text-slate-400">{item.type}</span>
                             <div className="h-1 w-1 rounded-full bg-slate-300" />
                             <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
                                <Clock className="h-3 w-3" /> {item.time}
                             </span>
                          </div>
                       </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-300 group-hover:text-teal-600 transition-colors" />
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-slate-900 dark:bg-teal-500/10 rounded-4xl p-12 text-center space-y-6 overflow-hidden relative border border-white/5 shadow-2xl">
            <div className="absolute top-0 right-0 p-8 opacity-10">
               <LifeBuoy className="h-64 w-64 rotate-12" />
            </div>
            <h2 className="text-3xl font-black text-white uppercase tracking-tight">Still need help?</h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Can't find what you're looking for? Our dedicated support team is available 24/7 to help you with any questions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
               <Button 
                variant="solid" 
                color="teal" 
                size="lg" 
                icon={MessageCircle} 
                className="shadow-xl shadow-teal-500/20"
               >
                 Chat with Support
               </Button>
               <Button 
                variant="outline" 
                color="white" 
                size="lg" 
                icon={ArrowUpRight}
                fullWidth
                className="mt-auto border border-white/5"
               >
                  Create Ticket
               </Button>
            </div>
        </div>
      </div>
    </>
  );
}
