import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  BarChart3, 
  TrendingUp, 
  MousePointer2, 
  Eye, 
  Layers,
  Loader2,
  Smartphone,
  Globe,
  Mail,
  Zap,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Analytics = () => {
  const [stats, setStats] = useState(null);
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [sRes, subRes] = await Promise.all([
        axios.get(`${API_URL}/profile/stats`, { withCredentials: true }),
        axios.get(`${API_URL}/subscribers/me`, { withCredentials: true })
      ]);
      setStats(sRes.data);
      setSubscribers(subRes.data);
    } catch (err) {
      console.error('Failed to fetch intelligence data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-32 space-y-4">
      <Loader2 className="animate-spin text-accent" size={48} />
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">Synchronizing Global Insights...</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-24">
      <header className="mb-12">
        <h2 className="text-glow text-5xl mb-4 italic leading-none">Intelligence.</h2>
        <p className="text-xl font-bold text-slate-400">Advanced metadata and audience growth metrics.</p>
      </header>

      {/* V2: Top-Line Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         <SmallStatCard label="Total Reach" value={stats?.views || 0} icon={<Eye size={18} />} />
         <SmallStatCard label="Total Impact" value={stats?.clicks || 0} icon={<MousePointer2 size={18} />} />
         <SmallStatCard label="Subscribers" value={subscribers.length} icon={<Mail size={18} />} />
         <SmallStatCard label="Engagement" value={`${stats?.views > 0 ? ((stats.clicks / stats.views) * 100).toFixed(1) : 0}%`} icon={<TrendingUp size={18} />} />
      </div>

      {/* V2: Advanced Distribution Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         
         {/* Traffic Sources Chart */}
         <div className="bento-item shadow-soft p-10 bg-white">
            <h3 className="text-xl italic mb-10 flex items-center gap-3">
               <Globe size={20} className="text-accent" /> Traffic Origins
            </h3>
            <div className="space-y-6">
               {(stats?.sources || []).map((source, idx) => (
                 <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-xs font-black uppercase tracking-widest">
                       <span className="text-slate-400">{source.name}</span>
                       <span className="text-slate-900">{source.value}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }} 
                         animate={{ width: `${(source.value / stats.views) * 100}%` }} 
                         className="h-full bg-accent rounded-full"
                       />
                    </div>
                 </div>
               ))}
            </div>
         </div>

         {/* Device Matrix */}
         <div className="bento-item shadow-soft p-10 bg-white">
            <h3 className="text-xl italic mb-10 flex items-center gap-3">
               <Smartphone size={20} className="text-accent" /> Device Nodes
            </h3>
            <div className="space-y-6">
               {(stats?.devices || []).map((device, idx) => (
                 <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-xs font-black uppercase tracking-widest">
                       <span className="text-slate-400">{device.name || 'Desktop'}</span>
                       <span className="text-slate-900">{device.value}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden">
                       <motion.div 
                         initial={{ width: 0 }} 
                         animate={{ width: `${(device.value / stats.views) * 100}%` }} 
                         className="h-full bg-slate-950 rounded-full"
                       />
                    </div>
                 </div>
               ))}
            </div>
         </div>

         {/* Subscriber Insight (V2 Lead Gen) */}
         <div className="bento-item shadow-soft p-10 bg-slate-950 text-white border-none relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <h3 className="text-xl italic mb-8 relative z-10">New Leads</h3>
            <div className="space-y-4 relative z-10 max-h-40 overflow-y-auto no-scrollbar">
               {subscribers.length > 0 ? subscribers.slice(0, 5).map((sub, idx) => (
                 <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                    <span className="text-[10px] font-bold text-slate-300 truncate max-w-[120px]">{sub.email}</span>
                    <span className="text-[8px] opacity-30 uppercase font-black tracking-widest">
                       {new Date(sub.createdAt).toLocaleDateString()}
                    </span>
                 </div>
               )) : (
                 <p className="text-slate-600 text-xs py-8 text-center italic">No subscribers yet.</p>
               )}
            </div>
            {subscribers.length > 5 && <p className="mt-4 text-[9px] text-center opacity-30 uppercase font-black tracking-widest">+ {subscribers.length - 5} More</p>}
            <Button variant="lemon" className="w-full mt-8 text-[10px] py-4">Export Matrix CSV</Button>
         </div>
      </div>

      {/* Top Links (Detailed) */}
      <div className="bento-item shadow-soft p-12 bg-white">
         <div className="flex items-center justify-between mb-16">
            <h3 className="text-2xl italic tracking-tight flex items-center gap-4">
               <Layers size={24} className="text-accent" /> Node Performance Matrix
            </h3>
            <Button variant="outline" className="text-[10px] py-3 px-6">View Detailed Log</Button>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-10">
               {stats?.topLinks?.map((link, idx) => (
                 <div key={idx} className="group">
                    <div className="flex justify-between items-end mb-4">
                       <span className="text-lg font-black tracking-tighter group-hover:text-accent transition-colors">{link.title}</span>
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">{link.clicks} Interactions</span>
                    </div>
                    <div className="h-3 w-full bg-slate-50 rounded-full overflow-hidden shadow-inner">
                       <motion.div initial={{ width: 0 }} animate={{ width: `${(link.clicks / (stats.clicks || 1)) * 100}%` }} className="h-full bg-black rounded-full" />
                    </div>
                 </div>
               ))}
            </div>
            
            {/* Visual Heatmap Placeholder Logic */}
            <div className="bg-slate-50 rounded-[3rem] p-10 flex flex-col items-center justify-center border border-slate-100 border-dashed group">
               <Zap size={48} className="text-slate-200 mb-6 group-hover:text-accent transition-colors duration-700" />
               <p className="text-slate-400 font-bold text-center italic">Advanced Heatmap coming <br/> in Neural v3.</p>
            </div>
         </div>
      </div>
    </div>
  );
};

const SmallStatCard = ({ label, value, icon }) => (
  <div className="bg-white p-6 rounded-[2rem] border border-slate-50 shadow-soft flex items-center justify-between group hover:border-accent transition-all duration-500">
     <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-accent/10 transition-colors">
        {icon}
     </div>
     <div className="text-right">
        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-300 mb-0.5">{label}</p>
        <p className="text-2xl font-black tracking-tighter text-slate-900 leading-none">{value}</p>
     </div>
  </div>
);

export default Analytics;
