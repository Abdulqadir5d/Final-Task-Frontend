import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart3, 
  Link2, 
  User as UserIcon, 
  Settings, 
  LogOut, 
  LayoutDashboard,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Sparkles,
  Search,
  Zap
} from 'lucide-react';
import { toast } from 'react-toastify';
import Button from '../ui/Button';

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
    toast.info('Signed out successfully');
  };

  return (
    <div className="flex min-h-screen bg-surface text-[#1a1a1a] font-sans selection:bg-accent selection:text-black overflow-hidden relative">
      {/* Background Orbs for SaaS feeling */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-[10%] left-[-5%] w-[40%] h-[40%] bg-accent/10 blur-[130px] rounded-full"></div>
          <div className="absolute bottom-[0%] right-[-5%] w-[40%] h-[40%] bg-purple-100/50 blur-[130px] rounded-full"></div>
      </div>

      {/* Sidebar - World Class SaaS Navigation */}
      <aside className="w-80 glass border-r-0 hidden lg:flex flex-col h-screen fixed top-0 left-0 z-50 rounded-r-[3rem] shadow-[0_0_100px_rgba(0,0,0,0.03)] m-4 ml-0 h-[calc(100vh-2rem)] my-4">
        <div className="p-10 pb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div 
              whileHover={{ rotate: 5, scale: 1.1 }}
              className="w-10 h-10 bg-black rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl"
            >M</motion.div>
            <h2 className="text-2xl font-black tracking-tighter">MiniLink</h2>
          </div>
        </div>

        {/* Global Search Tool - Premium Touch */}
        <div className="px-6 mb-8">
           <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-black transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="w-full bg-slate-50 border border-slate-100 p-3.5 pl-11 rounded-2xl text-[13px] font-black focus:bg-white focus:border-black/10 outline-none transition-all"
              />
           </div>
        </div>

        <nav className="flex-1 px-6 space-y-1.5 overflow-y-auto custom-scrollbar">
          <p className="text-[10px] text-slate-300 font-black uppercase tracking-[0.2em] mb-4 pl-4">Main Experience</p>
          <NavItem to="/dashboard" icon={<LayoutDashboard size={20} />} label="Overview" end />
          <NavItem to="/dashboard/links" icon={<Link2 size={20} />} label="Manage Links" />
          <NavItem to="/dashboard/profile" icon={<UserIcon size={20} />} label="Appearance" />
          
          <p className="text-[10px] text-slate-300 font-black uppercase tracking-[0.2em] mb-4 mt-10 pl-4">Intelli Center</p>
          <NavItem to="/dashboard/analytics" icon={<BarChart3 size={20} />} label="Deep Metrics" pro />
          <NavItem to="/dashboard/settings" icon={<Settings size={20} />} label="Preferences" />
        </nav>

        <div className="p-6">
          <div className="p-6 bg-slate-950 rounded-[2.5rem] mb-6 relative overflow-hidden group border border-white/10 shadow-2xl">
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/20 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1 relative z-10">Active Cluster</p>
            <div className="flex items-center justify-between relative z-10">
               <p className="font-black text-xl text-white italic tracking-tight">{user?.plan}</p>
               {user?.plan === 'free' && (
                 <motion.button 
                   whileHover={{ scale: 1.05 }}
                   className="text-[9px] bg-accent text-black px-4 py-2 rounded-xl font-black uppercase tracking-widest shadow-xl"
                 >UPGRADE</motion.button>
               )}
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-4 w-full p-5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-[1.5rem] transition-all font-black text-xs uppercase tracking-widest"
          >
            <LogOut size={18} />
            Detach Session
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-[21rem] flex flex-col h-screen overflow-hidden overflow-y-auto relative no-scrollbar">
        {/* Professional Top Header */}
        <header className="flex items-center justify-between px-8 py-6 bg-white/40 backdrop-blur-md sticky top-0 z-40 border-b border-slate-50">
           <div className="flex items-center gap-4 lg:hidden">
              <button onClick={() => setIsMobileMenuOpen(true)} className="p-4 bg-black text-white rounded-2xl shadow-xl">
                 <Menu size={20} />
              </button>
           </div>
           
           <div className="hidden lg:block">
              <h2 className="text-xl font-black tracking-tight flex items-center gap-3">
                 <span className="text-slate-300">Terminal</span> 
                 <ChevronRight size={16} className="text-slate-200" />
                 <span className="uppercase tracking-widest text-xs font-black text-accent bg-black px-3 py-1 rounded-lg">
                    {location.pathname.split('/').pop() || 'Overview'}
                 </span>
              </h2>
           </div>

           <div className="flex items-center gap-6">
             {user?.username && (
               <a 
                 href={`/u/${user.username}`} 
                 target="_blank" 
                 className="hidden md:flex items-center gap-3 text-slate-500 font-black text-xs uppercase tracking-[0.2em] hover:text-black transition-all bg-white px-5 py-3 rounded-2xl border border-slate-100 shadow-sm"
               >
                 Live Preview <ExternalLink size={14} />
               </a>
             )}
             <div className="flex items-center gap-5 pl-8 border-l border-slate-100">
                <div className="text-right hidden md:block">
                   <p className="text-sm font-black text-black leading-none">{user?.name}</p>
                   <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1.5 flex items-center justify-end gap-1.5">
                      {user?.plan === 'pro' && <Zap size={10} className="text-accent" fill="currentColor"/>} {user?.plan} Node
                   </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-accent to-yellow-600 p-0.5 shadow-xl transition-transform hover:scale-105 group cursor-pointer">
                   <div className="w-full h-full bg-white rounded-[0.7rem] flex items-center justify-center font-black text-black text-lg">
                      {user?.name?.charAt(0) || 'U'}
                   </div>
                </div>
             </div>
           </div>
        </header>

        {/* Unified Content Page */}
        <div className="p-6 md:p-12 max-w-7xl mx-auto w-full">
           {children}
        </div>
      </main>

      {/* Mobile Side Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-md z-[60] lg:hidden"
            />
            <motion.aside 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-80 bg-white z-[70] flex flex-col lg:hidden shadow-3xl p-10"
            >
              <div className="flex items-center justify-between mb-16">
                 <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-black rounded flex items-center justify-center text-white">M</div>
                    <span className="text-2xl font-black italic">MiniLink</span>
                 </div>
                 <button onClick={() => setIsMobileMenuOpen(false)} className="p-3 bg-slate-50 rounded-2xl">
                    <X size={24} />
                 </button>
              </div>
              <nav className="space-y-4">
                <NavItem to="/dashboard" icon={<LayoutDashboard size={20} />} label="Overview" end onClick={() => setIsMobileMenuOpen(false)} />
                <NavItem to="/dashboard/links" icon={<Link2 size={20} />} label="My Links" onClick={() => setIsMobileMenuOpen(false)} />
                <NavItem to="/dashboard/profile" icon={<UserIcon size={20} />} label="Appearance" onClick={() => setIsMobileMenuOpen(false)} />
                <NavItem to="/dashboard/analytics" icon={<BarChart3 size={20} />} label="Analytics" pro onClick={() => setIsMobileMenuOpen(false)} />
                <NavItem to="/dashboard/settings" icon={<Settings size={20} />} label="Settings" onClick={() => setIsMobileMenuOpen(false)} />
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const NavItem = ({ to, icon, label, pro, end, onClick }) => (
  <NavLink 
    to={to} 
    end={end}
    onClick={onClick}
    className={({ isActive }) => `
      flex items-center justify-between p-4 px-6 rounded-[1.5rem] transition-all font-black text-[13px] uppercase tracking-widest group
      ${isActive 
        ? 'bg-black text-white shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] translate-x-1' 
        : 'text-slate-400 hover:text-black hover:bg-white/50'}
    `}
  >
    {({ isActive }) => (
      <>
        <div className="flex items-center gap-4">
          <div className={`transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-accent' : ''}`}>
            {icon}
          </div>
          <span>{label}</span>
        </div>
        {pro && (
          <span className="text-[8px] bg-accent text-black py-0.5 px-2.5 rounded-lg font-black uppercase tracking-widest">
            PRO
          </span>
        )}
      </>
    )}
  </NavLink>
);


export default DashboardLayout;
