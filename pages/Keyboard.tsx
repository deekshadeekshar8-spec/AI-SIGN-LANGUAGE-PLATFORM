
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Keyboard as KeyboardIcon, Delete, RefreshCw, Type, Sparkles } from 'lucide-react';
import { ALL_SIGNS } from '../constants';
import { SignCard } from '../types';
import { ThreeDCard } from '../components/ThreeDCard';
import { SignModal } from '../components/SignModal';

export const Keyboard: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [selectedSign, setSelectedSign] = useState<SignCard | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const getSignForChar = (char: string): SignCard | undefined => {
    return ALL_SIGNS.find(s => s.letter.toLowerCase() === char.toLowerCase());
  };

  const typedSigns = inputText
    .split('')
    .map(char => ({ char, sign: getSignForChar(char) }))
    .filter(item => item.char === ' ' || item.sign);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }
  }, [inputText]);

  // Listen for physical keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if focus is on an input or if it's a modifier key
      if (document.activeElement?.tagName === 'INPUT') return;

      if (e.key.length === 1 && /[a-zA-Z0-9 ]/.test(e.key)) {
        setInputText(prev => (prev + e.key).slice(-20)); // Limit to 20 for visual sanity
      } else if (e.key === 'Backspace') {
        setInputText(prev => prev.slice(0, -1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleKeyClick = (char: string) => {
    setInputText(prev => (prev + char).slice(-20));
  };

  const rows = [
    '1234567890'.split(''),
    'QWERTYUIOP'.split(''),
    'ASDFGHJKL'.split(''),
    'ZXCVBNM'.split(''),
  ];

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto flex flex-col min-h-[calc(100vh-80px)]">
      <div className="text-center mb-8">
        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4 flex items-center justify-center gap-3">
          <KeyboardIcon className="text-indigo-400" />
          ASL Visual Keyboard
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto">
          Type on your physical keyboard or use the interface below to translate text into sign language.
        </p>
      </div>

      {/* Sign Translation Area */}
      <div className="relative mb-12 flex-1">
        <div className="absolute inset-0 bg-slate-900/30 rounded-[3rem] border border-slate-800/50 backdrop-blur-sm -z-10" />
        <div 
          ref={scrollRef}
          className="h-full min-h-[300px] flex items-center gap-4 px-12 overflow-x-auto scrollbar-hide py-12"
        >
          <AnimatePresence mode="popLayout">
            {typedSigns.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full text-center text-slate-600 flex flex-col items-center gap-4"
              >
                <Type size={48} strokeWidth={1} />
                <span className="text-xl font-medium">Start typing to see signs...</span>
              </motion.div>
            ) : (
              typedSigns.map((item, idx) => (
                <motion.div
                  key={`${idx}-${item.char}`}
                  initial={{ opacity: 0, scale: 0.5, x: 50 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0, y: -20 }}
                  className="flex-shrink-0"
                >
                  {item.char === ' ' ? (
                    <div className="w-16 h-40 bg-slate-800/20 rounded-2xl border border-dashed border-slate-700/50 flex items-center justify-center">
                      <span className="text-slate-600 text-xs font-bold uppercase rotate-90">Space</span>
                    </div>
                  ) : (
                    <div 
                      onClick={() => item.sign && setSelectedSign(item.sign)}
                      className="group cursor-pointer"
                    >
                      <div className="w-32 h-44 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden relative shadow-xl hover:border-indigo-500/50 transition-all">
                        <img 
                          src={item.sign?.imageUrl} 
                          className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity" 
                          alt={item.char}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
                        <div className="absolute bottom-3 left-0 right-0 text-center">
                          <span className="text-2xl font-black text-white">{item.char.toUpperCase()}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
        
        {/* Floating Controls */}
        {inputText && (
          <div className="absolute bottom-6 right-6 flex gap-2">
            <button 
              onClick={() => setInputText('')}
              className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full transition-colors"
              title="Clear all"
            >
              <RefreshCw size={20} />
            </button>
            <button 
              onClick={() => setInputText(prev => prev.slice(0, -1))}
              className="p-3 bg-red-900/20 hover:bg-red-900/40 text-red-400 rounded-full transition-colors"
              title="Backspace"
            >
              <Delete size={20} />
            </button>
          </div>
        )}
      </div>

      {/* Visual Keyboard Rows */}
      <div className="space-y-3 max-w-4xl mx-auto w-full">
        {rows.map((row, rowIdx) => (
          <div key={rowIdx} className="flex justify-center gap-2 md:gap-3">
            {row.map(key => {
              const sign = getSignForChar(key);
              return (
                <motion.button
                  key={key}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleKeyClick(key)}
                  className="relative w-10 h-12 md:w-16 md:h-20 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center group overflow-hidden"
                >
                  <img 
                    src={sign?.imageUrl} 
                    className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-40 transition-opacity"
                    alt={key}
                  />
                  <span className="relative z-10 text-lg md:text-xl font-black text-slate-300 group-hover:text-white transition-colors uppercase">
                    {key}
                  </span>
                  {/* Subtle 3D effect */}
                  <div className="absolute inset-0 border-t border-white/5 pointer-events-none" />
                </motion.button>
              );
            })}
          </div>
        ))}
        <div className="flex justify-center mt-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleKeyClick(' ')}
            className="w-64 h-14 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center group"
          >
            <span className="text-slate-500 font-bold uppercase tracking-[0.3em] group-hover:text-slate-300 transition-colors">Space</span>
          </motion.button>
        </div>
      </div>

      <SignModal sign={selectedSign} onClose={() => setSelectedSign(null)} />
      
      {/* Bottom Hint */}
      <div className="mt-12 text-center text-slate-500 text-sm flex items-center justify-center gap-2">
        <Sparkles size={16} className="text-indigo-500" />
        <span>Try typing "HELLO WORLD" on your keyboard</span>
      </div>
    </div>
  );
};
