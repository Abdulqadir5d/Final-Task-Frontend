import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  User, 
  Loader2, 
  Save, 
  ShieldCheck, 
  Palette,
  Link2,
  Sparkles,
  Eye
} from 'lucide-react';
import { FaInstagram, FaTwitter, FaLinkedin, FaGithub, FaYoutube } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const ProfileEdit = () => {
  const [profile, setProfile] = useState({
    username: '',
    fullName: '',
    bio: '',
    profileImage: '',
    theme: 'lemon',
    socials: { instagram: '', twitter: '', linkedin: '', github: '', youtube: '' }
  });
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [upgrading, setUpgrading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`${API_URL}/profile/me`, { withCredentials: true });
      if (res.data) setProfile(res.data);
    } catch (err) {
      console.error('New account: no profile found yet');
    } finally {
      setLoading(false);
    }
  };

  const handleUpgrade = async () => {
    setUpgrading(true);
    try {
      const res = await axios.post(`${API_URL}/billing/create-checkout`, {}, { withCredentials: true });
      window.location.href = res.data.url;
    } catch (err) {
      toast.error('Failed to initiate checkout');
    } finally {
      setUpgrading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await axios.post(`${API_URL}/profile`, profile, { withCredentials: true });
      setProfile(res.data);
      toast.success('Identity synchronized successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Sync failed');
    } finally {
      setIsSaving(false);
    }
  };

  const themes = [
    { id: 'lemon', name: 'Lemon Elite', color: 'bg-accent', pro: false },
    { id: 'dark', name: 'Midnight', color: 'bg-slate-950', pro: false },
    { id: 'light', name: 'Standard', color: 'bg-white border border-slate-200', pro: false },
    { id: 'glass', name: 'Frosted', color: 'bg-gradient-to-br from-purple-100 to-blue-100', pro: true },
  ];

  if (loading) return (
    <div className="flex flex-col items-center justify-center p-32 space-y-4">
      <Loader2 className="animate-spin text-accent" size={48} />
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">Loading Identity Matrix...</p>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto py-4 pb-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-10">
        <div>
          <h2 className="text-glow text-5xl mb-4 italic leading-none">Appearance.</h2>
          <p className="text-xl font-bold text-slate-400">Customize how the world sees your identity.</p>
        </div>
        {profile.username && (
          <a href={`/u/${profile.username}`} target="_blank" rel="noreferrer">
            <Button variant="outline" className="py-4 px-8 text-sm flex items-center gap-2">
              <Eye size={16} /> Preview Live Page
            </Button>
          </a>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-10">
        {/* Profile Information */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bento-item bg-white p-10 shadow-soft"
        >
          <SectionHeader icon={<User size={18} />} title="Profile Information" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] pl-2">Profile URL</label>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 font-bold text-sm">minilink.bio/u/</span>
                <input
                  type="text"
                  className="w-full bg-white border border-slate-100 p-5 pl-[120px] rounded-2xl font-bold focus:border-black outline-none transition-all shadow-inner"
                  value={profile.username}
                  onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] pl-2">Display Name</label>
              <input
                type="text"
                className="w-full bg-white border border-slate-100 p-5 rounded-2xl font-bold focus:border-black outline-none transition-all shadow-inner"
                value={profile.fullName}
                placeholder="Commander Name"
                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <label className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] pl-2">Bio Description</label>
            <textarea
              className="w-full bg-white border border-slate-100 p-5 rounded-2xl font-bold focus:border-black outline-none transition-all shadow-inner min-h-[120px] resize-none"
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              placeholder="Tell the world about yourself..."
            />
          </div>

          <div className="mt-8 space-y-3">
            <label className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] pl-2">Profile Image URL</label>
            <input
              type="url"
              className="w-full bg-white border border-slate-100 p-5 rounded-2xl font-bold focus:border-black outline-none transition-all shadow-inner"
              value={profile.profileImage}
              onChange={(e) => setProfile({ ...profile, profileImage: e.target.value })}
              placeholder="https://..."
            />
          </div>
        </motion.div>

        {/* Social Connections */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bento-item bg-white p-10 shadow-soft"
        >
          <SectionHeader icon={<Link2 size={18} />} title="Social Connections" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SocialInput icon={<FaInstagram size={20} />} label="Instagram" placeholder="@username" value={profile.socials?.instagram || ''} onChange={(val) => setProfile({ ...profile, socials: { ...profile.socials, instagram: val } })} />
            <SocialInput icon={<FaTwitter size={20} />} label="Twitter / X" placeholder="@username" value={profile.socials?.twitter || ''} onChange={(val) => setProfile({ ...profile, socials: { ...profile.socials, twitter: val } })} />
            <SocialInput icon={<FaYoutube size={20} />} label="YouTube" placeholder="channel-url" value={profile.socials?.youtube || ''} onChange={(val) => setProfile({ ...profile, socials: { ...profile.socials, youtube: val } })} />
            <SocialInput icon={<FaGithub size={20} />} label="GitHub" placeholder="username" value={profile.socials?.github || ''} onChange={(val) => setProfile({ ...profile, socials: { ...profile.socials, github: val } })} />
          </div>
        </motion.div>

        {/* Theme Selection */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bento-item bg-white p-10 shadow-soft"
        >
          <div className="flex items-center justify-between mb-8">
            <SectionHeader icon={<Palette size={18} />} title="Design Theme" />
            {user?.plan === 'free' && (
              <button type="button" onClick={handleUpgrade} className="text-[10px] font-black uppercase tracking-widest text-accent hover:underline flex items-center gap-2">
                <Sparkles size={12} /> Unlock Pro Themes
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {themes.map((t) => {
              const locked = t.pro && user?.plan === 'free';
              return (
                <label key={t.id} className={`
                  relative p-8 rounded-[2rem] border-2 transition-all cursor-pointer text-center capitalize font-black flex flex-col items-center justify-center gap-4 group
                  ${profile.theme === t.id ? 'border-black shadow-xl scale-[1.02]' : 'border-slate-50 bg-slate-50/50 hover:border-slate-200'}
                  ${locked ? 'opacity-30 cursor-not-allowed grayscale' : ''}
                `}>
                  <input type="radio" name="theme" className="sr-only" checked={profile.theme === t.id} disabled={locked} onChange={() => setProfile({ ...profile, theme: t.id })} />
                  {locked ? (
                    <ShieldCheck size={24} className="text-slate-300" />
                  ) : (
                    <div className={`w-10 h-10 rounded-2xl shadow-lg ${t.color}`}></div>
                  )}
                  <span className="text-xs tracking-tight">{t.name}</span>
                </label>
              );
            })}
          </div>
        </motion.div>

        {/* Save Action */}
        <div className="flex justify-end pt-4">
          <Button type="submit" variant="lemon" className="px-16 py-6 text-xl shadow-2xl" disabled={isSaving}>
            {isSaving ? <Loader2 className="animate-spin" size={20} /> : <><Save size={20} /> Synchronize Identity</>}
          </Button>
        </div>
      </form>
    </div>
  );
};

const SectionHeader = ({ icon, title }) => (
  <div className="flex items-center gap-3 mb-8 text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">
    {icon} {title}
  </div>
);

const SocialInput = ({ icon, label, placeholder, value, onChange }) => (
  <div className="space-y-3">
    <label className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] pl-2">{label}</label>
    <div className="relative">
      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300">{icon}</div>
      <input
        type="text"
        className="w-full bg-white border border-slate-100 p-5 pl-14 rounded-2xl font-bold focus:border-black outline-none transition-all shadow-inner"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  </div>
);

export default ProfileEdit;
