import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Share2, Globe, Search, ArrowRight, UserCheck, TrendingUp } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';

const Showcase = () => {
  const creators = [
    { 
      name: 'Elena Rodriguez', 
      handle: '@elena_travels', 
      category: 'Lifestyle', 
      img: 'https://i.pravatar.cc/300?u=elena',
      views: '1.2M',
      theme: 'lemon'
    },
    { 
      name: 'Marcus Chen', 
      handle: '@marcus_visuals', 
      category: 'Photography', 
      img: 'https://i.pravatar.cc/300?u=marcus',
      views: '840k',
      theme: 'dark'
    },
    { 
      name: 'Sarah Jordan', 
      handle: '@sarah_wellness', 
      category: 'Health', 
      img: 'https://i.pravatar.cc/300?u=sarah',
      views: '450k',
      theme: 'glass'
    },
    { 
      name: 'David Blake', 
      handle: '@blake_music', 
      category: 'Musician', 
      img: 'https://i.pravatar.cc/300?u=david',
      views: '2.1M',
      theme: 'lemon'
    },
    { 
      name: 'Yuki Sato', 
      handle: '@yuki_codes', 
      category: 'Developer', 
      img: 'https://i.pravatar.cc/300?u=yuki',
      views: '310k',
      theme: 'dark'
    },
    { 
      name: 'Amara Okafor', 
      handle: '@amara_art', 
      category: 'Digital Artist', 
      img: 'https://i.pravatar.cc/300?u=amara',
      views: '720k',
      theme: 'glass'
    }
  ];

  return (
    <div className="bg-surface text-[#1a1a1a] selection:bg-accent selection:text-black min-h-screen">
      <Navbar />

      {/* 🚀 Hero Header */}
      <section className="pt-40 pb-20 px-6 overflow-hidden relative">
        <div className="absolute inset-0 -z-10">
           <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-100/30 blur-[130px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-xl px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.2em] mb-8 shadow-sm border border-white/40">
              <UserCheck size={14} className="text-accent" /> INFINITY SHOWCASE
            </div>
            <h1 className="text-glow mb-8 leading-[0.9] tracking-[-0.04em]">
              The faces of the <br />
              <span className="text-lemon-glow italic font-light drop-shadow-sm">new creator economy.</span>
            </h1>
            <p className="text-xl md:text-2xl font-bold text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Explore the world’s most impactful bio pages. High-performing identities built with MiniLink.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 🔍 Search & Filter */}
      <section className="pb-12 px-6">
         <div className="max-w-6xl mx-auto">
            <div className="bg-white/80 backdrop-blur-xl p-3 border border-slate-100 rounded-[2.5rem] shadow-soft flex items-center gap-4 pr-10">
               <div className="w-14 h-14 bg-black rounded-[1.5rem] flex items-center justify-center text-white">
                  <Search size={24} />
               </div>
               <input 
                 type="text" 
                 placeholder="Filter by niche, username, or aesthetic..." 
                 className="flex-1 bg-transparent border-none outline-none font-bold text-lg text-[#1a1a1a] placeholder:text-slate-300"
               />
               <div className="hidden md:flex gap-3">
                  <span className="px-5 py-2 rounded-2xl bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-black cursor-pointer transition-all">Trending</span>
                  <span className="px-5 py-2 rounded-2xl bg-accent text-[10px] font-black uppercase tracking-widest text-black cursor-pointer shadow-lg shadow-yellow-400/20">Aesthetic</span>
                  <span className="px-5 py-2 rounded-2xl bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-black cursor-pointer transition-all">Verified</span>
               </div>
            </div>
         </div>
      </section>

      {/* 💎 Creator Gallery */}
      <section className="pb-40 px-6">
        <div className="max-w-7xl mx-auto">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {creators.map((creator, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="group relative"
                >
                  <div className="bento-item border-slate-100 bg-white p-8 relative overflow-hidden flex flex-col items-center text-center">
                    {/* Background Graphic */}
                    <div className={`absolute top-0 left-0 w-full h-[15%] ${creator.theme === 'lemon' ? 'bg-accent' : creator.theme === 'dark' ? 'bg-slate-950' : 'bg-slate-100'} transition-all group-hover:h-[20%]`}></div>
                    
                    <div className="relative mt-4 mb-8 group-hover:scale-105 transition-transform duration-500">
                      <div className="w-32 h-32 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl p-1 bg-white relative">
                        <img src={creator.img} alt={creator.name} className="w-full h-full object-cover rounded-[2rem]" />
                        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-accent rounded-2xl flex items-center justify-center border-4 border-white text-black shadow-xl">
                           <Sparkles size={14} fill="currentColor" />
                        </div>
                      </div>
                    </div>

                    <h3 className="text-2xl font-black mb-1 italic tracking-tight">{creator.name}</h3>
                    <p className="text-slate-400 font-bold mb-6 italic">{creator.handle}</p>
                    
                    <div className="bg-slate-50 px-6 py-2 rounded-full mb-8 inline-block border border-slate-100">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{creator.category}</span>
                    </div>

                    <div className="w-full border-t border-slate-50 pt-8 flex items-center justify-between">
                       <div className="flex flex-col items-start gap-1">
                          <span className="text-[8px] font-black uppercase tracking-widest text-slate-300">Cluster Reach</span>
                          <div className="flex items-center gap-1.5 font-black text-xs">
                             <TrendingUp size={12} className="text-accent" /> {creator.views}
                          </div>
                       </div>
                       <div className="flex gap-2">
                          <button className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all">
                             <Heart size={18} />
                          </button>
                          <button className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 hover:text-black hover:bg-slate-100 transition-all">
                             <Share2 size={18} />
                          </button>
                       </div>
                    </div>
                  </div>
                </motion.div>
              ))}
           </div>

           <div className="mt-24 text-center">
              <Button variant="outline" className="px-16 py-6 text-xl mx-auto flex items-center gap-3">
                 Load More Identities <ArrowRight size={20} />
              </Button>
           </div>
        </div>
      </section>

      {/* 🔮 Hero CTA */}
      <section className="py-40 bg-white relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-accent/5 -z-10"></div>
        <div className="max-w-4xl mx-auto px-6">
           <h2 className="text-glow mb-10 italic">Ready for <br/> your spotlight?</h2>
           <p className="text-2xl font-bold text-slate-400 mb-16 max-w-2xl mx-auto">Join the world's most innovative group of creators and claim your free link node today.</p>
           <Button variant="lemon" className="py-6 px-16 text-xl shadow-2xl">Claim My Profile</Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Showcase;
