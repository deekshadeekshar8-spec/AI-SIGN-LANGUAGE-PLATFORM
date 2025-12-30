
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Info } from 'lucide-react';
import { DICTIONARY_WORDS } from '../constants';
import { SignModal } from '../components/SignModal';
import { SignCard } from '../types';

export const Dictionary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSign, setSelectedSign] = useState<SignCard | null>(null);

  const filteredWords = DICTIONARY_WORDS.filter(word => 
    word.letter.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">ASL Dictionary</h2>
        <p className="text-slate-400 max-w-xl mx-auto">Quickly find common phrases and words in American Sign Language.</p>
      </div>

      <div className="max-w-2xl mx-auto mb-16">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Search for a word (e.g., Hello, Love, Please)..."
            className="block w-full pl-14 pr-6 py-5 bg-slate-900 border border-slate-800 rounded-full text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredWords.map((word, idx) => (
          <motion.div
            key={word.letter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => setSelectedSign(word)}
            className="group cursor-pointer bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-indigo-500/50 transition-all flex flex-col hover:shadow-2xl hover:shadow-indigo-500/10"
          >
            <div className="aspect-video relative overflow-hidden">
              <img 
                src={word.imageUrl} 
                alt={word.letter} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
              <div className="absolute bottom-4 left-6">
                <h3 className="text-2xl font-bold text-white uppercase tracking-tight">{word.letter}</h3>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <p className="text-slate-400 mb-6 line-clamp-2">{word.description}</p>
              <button className="flex items-center gap-2 text-indigo-400 font-bold text-sm hover:text-indigo-300 transition-colors">
                <Info size={16} />
                Explore Gesture
              </button>
            </div>
          </motion.div>
        ))}
        {filteredWords.length === 0 && (
          <div className="col-span-full py-20 text-center text-slate-500">
            <p className="text-xl">No words found matching your search.</p>
          </div>
        )}
      </div>

      <SignModal sign={selectedSign} onClose={() => setSelectedSign(null)} />
    </div>
  );
};
