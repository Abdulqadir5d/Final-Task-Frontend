import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Layout, Palette, Zap, ArrowRight, Layers } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import MobileMockup from '../components/ui/MobileMockup';

const Templates = () => {
  const templates = [
    { 
      name: 'Lemon Elite', 
      desc: 'The viral high-contrast aesthetic that drives conversion.', 
      theme: 'lemon',
      tag: 'POPULAR'
    },
    { 
      name: 'Midnight Matrix', 
      desc: 'Sleek, professional dark mode for the modern creator.', 
      theme: 'dark',
      tag: 'PREMIUM'
    },
    { 
      name: 'Frosted Glass', 
      desc: 'Soft glassmorphism with deep translucency effects.', 
      theme: 'glass',
      tag: 'NEW'
    },
    { 
      name: 'Standard Node', 
      desc: 'Minimalist lighting with pure focus on your content.', 
      theme: 'light',
      tag: 'FREE'
    }
  ];

  return (
    <div className="bg-surface text-[#1a1a1a] selection:bg-accent selection:text-black min-h-screen">
      <Navbar />

      {/* 🚀 Hero Header */}
      <section className="pt-40 pb-20 px-6 overflow-hidden relative">
        <div className="absolute inset-0 -z-10">
           <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-accent/5 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-xl px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.2em] mb-8 shadow-sm border border-white/40">
              <Palette size={14} className="text-accent" /> READY-MADE NODES
            </div>
            <h1 className="text-glow mb-8 leading-[0.9] tracking-[-0.04em]">
              Design without <br />
              <span className="text-lemon-glow italic">the effort.</span>
            </h1>
            <p className="text-xl md:text-2xl font-bold text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Professional themes engineered for reach. Just pick your matrix and start growing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 🔮 Visual Gallery */}
      <section className="pb-40 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            {templates.map((template, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 p-10 rounded-[4rem] border border-slate-50 transition-all duration-700 bg-white/40 backdrop-blur-sm group hover:bg-white hover:shadow-soft hover:border-black/5 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="flex flex-col justify-center order-2 lg:order-1">
                   <div className="flex items-center gap-3 mb-6">
                      <span className="text-[10px] font-black bg-slate-950 text-white px-4 py-1.5 rounded-full tracking-[0.2em]">{template.tag}</span>
                   </div>
                   <h3 className="text-4xl font-black mb-4 italic tracking-tight">{template.name}</h3>
                   <p className="text-lg font-bold text-slate-400 mb-8 leading-relaxed max-w-sm">
                      {template.desc}
                   </p>
                   <div className="space-y-4 mb-10">
                      <FeatureItem label="Unlimited Reach Tracking" />
                      <FeatureItem label="Custom Animated Nodes" />
                      <FeatureItem label="Global Font Sync" />
                   </div>
                   <Button variant="lemon" className="w-fit px-10 h-14">
                      Use Template <ArrowRight size={18} />
                   </Button>
                </div>

                <div className="relative flex justify-center order-1 lg:order-2">
                   <div className="absolute inset-0 bg-accent/20 blur-[100px] rounded-full scale-50 group-hover:scale-100 transition-transform duration-1000"></div>
                   <div className="scale-[0.85] lg:scale-100 origin-center transition-transform duration-700 group-hover:scale-[1.03]">
                      <MobileMockup 
                         theme={template.theme} 
                         name={template.name} 
                         bio={`Perfect choice for ${template.name.toLowerCase()} enthusiasts seeking global growth.`}
                      />
                   </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-40 bento-item bg-slate-950 text-white border-none p-20 relative overflow-hidden text-center group">
               <div className="absolute top-0 left-0 w-full h-full bg-accent/5 blur-[100px] group-hover:bg-accent/10 transition-colors"></div>
               <div className="relative z-10 max-w-3xl mx-auto">
                  <div className="w-20 h-20 bg-accent rounded-3xl flex items-center justify-center text-black mx-auto mb-10 shadow-3xl">
                     <Layers size={40} />
                  </div>
                  <h2 className="text-white italic text-5xl mb-8 leading-none">Your branding, <br/> your rules.</h2>
                  <p className="text-slate-500 font-bold text-xl mb-12">Don't like our templates? Use our Custom Theme Matrix to build your own visual identity from scratch.</p>
                  <Button variant="lemon" className="py-6 px-16 text-xl">Create Custom Theme</Button>
               </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const FeatureItem = ({ label }) => (
  <div className="flex items-center gap-3">
    <div className="w-1.5 h-1.5 bg-accent rounded-full mb-0.5" />
    <span className="text-sm font-black tracking-tight text-slate-700 uppercase tracking-widest leading-none translate-y-[1px]">{label}</span>
  </div>
);

export default Templates;
