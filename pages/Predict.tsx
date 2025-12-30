import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, RefreshCcw, Brain, Sparkles, Loader2, Key, AlertCircle, Scan, Settings, ShieldCheck } from 'lucide-react';
import { analyzeSignLanguageGesture } from '../services/geminiService';
import { RecognitionStatus } from '../types';

export const Predict: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<RecognitionStatus>(RecognitionStatus.IDLE);
  const [result, setResult] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: 1280, height: 720 } 
      });
      setStream(mediaStream);
      if (videoRef.current) videoRef.current.srcObject = mediaStream;
    } catch (err: any) {
      setErrorMsg("Camera initialization failed. Check permissions.");
    }
  };

  useEffect(() => {
    startCamera();
    return () => stream?.getTracks().forEach(t => t.stop());
  }, []);

  const handlePredict = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    setStatus(RecognitionStatus.PROCESSING);
    setResult(null);

    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const imageData = canvas.toDataURL('image/jpeg');
      try {
        const prediction = await analyzeSignLanguageGesture(imageData);
        setResult(prediction);
        setStatus(RecognitionStatus.SUCCESS);
      } catch (error) {
        setStatus(RecognitionStatus.ERROR);
        setErrorMsg("API Request failed.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-black pt-28 pb-12 px-6 flex flex-col items-center">
      <div className="max-w-6xl w-full flex flex-col items-center">
        {/* Technical Header */}
        <div className="flex items-center justify-between w-full mb-12">
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-purple-500 mb-1">Spatial Recognition</span>
            <h2 className="text-3xl font-black font-heading uppercase tracking-tighter">AI Vision Engine</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 glass rounded-2xl flex items-center gap-3">
              <ShieldCheck size={14} className="text-emerald-400" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Secure Link</span>
            </div>
            <button onClick={startCamera} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors">
              <RefreshCcw size={16} />
            </button>
          </div>
        </div>

        {/* Centered Video Viewport */}
        <div className="relative w-full aspect-video bg-neutral-900 rounded-[3rem] overflow-hidden border border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.8)] neon-glow group">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            className="w-full h-full object-cover scale-x-[-1] opacity-60 transition-opacity duration-700 group-hover:opacity-100"
          />
          
          {/* HUD Overlay */}
          <div className="absolute inset-0 pointer-events-none p-12 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="w-16 h-16 border-t-2 border-l-2 border-purple-500/50 rounded-tl-3xl" />
              <div className="w-16 h-16 border-t-2 border-r-2 border-purple-500/50 rounded-tr-3xl" />
            </div>

            {/* Prediction Output (Centered) */}
            <AnimatePresence>
              {result && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center"
                >
                  <div className="glass px-12 py-8 rounded-[2.5rem] border-purple-500/30 text-center shadow-2xl">
                    <span className="block text-[10px] font-black uppercase tracking-[0.4em] text-purple-400 mb-4">Detected Sign</span>
                    <h3 className="text-8xl font-black tracking-tighter uppercase">{result}</h3>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-between items-end">
              <div className="w-16 h-16 border-b-2 border-l-2 border-purple-500/50 rounded-bl-3xl" />
              <div className="w-16 h-16 border-b-2 border-r-2 border-purple-500/50 rounded-br-3xl" />
            </div>
          </div>

          {status === RecognitionStatus.PROCESSING && (
            <div className="absolute inset-0 glass-dark flex flex-col items-center justify-center z-50">
              <div className="w-24 h-24 relative mb-6">
                <div className="absolute inset-0 border-4 border-purple-500/10 rounded-full" />
                <div className="absolute inset-0 border-4 border-purple-500 rounded-full border-t-transparent animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Brain size={32} className="text-purple-400 animate-pulse" />
                </div>
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white">Analyzing Motion</span>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-6 mt-16">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePredict}
            disabled={status === RecognitionStatus.PROCESSING}
            className="px-16 py-8 bg-purple-500 hover:bg-purple-400 text-white rounded-full font-black text-xs uppercase tracking-[0.3em] flex items-center gap-4 transition-all shadow-[0_0_50px_rgba(168,85,247,0.3)] disabled:opacity-50"
          >
            <Scan size={20} />
            Capture Gesture
          </motion.button>
          <button 
             onClick={() => window.aistudio?.openSelectKey()}
             className="w-20 h-20 glass rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <Settings size={24} className="text-white/40" />
          </button>
        </div>

        {errorMsg && (
          <div className="mt-8 text-red-400 text-[10px] font-black uppercase tracking-widest">{errorMsg}</div>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};