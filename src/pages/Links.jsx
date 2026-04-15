import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Plus, 
  Trash2, 
  ExternalLink, 
  GripVertical, 
  Loader2, 
  Link2, 
  Eye, 
  Zap,
  MousePointer2
} from 'lucide-react';
import { motion, Reorder, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Links = () => {
  const { user } = useAuth();
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newLink, setNewLink] = useState({ title: '', url: '' });
  const [isAdding, setIsAdding] = useState(false);

  const isLimitReached = user?.plan === 'free' && links.length >= 5;

  useEffect(() => {
    fetchLinks();
  }, []);

  const fetchLinks = async () => {
    try {
      const res = await axios.get(`${API_URL}/links/me`, { withCredentials: true });
      setLinks(res.data);
    } catch (err) {
      toast.error('Failed to fetch link matrix');
    } finally {
      setLoading(false);
    }
  };

  const handleAddLink = async (e) => {
    e.preventDefault();
    if (isLimitReached) {
      toast.error('Free Tier Limit Reached. Upgrade for unlimited links!');
      return;
    }
    setIsAdding(true);
    try {
      const res = await axios.post(`${API_URL}/links`, newLink, { withCredentials: true });
      setLinks([res.data, ...links]);
      setNewLink({ title: '', url: '' });
      setIsAdding(false);
      toast.success('Node synchronized successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add link');
    } finally {
      setIsAdding(false);
    }
  };

  const handleToggle = async (id) => {
    try {
      const res = await axios.patch(`${API_URL}/links/${id}/toggle`, {}, { withCredentials: true });
      setLinks(links.map(l => l._id === id ? res.data : l));
    } catch (err) {
      toast.error('Toggle operation failed');
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/links/${id}`, { withCredentials: true });
      setLinks(links.filter(l => l._id !== id));
      toast.info('Node detached');
    } catch (err) {
      toast.error('Deletion failed');
    }
  };

  const handleReorder = async (newOrder) => {
    setLinks(newOrder);
    try {
      const reorderPayload = newOrder.map((l, idx) => ({ _id: l._id, order: idx }));
      await axios.post(`${API_URL}/links/reorder`, { links: reorderPayload }, { withCredentials: true });
    } catch (err) {
      toast.error('Reordering sync failed');
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-32 space-y-4">
      <Loader2 className="animate-spin text-accent" size={48} />
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">Scanning Identity Matrix...</p>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto py-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-10">
        <div>
          <h2 className="text-glow text-5xl mb-4 italic leading-none">Link Management.</h2>
          <p className="text-xl font-bold text-slate-400">Configure your active nodes and engagement targets.</p>
        </div>
        <Button
          variant={isAdding ? 'outline' : 'lemon'}
          onClick={() => setIsAdding(!isAdding)}
          className="py-5 px-10 text-lg shadow-2xl"
        >
          {isAdding ? <Plus className="rotate-45" size={20} /> : <Plus size={20} />}
          {isAdding ? 'Close Terminal' : 'Add New Node'}
        </Button>
      </div>

      {/* Dynamic Form Overlay */}
      <AnimatePresence>
        {isAdding && (
          <motion.form
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onSubmit={handleAddLink}
            className="bg-white/60 backdrop-blur-2xl p-10 rounded-[3rem] border border-slate-100 shadow-soft mb-16 space-y-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 blur-3xl rounded-full"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <div className="space-y-3">
                <label className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2rem] pl-2">Node Label</label>
                <input
                  type="text"
                  placeholder="e.g. Portfolio"
                  className="w-full bg-white border border-slate-100 p-5 rounded-2xl font-bold focus:border-black outline-none transition-all shadow-inner"
                  value={newLink.title}
                  onChange={(e) => setNewLink({ ...newLink, title: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2rem] pl-2">Target URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  className="w-full bg-white border border-slate-100 p-5 rounded-2xl font-bold focus:border-black outline-none transition-all shadow-inner"
                  value={newLink.url}
                  onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                  required
                />
              </div>
            </div>
            
            <Button type="submit" variant="primary" className="w-full py-6 text-xl">
              {isAdding && newLink.title ? <Loader2 className="animate-spin mx-auto" /> : 'Synchronize Node'}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Plan Limit Callout */}
      {isLimitReached && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-950 p-8 rounded-[2.5rem] mb-12 flex items-center justify-between border border-white/10 shadow-2xl group"
        >
          <div className="flex items-center gap-6">
             <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-accent">
                <Zap size={24} fill="currentColor" />
             </div>
             <div>
                <p className="font-black text-white italic tracking-tight">Capacity Reached.</p>
                <p className="text-slate-400 text-sm font-bold">You've filled all 5 free node slots. Upgrade for infinity.</p>
             </div>
          </div>
          <Button variant="lemon" className="py-3 px-6 text-xs" onClick={() => (window.location.href = '/dashboard/profile')}>
             UPGRADE NOW
          </Button>
        </motion.div>
      )}

      {/* Interactive Node Matrix */}
      <div className="space-y-5">
        {links.length === 0 ? (
          <div className="text-center py-32 bento-item border-dashed bg-white/40">
            <Link2 className="mx-auto text-slate-100 mb-8" size={80} />
            <p className="text-2xl font-black text-slate-300 italic tracking-tighter">Identity Matrix Empty.</p>
          </div>
        ) : (
          <Reorder.Group axis="y" values={links} onReorder={handleReorder} className="space-y-5">
            {links.map((link) => (
              <Reorder.Item
                key={link._id}
                value={link}
                className={`
                  bg-white/80 backdrop-blur-xl p-8 rounded-[2.8rem] border border-slate-50 shadow-soft flex items-center gap-8 group hover:border-black/5 transition-all cursor-move
                  ${!link.isActive && 'opacity-40 grayscale blur-[1px]'}
                `}
              >
                <div className="text-slate-200 group-hover:text-black transition-all">
                  <GripVertical size={24} />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-black text-2xl mb-1 tracking-tighter group-hover:text-accent transition-colors">{link.title}</h3>
                  <div className="flex items-center gap-2 text-slate-400 font-bold overflow-hidden">
                     <ExternalLink size={12} className="shrink-0" />
                     <p className="text-xs truncate">{link.url}</p>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-6">
                    <div className="flex items-center gap-2 bg-slate-50 px-4 py-1.5 rounded-full border border-slate-100">
                       <MousePointer2 size={12} className="text-slate-400" />
                       <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{link.clicks || 0} Engagement</span>
                    </div>
                    {link.isActive ? (
                      <span className="text-[9px] bg-accent/20 text-accent-dark px-3 py-1.5 rounded-full font-black uppercase tracking-widest">Active</span>
                    ) : (
                      <span className="text-[9px] bg-slate-100 text-slate-400 px-3 py-1.5 rounded-full font-black uppercase tracking-widest">Dormant</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleToggle(link._id)}
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${link.isActive ? 'bg-black text-white shadow-xl' : 'bg-slate-50 text-slate-300'}`}
                  >
                    <Eye size={20} />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.1, backgroundColor: '#ef4444', color: '#fff' }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleDelete(link._id)}
                    className="w-14 h-14 bg-red-50 text-red-400 rounded-2xl flex items-center justify-center transition-all"
                  >
                    <Trash2 size={20} />
                  </motion.button>
                </div>
              </Reorder.Item>
            ))}
          </Reorder.Group>
        )}
      </div>
    </div>
  );
};

export default Links;
