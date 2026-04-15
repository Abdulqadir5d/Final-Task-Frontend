import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 pointer-events-none">
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 20 }}
        className={`
          pointer-events-auto flex items-center justify-between px-6 py-2.5 rounded-full border transition-all duration-500 max-w-7xl w-full
          ${isScrolled 
            ? 'glass shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)]' 
            : 'bg-white/40 border-transparent'}
        `}
      >
        <Link to="/" className="flex items-center gap-3 group">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-10 h-10 bg-black rounded-xl flex items-center justify-center shadow-xl group-hover:shadow-accent/40"
          >
            <span className="text-white font-black text-2xl tracking-tighter">M</span>
          </motion.div>
          <span className="text-2xl font-black tracking-tighter text-black hidden sm:block">
            MiniLink.bio
          </span>
        </Link>

        {/* Center Nav */}
        <div className="hidden md:flex items-center gap-1.5">
          <NavLink to="/templates">Templates</NavLink>
          <NavLink to="/showcase">Showcase</NavLink>
          <NavLink to="/pricing" highlight>Pricing</NavLink>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3">
            {user ? (
              <Button variant="primary" onClick={() => (window.location.href = '/dashboard')} className="p-3 px-6 h-11">
                Dashboard <ArrowRight size={16} />
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="font-bold text-sm px-4 py-2 text-slate-500 hover:text-black transition-colors uppercase tracking-widest">
                  Login
                </Link>
                <Button variant="primary" className="p-3 px-6 h-11" onClick={() => (window.location.href = '/register')}>
                  Join Free
                </Button>
              </div>
            )}
          </div>
          
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-3 bg-black/5 rounded-full text-black"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-40 lg:hidden pointer-events-auto"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu Content */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-80 bg-white z-50 flex flex-col p-10 lg:hidden shadow-2xl pointer-events-auto"
          >
            <div className="flex items-center justify-between mb-12">
               <div className="flex items-center gap-2 text-xl font-black">
                  <div className="w-8 h-8 bg-black rounded flex items-center justify-center text-white">M</div>
                  MiniLink
               </div>
               <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-slate-50 rounded-xl">
                  <X size={24} />
               </button>
            </div>
            <div className="flex flex-col gap-6 text-slate-400 font-bold text-2xl">
              <Link to="/templates" className="hover:text-black hover:translate-x-1 transition-all">Templates</Link>
              <Link to="/showcase" className="hover:text-black hover:translate-x-1 transition-all">Showcase</Link>
              <Link to="/pricing" className="hover:text-black hover:translate-x-1 transition-all flex items-center gap-2">
                 Pricing <Sparkles size={18} className="text-accent" />
              </Link>
              <hr className="border-slate-100 my-4" />
              {user ? (
                <Button variant="primary" className="py-5" onClick={() => (window.location.href = '/dashboard')}>Dashboard</Button>
              ) : (
                <>
                  <Link to="/login" className="text-black">Log In</Link>
                  <Button variant="primary" className="py-5" onClick={() => (window.location.href = '/register')}>Join for Free</Button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const NavLink = ({ to, children, highlight }) => (
  <Link 
    to={to} 
    className={`
      font-black transition-all px-5 py-2.5 rounded-full text-xs uppercase tracking-widest flex items-center gap-2
      ${highlight ? 'text-accent hover:bg-black/5' : 'text-slate-400 hover:text-black hover:bg-slate-100'}
    `}
  >
    {children}
    {highlight && <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse shadow-[0_0_8px_#ffea00]" />}
  </Link>
);

export default Navbar;
