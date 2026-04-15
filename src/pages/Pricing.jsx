import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Zap, Sparkles, ArrowRight, ShieldCheck, Globe } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';

const Pricing = () => {
  return (
    <div className="bg-surface text-[#1a1a1a] selection:bg-accent selection:text-black">
      <Navbar />

      {/* 🚀 Hero Header */}
      <section className="pt-40 pb-20 px-6 overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
           <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-accent/10 blur-[130px] rounded-full"></div>
           <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-100/30 blur-[130px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-xl px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.2em] mb-8 shadow-sm border border-white/40">
              <Zap size={14} className="text-accent" fill="currentColor" /> UNLIMITED POTENTIAL
            </div>
            <h1 className="text-glow mb-8 leading-[0.9] tracking-[-0.04em]">
              Simple plans for <br />
              <span className="text-lemon-glow">galactic growth.</span>
            </h1>
            <p className="text-xl md:text-2xl font-bold text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Choose the tier that fits your stage of the journey. No hidden fees, just pure impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 💳 Pricing Cards - World Class Grid */}
      <section className="pb-32 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Free Tier */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-soft flex flex-col items-start relative overflow-hidden group hover:border-black/5"
          >
            <div className="w-16 h-16 bg-slate-50 rounded-[1.5rem] flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
               <Globe className="text-slate-300" size={32} />
            </div>
            <h3 className="text-3xl font-black mb-2 italic">Starter Node</h3>
            <p className="text-slate-400 font-bold mb-8 italic">Perfect for clean beginnings.</p>
            
            <div className="flex items-end gap-2 mb-12">
               <span className="text-6xl font-black tracking-tighter">$0</span>
               <span className="text-slate-300 font-black uppercase tracking-widest text-xs mb-3">/ Lifetime</span>
            </div>

            <div className="space-y-5 w-full mb-12 flex-1">
               <FeatureItem label="5 Active Link Nodes" included />
               <FeatureItem label="Standard Page Themes" included />
               <FeatureItem label="Basic View Tracking" included />
               <FeatureItem label="MiniLink.bio Subdomain" included />
               <FeatureItem label="Advanced Branding Removal" included={false} />
               <FeatureItem label="Deep-Dive Analytics" included={false} />
            </div>

            <Button variant="outline" className="w-full py-6 text-xl">Get Started Free</Button>
          </motion.div>

          {/* Pro Tier - The Lemon Elite */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-slate-950 p-12 rounded-[4rem] border-none shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] flex flex-col items-start relative overflow-hidden group text-white"
          >
            {/* Elite Glows */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 blur-[100px] rounded-full translate-x-1/3 -translate-y-1/3 group-hover:bg-accent/30 transition-colors"></div>
            
            <div className="absolute top-8 right-8 bg-accent text-black px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-2xl">
               <Sparkles size={14} fill="currentColor" /> MOST POPULAR
            </div>

            <div className="w-16 h-16 bg-white/10 rounded-[1.5rem] flex items-center justify-center mb-10 border border-white/5">
               <Zap className="text-accent" size={32} fill="currentColor" />
            </div>
            <h3 className="text-3xl font-black mb-2 italic text-white underline decoration-accent/30 underline-offset-8">Neural Pro</h3>
            <p className="text-slate-500 font-bold mb-8 italic">High-performance growth suite.</p>
            
            <div className="flex items-end gap-2 mb-12 relative z-10">
               <span className="text-7xl font-black tracking-tighter text-white strike-accent">$9</span>
               <div className="flex flex-col">
                  <span className="text-accent font-black uppercase tracking-widest text-[10px]">LIFETIME OFFER</span>
                  <span className="text-slate-500 font-black uppercase tracking-widest text-xs">/ Forever</span>
               </div>
            </div>

            <div className="space-y-5 w-full mb-12 flex-1 relative z-10">
               <FeatureItem label="Unlimited Link Nodes" included dark />
               <FeatureItem label="All Premium Themes & Effects" included dark />
               <FeatureItem label="Full Branding Removal" included dark />
               <FeatureItem label="Deep-Dive Metrics & CTR" included dark />
               <FeatureItem label="Custom URL Aliasing" included dark />
               <FeatureItem label="Priority Cluster Support" included dark />
            </div>

            <Button variant="lemon" className="w-full py-6 text-xl shadow-2xl shadow-yellow-400/20">Upgrade to Elite <ArrowRight size={20} /></Button>
          </motion.div>

        </div>
      </section>

      {/* 🛡️ Secure Payment Section */}
      <section className="py-24 bg-white border-y border-slate-50">
         <div className="max-w-4xl mx-auto px-6 text-center">
            <ShieldCheck size={48} className="text-slate-100 mx-auto mb-8" />
            <h2 className="text-4xl mb-6 italic">Secure Enterprise Payment</h2>
            <p className="text-slate-400 font-bold mb-12">We use Stripe for military-grade encryption. Your data is never stored on our servers.</p>
            <div className="flex justify-center flex-wrap gap-8 opacity-20 grayscale grayscale-100">
               <span className="text-2xl font-black tracking-tighter">VISA</span>
               <span className="text-2xl font-black tracking-tighteritalic">Mastercard</span>
               <span className="text-2xl font-black tracking-tighter uppercase">AMEX</span>
               <span className="text-2xl font-black tracking-tighter">PayPal</span>
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
};

const FeatureItem = ({ label, included, dark }) => (
  <div className="flex items-center gap-4">
    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${included ? (dark ? 'bg-accent/20 text-accent' : 'bg-accent/10 text-accent') : 'bg-slate-100 text-slate-300'}`}>
       {included ? <Check size={14} strokeWidth={4} /> : <X size={14} strokeWidth={4} />}
    </div>
    <span className={`text-sm font-black tracking-tight ${included ? (dark ? 'text-slate-200' : 'text-slate-900') : 'text-slate-300 line-through'}`}>
      {label}
    </span>
  </div>
);

export default Pricing;
