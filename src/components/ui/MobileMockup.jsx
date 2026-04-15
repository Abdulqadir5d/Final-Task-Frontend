import React from 'react';
import { motion } from 'framer-motion';
import { Share2, Hash, MoreHorizontal, Sparkles } from 'lucide-react';

const MobileMockup = ({ theme = 'light', name = '@username', bio = 'Digital Creator & Entrepreneur', links = [] }) => {
  const defaultLinks = [
    { title: 'Instagram', url: '#' },
    { title: 'Twitter', url: '#' },
    { title: 'My Personal Store', url: '#' },
    { title: 'Latest Youtube Video', url: '#' }
  ];

  const displayLinks = links.length > 0 ? links : defaultLinks;

  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="relative mx-auto w-full max-w-[320px] group perspective-1000"
    >
      {/* Perspective Wrapper */}
      <motion.div 
        whileHover={{ rotateY: 5, rotateX: 2, scale: 1.02 }}
        className="relative z-10 preserve-3d transition-all duration-700"
      >
        {/* Device Frame */}
        <div className="relative aspect-[9/19] bg-slate-950 rounded-[3.5rem] p-3 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border-[1px] border-white/20">
          
          {/* Reflective Overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none rounded-[3rem] z-20 overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/5 to-transparent"></div>
          </div>

          {/* Notch */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-6 bg-slate-950 rounded-full z-30 flex items-center justify-center gap-1.5 px-3">
             <div className="w-1.5 h-1.5 bg-white/20 rounded-full"></div>
             <div className="w-8 h-1 bg-white/20 rounded-full"></div>
          </div>

          {/* Inner Screen */}
          <div className="w-full h-full bg-white rounded-[2.8rem] overflow-hidden relative flex flex-col items-center">
            {/* Mock Header Background */}
            <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-lemon-50 to-white -z-0"></div>
            
            <div className="relative z-10 w-full p-8 pt-16 flex flex-col items-center flex-1">
               {/* Avatar */}
               <div className="w-24 h-24 rounded-3xl bg-black flex items-center justify-center mb-6 shadow-2xl relative">
                  <span className="text-white font-black text-3xl tracking-tighter">M</span>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-accent rounded-xl flex items-center justify-center text-black border-4 border-white">
                     <Sparkles size={12} fill="currentColor" />
                  </div>
               </div>

               <h3 className="font-black text-2xl mb-2 tracking-tighter text-black">{name}</h3>
               <p className="text-[13px] font-bold text-slate-400 text-center mb-10 leading-relaxed px-4">{bio}</p>

               {/* Links */}
               <div className="w-full space-y-4">
                  {displayLinks.map((link, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ scale: 1.02, x: 2 }}
                      className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl flex items-center justify-between group/item cursor-pointer hover:bg-black transition-all hover:border-black"
                    >
                      <span className="font-black text-[13px] text-slate-800 group-hover/item:text-white transition-colors uppercase tracking-widest">{link.title}</span>
                      <Share2 size={12} className="text-slate-300 group-hover/item:text-white/40" />
                    </motion.div>
                  ))}
               </div>

               <div className="mt-auto py-8">
                  <div className="flex gap-6 text-slate-300 mb-6 justify-center">
                     <Hash size={18} />
                     <Share2 size={18} />
                     <MoreHorizontal size={18} />
                  </div>
                  <div className="bg-slate-50 px-4 py-1.5 rounded-full border border-slate-100">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">MINILINK.BIO</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Lighting Effects */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-accent/30 rounded-full blur-[100px] -z-10 group-hover:bg-accent/40 transition-colors duration-1000"></div>
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-purple-100 rounded-full blur-[100px] -z-10 opacity-50"></div>
    </motion.div>
  );
};

export default MobileMockup;
