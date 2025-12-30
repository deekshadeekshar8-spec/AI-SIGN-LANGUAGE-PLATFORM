import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Brain, Video } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Home: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px] animate-pulse delay-1000" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl w-full text-center relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/5 mb-8">
          <Sparkles size={14} className="text-purple-400" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">Next Gen ASL Interface</span>
        </div>

        <h1 className="text-7xl md:text-[11rem] font-black font-heading tracking-tighter leading-none uppercase mb-8">
          Sign<br />
          <span className="text-white/10">Bridge</span>
        </h1>

        <p className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto mb-16 font-medium leading-relaxed">
          The most intuitive spatial computing platform for learning and interpreting American Sign Language in real-time.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <Link to="/learn" className="w-full md:w-auto">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-12 py-6 bg-white text-black rounded-full font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all hover:bg-purple-400 shadow-[0_0_30px_rgba(255,255,255,0.1)]"
            >
              Get Started
              <ArrowRight size={18} />
            </motion.button>
          </Link>
          <Link to="/call" className="w-full md:w-auto">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-12 py-6 glass text-white rounded-full font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all hover:bg-white/10"
            >
              <Video size={18} />
              AI Interpreter
            </motion.button>
          </Link>
        </div>
      </motion.div>

      {/* Stats / Footer Links */}
      <div className="absolute bottom-12 left-0 right-0 px-12 flex justify-between items-center opacity-30">
        <div className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-6">
          <span className="text-white/50">Real-time Recognition</span>
          <span className="text-white/50">Spatial Audio</span>
        </div>
        <div className="text-[10px] font-bold uppercase tracking-widest text-white/50">
          v2.5.0-flash
        </div>
      </div>
    </div>
  );
};