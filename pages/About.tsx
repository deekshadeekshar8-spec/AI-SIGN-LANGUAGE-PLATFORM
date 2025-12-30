
import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Code, Award } from 'lucide-react';
import { MotionWrapper } from '../components/MotionWrapper';

export const About: React.FC = () => {
  const timeline = [
    { year: 'Phase 1', title: 'Research & Data', desc: 'Collection of 10,000+ ASL gesture samples across diverse backgrounds.' },
    { year: 'Phase 2', title: 'Model Training', desc: 'Implementing deep learning architectures for high-accuracy gesture prediction.' },
    { year: 'Phase 3', title: 'Platform Development', desc: 'Crafting the 3D immersive interface using React and Framer Motion.' },
    { year: 'Phase 4', title: 'Integration', desc: 'Deploying real-time AI recognition via advanced multimodal LLMs.' },
  ];

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <div className="max-w-3xl mx-auto text-center mb-24">
        <h2 className="text-5xl font-bold font-heading mb-6">Bridging the Gap</h2>
        <p className="text-xl text-slate-400">
          SignSense 3D is a senior engineering project dedicated to making digital spaces accessible to the deaf and hard-of-hearing community through innovative AI and motion design.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
        <MotionWrapper direction="right">
          <img 
            src="https://picsum.photos/seed/engineering/800/600" 
            alt="Engineering mockup" 
            className="rounded-3xl shadow-2xl border border-slate-800"
          />
        </MotionWrapper>
        <div className="space-y-8">
          <h3 className="text-3xl font-bold font-heading">Our Mission</h3>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Target size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Accuracy</h4>
                <p className="text-slate-400">Achieving over 95% accuracy in real-world lighting conditions for alphabet recognition.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Users size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Inclusivity</h4>
                <p className="text-slate-400">Designed with accessibility first, ensuring high contrast and screen-reader compatibility.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Code size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Scalability</h4>
                <p className="text-slate-400">Modular architecture allowing for the addition of regional sign language dialects.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-slate-800 hidden md:block" />
        <div className="space-y-12 relative">
          {timeline.map((item, idx) => (
            <MotionWrapper key={item.title} delay={idx * 0.1} className={`flex flex-col md:flex-row gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="flex-1 md:text-right">
                <div className={`p-8 bg-slate-900 border border-slate-800 rounded-3xl ${idx % 2 === 0 ? 'md:mr-12' : 'md:ml-12 text-left'}`}>
                  <span className="text-indigo-400 font-bold mb-2 block">{item.year}</span>
                  <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                  <p className="text-slate-400">{item.desc}</p>
                </div>
              </div>
              <div className="w-12 h-12 bg-slate-950 border-4 border-slate-800 rounded-full flex items-center justify-center z-10 mx-auto hidden md:flex">
                <Award className="text-indigo-400" size={20} />
              </div>
              <div className="flex-1 hidden md:block" />
            </MotionWrapper>
          ))}
        </div>
      </div>
    </div>
  );
};
