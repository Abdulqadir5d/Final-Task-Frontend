import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Sparkles, 
  BarChart3, 
  Zap, 
  ShieldCheck, 
  Smartphone, 
  Layers, 
  MousePointer2, 
  Globe,
  Plus
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';
import MobileMockup from '../components/ui/MobileMockup';

const Home = () => {
  return (
    <div className="bg-surface text-[#1a1a1a] selection:bg-accent selection:text-black">
      <Navbar />

      {/* 🚀 Hero Section - World Class SaaS Elevation */}
      <section className="relative pt-40 pb-20 md:pt-56 md:pb-40 px-6 overflow-hidden">
        {/* Background Mesh Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
           <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent/20 blur-[120px] rounded-full"></div>
           <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-100/40 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-xl px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.2em] mb-10 shadow-sm border border-white/40">
              <Sparkles size={14} className="text-accent" /> TRUSTED BY 70M+ CREATORS
            </div>
            
            <h1 className="text-glow mb-8 leading-[0.9] tracking-[-0.04em] drop-shadow-sm">
              Your entire world <br />
              <span className="text-lemon-glow">in one link.</span>
            </h1>
            
            <p className="text-xl md:text-2xl font-bold text-slate-400 mb-12 max-w-xl leading-relaxed">
              Ditch the complex websites. Build a high-converting profile page in seconds and share everything you do in one simple URL.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative group max-w-sm w-full">
                <input 
                  type="text" 
                  placeholder="minilink.bio/yourname"
                  className="w-full bg-white/80 backdrop-blur-xl border border-slate-200 p-5 rounded-3xl text-lg font-bold outline-none focus:border-black transition-all shadow-inner"
                />
                <div className="absolute inset-0 rounded-3xl group-focus-within:ring-4 ring-accent/20 -z-10 transition-all"></div>
              </div>
              <Button variant="lemon" className="py-5 px-10 text-lg shadow-2xl hover:shadow-yellow-400/30">
                Claim My Link <ArrowRight size={20} />
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-6">
                <div className="flex -space-x-3">
                   {[1,2,3,4].map(i => (
                     <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-slate-100 shadow-sm">
                        <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                     </div>
                   ))}
                </div>
                <p className="text-sm font-black text-slate-400 uppercase tracking-widest">
                   +15k Joined today
                </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <MobileMockup />
          </motion.div>
        </div>
      </section>

      {/* 🏆 Social Proof Cloud - Premium Icons */}
      <section className="py-20 border-y border-slate-50 bg-white/20 backdrop-blur-sm overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
           <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale contrast-125">
              <span className="text-3xl font-black tracking-tighter">FORBES</span>
              <span className="text-3xl font-black tracking-tighter">WIRED</span>
              <span className="text-3xl font-black tracking-tighter uppercase italic">Vogue</span>
              <span className="text-3xl font-black tracking-tighter">TechCrunch</span>
              <span className="text-3xl font-black tracking-tighter">COMPLEX</span>
           </div>
        </div>
      </section>

      {/* 💎 Bento Grid Features - Professional SaaS Section */}
      <section className="py-32 md:py-48 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-24">
            <div className="accent-line-saas mb-8"></div>
            <h2 className="text-glow mb-8 leading-none italic">Powerful tools. <br/> Zero complexity.</h2>
            <p className="text-xl font-bold text-slate-400">Everything you need to grow your personal brand, right at your fingertips.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Main Bento Feature */}
            <div className="md:col-span-2 bento-item bg-lemon-50 border-lemon-100">
               <div className="relative z-10">
                 <h3 className="text-4xl mb-4">Deep Insights</h3>
                 <p className="text-lg font-bold text-slate-500 max-w-sm mb-8">Understand your fans like never before with real-time geographic and device data.</p>
                 <div className="h-40 bg-white/60 p-6 rounded-3xl border border-lemon-100 shadow-inner flex items-end gap-3">
                    {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                      <div key={i} className="flex-1 bg-[#ffea00] rounded-t-lg transition-all hover:scale-110" style={{ height: `${h}%` }}></div>
                    ))}
                 </div>
               </div>
               <div className="absolute top-10 right-[-5%] opacity-10">
                  <BarChart3 size={200} className="text-accent" />
               </div>
            </div>

            <div className="bento-item">
               <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center text-white mb-8 shadow-xl">
                  <Zap size={24} fill="currentColor" />
               </div>
               <h3 className="text-2xl mb-4">Instant Polish</h3>
               <p className="font-bold text-slate-400">Ready-made themes that make you look professional in seconds.</p>
            </div>

            <div className="bento-item">
               <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center text-black mb-8 shadow-xl">
                  <ShieldCheck size={24} />
               </div>
               <h3 className="text-2xl mb-4">Secure & Private</h3>
               <p className="font-bold text-slate-400">Your data is yours. We prioritize security so you can focus on building.</p>
            </div>

            <div className="md:col-span-2 bento-item bg-slate-950 text-white border-none">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                  <div>
                    <h3 className="text-white text-4xl mb-4 italic font-black">Mobile First</h3>
                    <p className="text-slate-400 font-bold mb-8">Optimized for every device. Your bio page looks stunning everywhere, from TikTok to LinkedIn.</p>
                    <Button variant="lemon" className="px-10 h-14">Get App</Button>
                  </div>
                  <div className="flex justify-center md:justify-end">
                      <div className="w-48 h-48 bg-accent/20 rounded-full blur-[60px] absolute"></div>
                      <Smartphone size={160} className="text-white/10 relative z-10" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🔮 Interactive CTA - Bold SaaS Ending */}
      <section className="py-40 md:py-64 bg-surface rounded-t-[5rem] overflow-hidden relative">
         <div className="absolute inset-0 bg-accent/5 -z-10"></div>
         <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-glow mb-12 tracking-[-0.05em] leading-[0.85]">
                Start building your <br/>
                <span className="text-lemon-glow italic">digital future.</span>
              </h2>
              <p className="text-2xl font-bold text-slate-400 mb-16 max-w-2xl mx-auto">
                No credit card. No complexity. Join 70M+ people and claiming your free link today.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-lg mx-auto">
                 <Button variant="primary" className="py-6 px-12 text-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)]">
                    Create My Link
                 </Button>
                 <Button variant="saas-outline" className="py-6 px-12 text-xl border-2">
                    Pricing
                 </Button>
              </div>
            </motion.div>
         </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
