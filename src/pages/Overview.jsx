import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  MousePointer2, 
  Globe, 
  Plus, 
  ArrowUpRight, 
  Sparkles,
  Zap,
  Loader2,
  Smartphone,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Overview = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${API_URL}/profile/stats`, { withCredentials: true });
      setStats(res.data);
    } catch (err) {
      console.error('Failed to fetch stats');
    } finally {
      setLoading(false);
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: 'spring', damping: 25, stiffness: 200 } }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-32 space-y-4">
      <Loader2 className="animate-spin text-accent" size={48} />
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">Collecting Node Data...</p>
    </div>
  );

  return (
    <motion.div initial="hidden" animate="show" variants={container} className="space-y-12 pb-20">
      {/* Welcome Banner */}
      <header className="flex flex-col md:flex-row items-center justify-between gap-10">
        <motion.div variants={item} className="max-w-2xl">
          <div className="flex items-center gap-3 bg-white/60 backdrop-blur-xl border border-slate-100 px-4 py-2 rounded-2xl w-fit mb-6 shadow-sm">
             <Sparkles size={16} className="text-accent" />
             <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Global Cluster Ready</span>
          </div>
          <h1 className="text-glow text-5xl md:text-6xl mb-6 tracking-tighter leading-none italic">
            Dashboard <br />
            <span className="text-lemon-glow">Overview.</span>
          </h1>
          <p className="text-lg font-bold text-slate-400 leading-relaxed max-w-lg">
            Welcome back, {user?.name || 'Commander'}. Your identity has reached **{stats?.views}** viewers across the matrix.
          </p>
        </motion.div>

        <motion.div variants={item} className="flex flex-wrap gap-4">
           <Button variant="lemon" className="py-4 px-10 shadow-2xl" onClick={() => (window.location.href = '/dashboard/links')}>
              <Plus size={20} /> Add Node
           </Button>
           <Button variant="outline" className="py-4 px-10" onClick={() => (window.location.href = '/dashboard/profile')}>
              Visual Sync
           </Button>
        </motion.div>
      </header>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard label="Profile Reach" value={stats?.views || 0} icon={<Users className="text-accent" />} color="bg-black" />
          <StatCard label="Total Interaction" value={stats?.clicks || 0} icon={<MousePointer2 className="text-purple-400" />} color="bg-white" />
          <StatCard label="Network Health" value="Optimal" icon={<Zap className="text-green-400" />} color="bg-white" />
      </div>

      {/* V2: Growth Suite Snapshot */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Live Referrer Stream */}
         <motion.div variants={item} className="bento-item bg-white p-10 shadow-soft">
            <div className="flex justify-between items-center mb-10">
               <h3 className="italic tracking-tight flex items-center gap-3"><Globe size={20} className="text-accent" /> Origin Stream</h3>
               <a href="/dashboard/analytics" className="text-[10px] font-black uppercase text-slate-300 hover:text-black transition-colors flex items-center gap-1">Full Hub <ChevronRight size={12} /></a>
            </div>
            <div className="space-y-4">
               {stats?.sources?.length > 0 ? stats.sources.slice(0, 3).map((source, idx) => (
                 <div key={idx} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-[10px] font-black">{source.name[0]}</div>
                    <div className="flex-1">
                       <div className="flex justify-between text-[11px] font-black mb-1.5 uppercase tracking-widest">
                          <span className="text-slate-400">{source.name}</span>
                          <span className="text-slate-900">{source.value}</span>
                       </div>
                       <div className="h-1 bg-slate-50 rounded-full overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${(source.value / stats.views) * 100}%` }} className="h-full bg-accent" />
                       </div>
                    </div>
                 </div>
               )) : <p className="text-xs italic text-slate-300 py-10 text-center">Awaiting global traffic signals...</p>}
            </div>
         </motion.div>

         {/* Device Snapshot */}
         <motion.div variants={item} className="bento-item bg-white p-10 shadow-soft">
            <div className="flex justify-between items-center mb-10">
               <h3 className="italic tracking-tight flex items-center gap-3"><Smartphone size={20} className="text-purple-400" /> Interaction Nodes</h3>
               <span className="text-[10px] font-black bg-purple-50 text-purple-600 px-3 py-1 rounded-full">REALTIME</span>
            </div>
            <div className="grid grid-cols-2 gap-6">
               {(stats?.devices || []).slice(0, 2).map((device, idx) => (
                 <div key={idx} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 group hover:border-purple-200 transition-colors">
                    <p className="text-[9px] font-black uppercase text-slate-400 mb-2 truncate">{device.name || 'Personal Cloud'}</p>
                    <p className="text-3xl font-black tracking-tighter truncate">{device.value}</p>
                 </div>
               ))}
               {(!stats?.devices || stats.devices.length === 0) && (
                 <div className="col-span-2 p-10 text-center text-slate-300 italic text-xs">Waiting for device handshake...</div>
               )}
            </div>
         </motion.div>
      </div>

      {/* Pro Upsell */}
      {user?.plan === 'free' && (
        <motion.div variants={item} className="p-10 bg-slate-950 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-10 border border-white/10 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/20 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-accent/30 transition-colors duration-1000"></div>
          <div className="max-w-xl relative z-10">
            <h3 className="text-white text-3xl mb-4 italic tracking-tight">Upgrade to MiniLink Pro.</h3>
            <p className="text-slate-500 font-bold leading-relaxed">Unlock historical data mapping, custom domain alias, and advanced pixel integrations.</p>
          </div>
          <Button variant="lemon" className="py-5 px-12 text-black text-xl whitespace-nowrap shadow-xl" onClick={() => (window.location.href = '/dashboard/profile')}>
            Claim Elite Node
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
};

const StatCard = ({ label, value, icon, color }) => (
  <motion.div variants={{ hidden: { y: 20, opacity: 0 }, show: { y: 0, opacity: 1 } }} whileHover={{ y: -5, scale: 1.02 }} className={`p-8 rounded-[2.5rem] border border-slate-50 relative overflow-hidden group transition-all duration-500 ${color === 'bg-black' ? 'bg-black text-white' : 'bg-white/80 backdrop-blur-xl shadow-soft'}`}>
    <div className={`absolute -top-10 -right-10 w-32 h-32 blur-[50px] opacity-0 group-hover:opacity-40 transition-opacity duration-1000 ${color === 'bg-black' ? 'bg-accent/40' : 'bg-accent/20'}`}></div>
    <div className="flex justify-between items-start mb-10 relative z-10">
      <div className={`p-4 rounded-2xl shadow-xl ${color === 'bg-black' ? 'bg-white/10' : 'bg-slate-50'}`}>{icon}</div>
      <div className="flex items-center gap-1.5 px-3 py-1 bg-accent/10 rounded-full"><ArrowUpRight size={12} className="text-accent" /><span className="text-[10px] font-black text-accent">+0.0%</span></div>
    </div>
    <div className="relative z-10">
       <p className={`text-[10px] uppercase font-black tracking-[0.2em] mb-2 ${color === 'bg-black' ? 'text-slate-500' : 'text-slate-400'}`}>{label}</p>
       <h3 className={`text-5xl font-black tracking-tighter ${color === 'bg-black' ? 'text-white' : 'text-black'}`}>{value}</h3>
    </div>
  </motion.div>
);

export default Overview;
