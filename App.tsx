import React, { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
// Fixed: Added missing import for Hand icon
import { Hand } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Learn } from './pages/Learn';
import { Predict } from './pages/Predict';
import { Keyboard } from './pages/Keyboard';
import { Call } from './pages/Call';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { LanguageProvider } from './context/LanguageContext';

const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-black text-white selection:bg-purple-500/30 selection:text-purple-300">
          <ScrollToTop />
          <Navbar />
          <main>
            <PageTransition>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/learn" element={<Learn />} />
                <Route path="/predict" element={<Predict />} />
                <Route path="/keyboard" element={<Keyboard />} />
                <Route path="/call" element={<Call />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
              </Routes>
            </PageTransition>
          </main>
          
          <footer className="py-20 bg-black text-center border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex flex-col items-center gap-6">
                 <div className="bg-purple-500 w-10 h-10 rounded-full flex items-center justify-center shadow-2xl">
                    <Hand className="text-white w-5 h-5" />
                  </div>
                <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.5em]">
                  Sign Bridge Neural Network &bull; {new Date().getFullYear()}
                </p>
                <div className="flex justify-center gap-10 text-white/40 text-[9px] font-black uppercase tracking-widest">
                  <a href="#" className="hover:text-white transition-colors">Lab Docs</a>
                  <a href="#" className="hover:text-white transition-colors">Privacy</a>
                  <a href="#" className="hover:text-white transition-colors">GCP Integration</a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </LanguageProvider>
  );
};

export default App;