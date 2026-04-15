import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  Loader2, 
  Share2, 
  AlertCircle, 
  Sparkles, 
  ExternalLink,
  Mail,
  Play,
  Music
} from 'lucide-react';
import { 
  FaInstagram, 
  FaTwitter, 
  FaLinkedin, 
  FaGithub, 
  FaYoutube 
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const socialIcons = {
  instagram: FaInstagram,
  twitter: FaTwitter,
  linkedin: FaLinkedin,
  github: FaGithub,
  youtube: FaYoutube
};

const PublicProfile = () => {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const pRes = await axios.get(`${API_URL}/profile/${username}`);
        setProfile(pRes.data);
        const lRes = await axios.get(`${API_URL}/links/${pRes.data._id}`);
        setLinks(lRes.data);
      } catch (err) {
        setError('Profile not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [username]);

  const handleLinkClick = async (linkId, url) => {
    try {
      await axios.patch(`${API_URL}/links/${linkId}/click`);
    } catch (err) {
      console.error('Click tracking failed');
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setIsSubscribing(true);
    try {
      await axios.post(`${API_URL}/subscribers/${profile._id}`, { email });
      toast.success('Successfully added to the matrix.');
      setEmail('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Subscription failed');
    } finally {
      setIsSubscribing(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <Loader2 className="animate-spin text-accent" size={48} />
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-surface">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-16 rounded-[4rem] shadow-2xl max-w-lg border border-slate-100">
        <AlertCircle size={64} className="text-red-500 mx-auto mb-8" />
        <h1 className="text-4xl font-black mb-4 tracking-tighter">Node Not Found.</h1>
        <p className="text-slate-400 font-bold mb-10 text-lg">The profile you are looking for has been detached from the MiniLink cluster.</p>
        <Link to="/" className="btn-saas btn-saas-lemon inline-flex">Return to Base</Link>
      </motion.div>
    </div>
  );

  // V2: Rich Content Detectors
  const getEmbedType = (url) => {
    if (url.includes('youtube.com/watch') || url.includes('youtu.be')) return 'youtube';
    if (url.includes('spotify.com/track') || url.includes('spotify.com/playlist')) return 'spotify';
    return null;
  };

  const getEmbedUrl = (url, type) => {
    if (type === 'youtube') {
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
      const match = url.match(regExp);
      return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
    }
    if (type === 'spotify') {
      return url.replace('spotify.com/', 'spotify.com/embed/');
    }
    return null;
  };

  const theme = {
    bg: profile.theme === 'lemon' ? 'bg-surface mesh-lemon' : profile.theme === 'dark' ? 'bg-slate-950 mesh-dark' : 'bg-surface mesh-light',
    text: profile.theme === 'dark' ? 'text-white' : 'text-black',
    card: profile.theme === 'lemon' 
      ? 'bg-white border-2 border-slate-100 hover:border-accent hover:shadow-[0_20px_40px_-10px_rgba(255,234,0,0.3)] shadow-soft' 
      : profile.theme === 'dark' 
      ? 'bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 shadow-2xl' 
      : 'bg-white border border-slate-50 shadow-soft hover:shadow-xl'
  };

  return (
    <div className={`min-h-screen ${theme.bg} ${theme.text} transition-all duration-1000 font-sans selection:bg-accent selection:text-black`}>
       <style>{`.mesh-lemon { background-image: radial-gradient(at 0% 0%, hsla(58,100%,94%,1) 0, transparent 50%), radial-gradient(at 100% 100%, hsla(58,100%,98%,1) 0, transparent 50%); } .mesh-dark { background-image: radial-gradient(at 0% 0%, hsla(242,20%,15%,1) 0, transparent 50%), radial-gradient(at 100% 100%, hsla(242,10%,10%,1) 0, transparent 50%); } .mesh-light { background-image: radial-gradient(at 0% 0%, hsla(242,100%,98%,1) 0, transparent 50%), radial-gradient(at 100% 100%, hsla(58,100%,99%,1) 0, transparent 50%); }`}</style>

      <div className="max-w-xl mx-auto px-6 py-24 flex flex-col items-center">
        {/* Header Block */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center text-center w-full mb-16">
          <div className="relative mb-8 group">
            <div className={`w-36 h-36 rounded-[3rem] overflow-hidden border-8 ${profile.theme === 'lemon' ? 'border-accent shadow-2xl' : 'border-white/20'}`}>
              <img src={profile.profileImage || `https://ui-avatars.com/api/?name=${profile.fullName || profile.username}`} className="w-full h-full object-cover rounded-[2.5rem]" alt="" />
            </div>
            {profile.user?.plan === 'pro' && (
               <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-accent text-black rounded-2xl flex items-center justify-center border-4 border-white shadow-xl">
                 <Sparkles size={16} fill="currentColor" />
               </div>
            )}
          </div>
          <h1 className="text-4xl font-black mb-2 tracking-tighter">{profile.fullName || `@${profile.username}`}</h1>
          <p className="text-lg font-bold opacity-50 max-w-sm leading-relaxed mb-10">{profile.bio}</p>

          <div className="flex justify-center gap-4">
             {profile.socials && Object.entries(profile.socials).map(([platform, handle]) => {
                const Icon = socialIcons[platform];
                if (!handle || !Icon) return null;
                return (
                  <a key={platform} href={handle.startsWith('http') ? handle : `https://${platform}.com/${handle}`} target="_blank" className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center transition-all hover:bg-white hover:text-black shadow-xl">
                    <Icon size={20} />
                  </a>
                )
             })}
          </div>
        </motion.div>

        {/* V2: Links + Embeds Node Matrix */}
        <div className="w-full space-y-6 mb-20">
          {links.map((link, idx) => {
            const embedType = getEmbedType(link.url);
            const embedUrl = getEmbedUrl(link.url, embedType);

            return (
              <motion.div key={link._id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + idx * 0.1 }}>
                {embedType && embedUrl ? (
                  <div className={`w-full rounded-[2.5rem] overflow-hidden shadow-2xl mb-4 border border-white/10 ${profile.theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
                     <div className="p-6 flex items-center justify-between border-b border-white/5 bg-slate-50/5">
                        <div className="flex items-center gap-3">
                           {embedType === 'youtube' ? <Play size={18} className="text-red-500" /> : <Music size={18} className="text-green-500" />}
                           <span className="text-xs font-black uppercase tracking-widest opacity-40">{link.title}</span>
                        </div>
                        <ExternalLink size={14} className="opacity-20 cursor-pointer" onClick={() => handleLinkClick(link._id, link.url)} />
                     </div>
                     <iframe src={embedUrl} className="w-full aspect-video border-none" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
                  </div>
                ) : (
                  <button onClick={() => handleLinkClick(link._id, link.url)} className={`w-full p-6 rounded-[2.5rem] font-black text-xl transition-all duration-500 flex items-center justify-center relative overflow-hidden group ${theme.card}`}>
                    {link.title}
                    <div className="absolute right-8 opacity-0 group-hover:opacity-40 transition-opacity"><ExternalLink size={18} /></div>
                  </button>
                )}
              </motion.div>
            )
          })}
        </div>

        {/* V2: Newsletter Lead Gen Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className={`w-full p-10 rounded-[3rem] text-center border overflow-hidden relative group ${profile.theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-50 text-black shadow-soft'}`}>
           <div className={`absolute top-0 right-0 w-32 h-32 blur-[80px] rounded-full transition-colors ${profile.theme === 'lemon' ? 'bg-accent/20' : 'bg-accent/10'}`}></div>
           
           <Mail className="mx-auto mb-6 text-accent" size={32} />
           <h3 className="text-2xl font-black italic mb-2 tracking-tight">Stay in the matrix.</h3>
           <p className="font-bold opacity-40 mb-8 max-w-xs mx-auto text-sm">Join the inner circle and never miss a node update.</p>
           
           <form onSubmit={handleSubscribe} className="flex flex-col gap-3 relative z-10">
              <input 
                type="email" 
                placeholder="commander@yourdomain.com" 
                className={`w-full p-4 rounded-2xl font-bold border outline-none transition-all ${profile.theme === 'dark' ? 'bg-black/40 border-white/10 focus:border-accent text-white' : 'bg-slate-50 border-slate-50 focus:border-black text-black'}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button disabled={isSubscribing} className={`py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2 ${profile.theme === 'lemon' ? 'bg-black text-white hover:bg-slate-800 shadow-xl' : 'bg-accent text-black hover:shadow-yellow-400/20 shadow-xl'}`}>
                {isSubscribing ? <Loader2 className="animate-spin" size={16} /> : 'Sync Email'}
              </button>
           </form>
        </motion.div>

        {/* Branding Footer */}
        {profile?.user?.plan !== 'pro' && (
          <motion.footer initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} className="mt-20 text-[10px] font-black uppercase tracking-[0.4em] text-center">
             <a href="/" target="_blank" className="hover:opacity-100 transition-opacity">Powered by MiniLink.bio</a>
          </motion.footer>
        )}
      </div>
    </div>
  );
};

export default PublicProfile;
