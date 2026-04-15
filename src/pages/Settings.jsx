import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, 
  Shield, 
  CreditCard, 
  Trash2, 
  ChevronRight, 
  Zap,
  Eye,
  EyeOff,
  Loader2,
  LogOut,
  Globe,
  KeyRound
} from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import Button from '../components/ui/Button';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Settings = () => {
   const { user, logout } = useAuth();
   const [currentPassword, setCurrentPassword] = useState('');
   const [newPassword, setNewPassword] = useState('');
   const [showPasswordForm, setShowPasswordForm] = useState(false);
   const [isSaving, setIsSaving] = useState(false);
   const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

   const handlePasswordChange = async (e) => {
      e.preventDefault();
      setIsSaving(true);
      try {
         await axios.put(`${API_URL}/auth/password`, { currentPassword, newPassword }, { withCredentials: true });
         toast.success('Password updated successfully');
         setShowPasswordForm(false);
         setCurrentPassword('');
         setNewPassword('');
      } catch (err) {
         toast.error(err.response?.data?.message || 'Failed to update password');
      } finally {
         setIsSaving(false);
      }
   };

   const handleDeleteAccount = async () => {
      try {
         await axios.delete(`${API_URL}/auth/account`, { withCredentials: true });
         toast.success('Account deleted');
         logout();
      } catch (err) {
         toast.error('Failed to delete account');
      }
   };

   const container = {
      hidden: { opacity: 0 },
      show: { opacity: 1, transition: { staggerChildren: 0.08 } }
   };
   const item = {
      hidden: { y: 16, opacity: 0 },
      show: { y: 0, opacity: 1 }
   };

   return (
      <motion.div 
         initial="hidden" animate="show" variants={container}
         className="max-w-4xl mx-auto py-4 pb-24"
      >
         <header className="mb-16">
            <h2 className="text-glow text-5xl mb-4 italic leading-none">Settings.</h2>
            <p className="text-xl font-bold text-slate-400">Control your account, billing, and security preferences.</p>
         </header>

         <div className="space-y-10">

            {/* Account Info */}
            <motion.div variants={item} className="bento-item bg-white p-10 shadow-soft">
               <SectionHeader icon={<Globe size={18} />} title="Account Identity" />
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <InfoBlock label="Display Name" value={user?.name || '—'} />
                  <InfoBlock label="Email Address" value={user?.email || '—'} />
               </div>
            </motion.div>

            {/* Notifications */}
            <motion.div variants={item} className="bento-item bg-white p-10 shadow-soft">
               <SectionHeader icon={<Bell size={18} />} title="Notifications" />
               <div className="flex items-center justify-between p-6 bg-slate-50/80 rounded-2xl border border-slate-100">
                  <div>
                     <p className="font-black text-sm tracking-tight">Weekly Performance Reports</p>
                     <p className="text-[11px] text-slate-400 font-bold mt-1">Receive analytics summaries every Monday.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                     <input type="checkbox" defaultChecked className="sr-only peer" />
                     <div className="w-12 h-7 bg-slate-200 peer-checked:bg-accent rounded-full peer-focus:outline-none transition-colors after:content-[''] after:absolute after:top-0.5 after:left-[2px] peer-checked:after:translate-x-5 after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all after:shadow-md"></div>
                  </label>
               </div>
            </motion.div>

            {/* Security */}
            <motion.div variants={item} className="bento-item bg-white p-10 shadow-soft">
               <SectionHeader icon={<KeyRound size={18} />} title="Security" />
               {!showPasswordForm ? (
                  <button 
                     onClick={() => setShowPasswordForm(true)}
                     className="w-full text-left p-6 bg-slate-50/80 rounded-2xl border border-slate-100 hover:border-black/10 transition-all font-black text-sm tracking-tight flex items-center justify-between group"
                  >
                     Change Password
                     <ChevronRight size={16} className="text-slate-300 group-hover:text-black transition-colors" />
                  </button>
               ) : (
                  <motion.form 
                     initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                     onSubmit={handlePasswordChange}
                     className="space-y-6 bg-slate-50/80 p-8 rounded-2xl border border-slate-100"
                  >
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 pl-1">Current Password</label>
                        <input type="password" className="w-full bg-white border border-slate-100 p-4 rounded-xl font-bold focus:border-black outline-none transition-all" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 pl-1">New Password</label>
                        <input type="password" className="w-full bg-white border border-slate-100 p-4 rounded-xl font-bold focus:border-black outline-none transition-all" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required minLength={6} />
                     </div>
                     <div className="flex gap-4">
                        <Button type="submit" variant="primary" className="flex-1 py-4">
                           {isSaving ? <Loader2 className="animate-spin mx-auto" size={18} /> : 'Update Password'}
                        </Button>
                        <Button type="button" variant="outline" onClick={() => setShowPasswordForm(false)} className="py-4 px-8">Cancel</Button>
                     </div>
                  </motion.form>
               )}
            </motion.div>

            {/* Subscription */}
            <motion.div variants={item} className="bg-slate-950 p-10 rounded-[3rem] text-white relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-48 h-48 bg-accent/20 blur-[80px] rounded-full translate-x-1/3 -translate-y-1/3 group-hover:bg-accent/30 transition-colors"></div>
               
               <SectionHeader icon={<CreditCard size={18} className="text-white" />} title="Subscription" dark />
               <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10 mt-4">
                  <div>
                     <p className="text-[10px] text-slate-500 uppercase font-black mb-2 tracking-[0.2em]">Current Tier</p>
                     <h4 className="text-4xl font-black tracking-tighter uppercase italic text-white flex items-center gap-3">
                        {user?.plan === 'pro' ? (
                           <><Zap size={24} className="text-accent" fill="currentColor" /> Neural Pro</>
                        ) : (
                           <>Starter Node</>
                        )}
                     </h4>
                  </div>
                  {user?.plan === 'free' ? (
                     <Button variant="lemon" className="py-5 px-12 text-xl shadow-2xl shadow-yellow-400/20" onClick={() => (window.location.href = '/pricing')}>
                        Upgrade to Elite
                     </Button>
                  ) : (
                     <Button variant="outline" className="py-5 px-10 border-white/20 text-white hover:bg-white/10">
                        Manage Billing
                     </Button>
                  )}
               </div>
            </motion.div>

            {/* Danger Zone */}
            <motion.div variants={item} className="bento-item bg-red-50/50 border-red-100/50 p-10">
               <SectionHeader icon={<Trash2 size={18} className="text-red-400" />} title="Danger Zone" danger />
               {!showDeleteConfirm ? (
                  <div className="flex items-center justify-between p-6 bg-white rounded-2xl border border-red-100">
                     <div>
                        <p className="font-black text-sm text-red-600 tracking-tight">Delete Account</p>
                        <p className="text-[11px] text-red-400 font-bold mt-1">Permanently removes your profile, links, and all data.</p>
                     </div>
                     <button onClick={() => setShowDeleteConfirm(true)} className="text-red-500 font-black text-xs uppercase tracking-widest hover:underline px-4">Delete</button>
                  </div>
               ) : (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 bg-white rounded-2xl border-2 border-red-200 text-center">
                     <p className="font-black text-red-600 mb-6 text-lg">Are you sure? This action is irreversible.</p>
                     <div className="flex gap-4 justify-center">
                        <button onClick={handleDeleteAccount} className="bg-red-500 text-white font-black px-10 py-4 rounded-2xl hover:bg-red-600 transition-colors text-sm uppercase tracking-widest">Confirm Delete</button>
                        <button onClick={() => setShowDeleteConfirm(false)} className="bg-slate-100 text-slate-600 font-black px-10 py-4 rounded-2xl hover:bg-slate-200 transition-colors text-sm uppercase tracking-widest">Cancel</button>
                     </div>
                  </motion.div>
               )}
            </motion.div>

            {/* Logout */}
            <motion.div variants={item}>
               <button onClick={logout} className="w-full p-6 rounded-[2.5rem] bg-white border border-slate-50 shadow-soft font-black text-slate-400 hover:text-black hover:border-black/10 transition-all flex items-center justify-center gap-3 group">
                  <LogOut size={18} className="group-hover:text-red-500 transition-colors" /> Sign Out
               </button>
            </motion.div>

         </div>
      </motion.div>
   );
};

const SectionHeader = ({ icon, title, dark, danger }) => (
   <div className={`flex items-center gap-3 mb-8 text-[10px] font-black uppercase tracking-[0.2em] ${danger ? 'text-red-400' : dark ? 'text-slate-500' : 'text-slate-300'}`}>
      {icon} {title}
   </div>
);

const InfoBlock = ({ label, value }) => (
   <div className="p-6 bg-slate-50/80 rounded-2xl border border-slate-100">
      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-300 mb-1">{label}</p>
      <p className="font-black text-lg tracking-tight truncate">{value}</p>
   </div>
);

export default Settings;
