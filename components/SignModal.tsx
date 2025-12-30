import React from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { X, PlayCircle, Info, Sparkles, Box } from 'lucide-react';
import { SignCard } from '../types';

interface Props {
  sign: SignCard | null;
  onClose: () => void;
}

export const SignModal: React.FC<Props> = ({ sign, onClose }) => {
  // 3D perspective tracking for the modal visual
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <AnimatePresence>
      {sign && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/95 backdrop-blur-2xl"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="relative w-full max-w-6xl bg-slate-900 rounded-[3rem] overflow-hidden border border-slate-800 shadow-[0_0_100px_rgba(79,70,229,0.15)] flex flex-col md:flex-row min-h-[600px]"
          >
            <button 
              onClick={onClose}
              className="absolute top-8 right-8 p-3 bg-slate-800/80 hover:bg-slate-700 rounded-full text-slate-300 hover:text-white z-50 transition-all hover:scale-110 active:scale-90"
            >
              <X size={24} />
            </button>
            
            {/* Immersive 3D Visual Area */}
            <div 
              className="md:w-3/5 aspect-square md:aspect-auto bg-slate-950 relative overflow-hidden flex items-center justify-center cursor-crosshair group border-b md:border-b-0 md:border-r border-slate-800"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: "1200px" }}
            >
              {/* Background ambient light */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-cyan-500/10 pointer-events-none" />
              
              <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="w-full h-full relative flex items-center justify-center p-8"
              >
                {sign.videoUrl ? (
                  <motion.div 
                    style={{ transform: "translateZ(40px)" }}
                    className="w-full h-full relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10"
                  >
                    <video 
                      src={sign.videoUrl} 
                      autoPlay 
                      loop 
                      muted 
                      playsInline
                      className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />
                  </motion.div>
                ) : (
                  <motion.div 
                    style={{ transform: "translateZ(40px)" }}
                    className="w-full h-full relative rounded-3xl overflow-hidden shadow-2xl"
                  >
                    <img 
                      src={sign.imageUrl} 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                      alt={`ASL ${sign.letter}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                  </motion.div>
                )}
                
                {/* Floating 3D Text Overlay */}
                <div 
                  style={{ transform: "translateZ(120px)" }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <span className="text-[16rem] md:text-[22rem] font-black text-white/5 group-hover:text-white/10 transition-colors select-none uppercase leading-none">
                    {sign.letter}
                  </span>
                </div>
              </motion.div>

              {/* Status HUD */}
              <div className="absolute bottom-10 left-10 right-10 flex items-center justify-between z-10">
                <div className="flex items-center gap-3 bg-indigo-600/20 backdrop-blur-xl px-5 py-2.5 rounded-2xl border border-indigo-500/30 text-indigo-300 text-[10px] font-black uppercase tracking-[0.2em] animate-pulse">
                  <Sparkles size={14} className="animate-spin" />
                  Immersive 3D Engine
                </div>
                <div className="flex items-center gap-2 bg-slate-900/60 backdrop-blur-xl px-4 py-2 rounded-xl border border-white/5 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                  <Box size={14} />
                  Spatial Motion
                </div>
              </div>
            </div>

            {/* Comprehensive Content Area */}
            <div className="md:w-2/5 p-12 md:p-16 flex flex-col justify-center bg-slate-900 relative">
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <Box size={200} className="rotate-12" />
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="relative"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-indigo-600/10 rounded-xl flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                    <Info size={18} />
                  </div>
                  <span className="text-indigo-500 font-black uppercase tracking-[0.3em] text-[10px]">Gesture Specifications</span>
                </div>

                <h3 className="text-8xl md:text-9xl font-black text-white mb-8 uppercase leading-none tracking-tighter">
                  {sign.letter}
                </h3>
                
                <div className="h-2 w-24 bg-gradient-to-r from-indigo-600 to-cyan-400 rounded-full mb-10 shadow-[0_0_15px_rgba(79,70,229,0.5)]" />
                
                <div className="space-y-8 mb-12">
                  <p className="text-slate-300 text-2xl leading-relaxed font-semibold">
                    {sign.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-5">
                    <div className="p-6 bg-slate-800/40 rounded-[2rem] border border-white/5 group/stat hover:border-indigo-500/30 transition-colors">
                      <span className="block text-[10px] text-slate-500 uppercase font-black tracking-widest mb-2">Complexity</span>
                      <span className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">Standard</span>
                    </div>
                    <div className="p-6 bg-slate-800/40 rounded-[2rem] border border-white/5 group/stat hover:border-cyan-500/30 transition-colors">
                      <span className="block text-[10px] text-slate-500 uppercase font-black tracking-widest mb-2">Hand State</span>
                      <span className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">Static Loop</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-4 py-6 bg-indigo-600 text-white rounded-[2rem] font-black text-lg shadow-2xl shadow-indigo-600/30 hover:bg-indigo-500 transition-all"
                  >
                    <PlayCircle size={24} />
                    PRACTICE WITH AI
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onClose}
                    className="py-6 bg-slate-800 text-slate-400 rounded-[2rem] font-bold hover:bg-slate-700 hover:text-white transition-all text-sm uppercase tracking-widest"
                  >
                    Dismiss Overview
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};