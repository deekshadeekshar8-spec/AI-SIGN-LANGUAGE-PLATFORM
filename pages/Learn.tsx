import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Book, Hash, LayoutGrid, Layers } from 'lucide-react';
import { ThreeDCard } from '../components/ThreeDCard';
import { SignModal } from '../components/SignModal';
import { ALPHABET_DATA, NUMBER_DATA } from '../constants';
import { SignCard } from '../types';

export const Learn: React.FC = () => {
  const [selectedSign, setSelectedSign] = useState<SignCard | null>(null);
  const [activeTab, setActiveTab] = useState<'alphabet' | 'numbers'>('alphabet');

  const currentData = activeTab === 'alphabet' ? ALPHABET_DATA : NUMBER_DATA;

  return (
    <div className="min-h-screen bg-black pt-36 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Curriculum Header */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4 text-purple-400">
              <Layers size={18} />
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">Structured Syllabus</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black font-heading uppercase tracking-tighter">Explore<br /><span className="text-white/20">Gesture Library</span></h2>
          </div>
          
          <div className="flex p-2 glass rounded-3xl">
            <button
              onClick={() => setActiveTab('alphabet')}
              className={`flex items-center gap-3 px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === 'alphabet' ? 'bg-white text-black' : 'text-white/40 hover:text-white'
              }`}
            >
              <LayoutGrid size={16} />
              Alphabet
            </button>
            <button
              onClick={() => setActiveTab('numbers')}
              className={`flex items-center gap-3 px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === 'numbers' ? 'bg-white text-black' : 'text-white/40 hover:text-white'
              }`}
            >
              <Hash size={16} />
              Numbers
            </button>
          </div>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {currentData.map((sign, idx) => (
            <motion.div
              key={`${activeTab}-${sign.letter}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.02 }}
            >
              <ThreeDCard 
                className="h-64 border border-white/5 hover:border-purple-500/50 group transition-all"
                onClick={() => setSelectedSign(sign)}
              >
                <div className="flex flex-col items-center justify-center h-full relative p-8">
                  <div className="absolute top-4 right-6 text-white/5 group-hover:text-purple-500/20 transition-colors text-6xl font-black uppercase">
                    {sign.letter}
                  </div>
                  <span className="text-6xl font-black text-white group-hover:scale-110 transition-transform">{sign.letter}</span>
                  <div className="mt-8 flex flex-col items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-8 h-1 bg-purple-500 rounded-full mb-3" />
                    <span className="text-[8px] font-black uppercase tracking-[0.2em] text-white/40">View Motion</span>
                  </div>
                </div>
              </ThreeDCard>
            </motion.div>
          ))}
        </div>
      </div>

      <SignModal sign={selectedSign} onClose={() => setSelectedSign(null)} />
    </div>
  );
};