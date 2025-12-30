import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Hand, Menu, X, Globe, ChevronDown, Video, LayoutGrid, Brain, Keyboard } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGES } from '../constants';
import { LanguageCode } from '../types';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { label: 'Learn', path: '/learn', icon: LayoutGrid },
    { label: 'Predict', path: '/predict', icon: Brain },
    { label: 'Interpret', path: '/call', icon: Video },
    { label: 'Keyboard', path: '/keyboard', icon: Keyboard },
  ];

  const currentLang = LANGUAGES.find(l => l.code === language);

  return (
    <div className="fixed top-6 left-0 right-0 z-[100] px-4">
      <nav className="max-w-4xl mx-auto glass rounded-full px-6 py-3 flex items-center justify-between shadow-2xl">
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-purple-500 w-8 h-8 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.5)]">
            <Hand className="text-white w-4 h-4" />
          </div>
          <span className="text-lg font-black font-heading tracking-tighter uppercase hidden sm:block">
            Sign Bridge
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${
                location.pathname === item.path 
                  ? 'bg-white text-black' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon size={14} />
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Lang Selector */}
          <div className="relative">
            <button 
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 text-white/60 transition-colors"
            >
              <Globe size={18} />
            </button>
            <AnimatePresence>
              {isLangOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  className="absolute right-0 mt-4 w-48 glass-dark rounded-3xl p-2 shadow-2xl border border-white/10"
                >
                  <div className="max-h-60 overflow-y-auto pr-1">
                    {LANGUAGES.slice(0, 5).map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code as LanguageCode);
                          setIsLangOpen(false);
                        }}
                        className={`w-full text-left px-4 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-colors ${
                          language === lang.code ? 'bg-purple-500 text-white' : 'hover:bg-white/5 text-white/50'
                        }`}
                      >
                        {lang.nativeName}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-white"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-4 right-4 glass-dark rounded-[2.5rem] p-6 flex flex-col gap-4 md:hidden border border-white/10"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-4 px-6 py-4 rounded-3xl bg-white/5 text-white font-bold uppercase tracking-widest text-xs"
              >
                <item.icon size={18} className="text-purple-400" />
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};