import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Mail, Lock, User as UserIcon, Loader2, ArrowRight } from 'lucide-react';
import { toast } from 'react-toastify';

const AuthPage = ({ mode }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (mode === 'register') {
        await register(name, email, password);
        toast.success('Account created! Welcome.');
      } else {
        await login(email, password);
        toast.success('Welcome back!');
      }
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Authentication failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfdfe] flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Decorative Lemon Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white w-full max-w-xl p-10 md:p-16 rounded-[4rem] shadow-2xl relative z-10 border border-gray-50"
      >
        <div className="text-center mb-12">
          <Link to="/" className="inline-flex items-center gap-2 group mb-10">
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center group-hover:bg-accent transition-colors">
              <span className="text-white font-black text-2xl leading-none group-hover:text-black">M</span>
            </div>
            <span className="text-2xl font-black tracking-tighter text-black">MiniLink.bio</span>
          </Link>
          <h2 className="text-5xl font-black mb-4 tracking-tighter text-black">
            {mode === 'register' ? 'Join the community' : 'Welcome back'}
          </h2>
          <p className="text-lg font-bold text-gray-400">
            {mode === 'register' ? 'The only link in bio you will ever need.' : 'Sign in to manage your corner of the internet.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {mode === 'register' && (
            <div className="space-y-3">
              <label className="text-[10px] text-gray-400 font-black uppercase tracking-widest pl-1">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Jane Doe" 
                  className="w-full bg-gray-50 border-2 border-transparent p-5 pl-14 rounded-2xl font-bold focus:border-accent focus:bg-accent/5 outline-none transition-all text-black"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <div className="space-y-3">
            <label className="text-[10px] text-gray-400 font-black uppercase tracking-widest pl-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
              <input 
                type="email" 
                placeholder="name@company.com" 
                className="w-full bg-gray-50 border-2 border-gray-50 p-5 pl-14 rounded-2xl font-bold focus:border-black outline-none transition-all text-black"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] text-gray-400 font-black uppercase tracking-widest pl-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full bg-gray-50 border-2 border-gray-50 p-5 pl-14 rounded-2xl font-bold focus:border-black outline-none transition-all text-black"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="btn-vivid w-full bg-accent text-black py-5 text-xl font-black mt-4 flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isSubmitting ? <Loader2 className="animate-spin" /> : <>{mode === 'register' ? 'Create Account' : 'Sign In'} <ArrowRight size={20}/></>}
          </button>
        </form>

        <p className="text-center mt-10 text-gray-400 font-bold">
          {mode === 'register' ? 'Already have an account?' : "Don't have an account?"}{' '}
          <Link to={mode === 'register' ? '/login' : '/register'} className="text-black font-black hover:underline underline-offset-4">
            {mode === 'register' ? 'Sign In' : 'Sign Up for Free'}
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default AuthPage;
