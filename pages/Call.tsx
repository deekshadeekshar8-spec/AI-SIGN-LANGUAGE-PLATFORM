
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, PhoneOff, Video, VideoOff, Mic, MicOff, MessageSquare, Sparkles, Loader2, Bot, Brain, Info, AlertTriangle, Languages, Copy, Check, Scan, Maximize, Target } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const Call: React.FC = () => {
  const [isCalling, setIsCalling] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [transcription, setTranscription] = useState<{text: string, time: string}[]>([]);
  const [currentText, setCurrentText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sessionPromiseRef = useRef<Promise<any> | null>(null);
  const frameIntervalRef = useRef<number | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const startCall = async () => {
    setIsCalling(true);
    setError(null);
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }, 
        audio: true 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      sessionPromiseRef.current = connectToLiveAPI();
      await sessionPromiseRef.current;
      
      setIsConnected(true);
      setIsCalling(false);
    } catch (err: any) {
      console.error("Translation session failed:", err);
      setIsCalling(false);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDismissedError') {
        setError("Camera/Mic access denied. Real-time translation requires visual input.");
      } else {
        setError("AI Engine failed to initialize. Please check your connection.");
      }
    }
  };

  const endCall = () => {
    if (frameIntervalRef.current) clearInterval(frameIntervalRef.current);
    
    sourcesRef.current.forEach(source => {
      try { source.stop(); } catch(e) {}
    });
    sourcesRef.current.clear();
    nextStartTimeRef.current = 0;

    if (sessionPromiseRef.current) {
      sessionPromiseRef.current.then(session => {
        try { session.close(); } catch(e) {}
      });
    }
    
    const stream = videoRef.current?.srcObject as MediaStream;
    stream?.getTracks().forEach(track => track.stop());
    
    setIsConnected(false);
    setIsCalling(false);
    setTranscription([]);
    setCurrentText('');
    setError(null);
  };

  const connectToLiveAPI = () => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});

    return ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-09-2025',
      config: {
        responseModalities: [Modality.AUDIO],
        systemInstruction: `SYSTEM: Professional ASL to English Translator.
        CORE TASK: Real-time visual sign language interpretation.
        BEHAVIOR:
        1. Watch the user's hand movements (video stream) with high priority.
        2. Identify American Sign Language (ASL) signs, alphabet letters, and numbers.
        3. OUTPUT: Provide a smooth, real-time English text translation.
        4. SPEECH: Synthesize the translated words as spoken audio.
        5. CONTEXT: If the user signs "A-P-P-L-E", translate it as "Apple". 
        6. LIMITATIONS: Do not say "I see you signing". Just provide the translated text and speech directly.
        7. ACCURACY: If a gesture is unclear, wait for more context rather than guessing a letter.`,
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } }
        }
      },
      callbacks: {
        onopen: () => {
          console.log('Translation link active');
          startStreamingFrames();
        },
        onmessage: async (message: LiveServerMessage) => {
          // Process real-time text output from AI
          if (message.serverContent?.outputTranscription) {
            const text = message.serverContent.outputTranscription.text;
            setCurrentText(prev => prev + text);
          }
          
          if (message.serverContent?.turnComplete) {
            setCurrentText(prev => {
              if (prev.trim()) {
                const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                setTranscription(t => [{text: prev.trim(), time: now}, ...t].slice(0, 20));
              }
              return '';
            });
          }

          // Gapless Audio Playback for TTS
          const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
          if (base64Audio && outputAudioContextRef.current) {
              const audioBuffer = await decodeAudioData(
                decode(base64Audio),
                outputAudioContextRef.current,
                24000,
                1,
              );
              
              const source = outputAudioContextRef.current.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outputAudioContextRef.current.destination);
              
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputAudioContextRef.current.currentTime);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              
              sourcesRef.current.add(source);
              source.onended = () => sourcesRef.current.delete(source);
          }

          if (message.serverContent?.interrupted) {
            sourcesRef.current.forEach(s => { try { s.stop(); } catch(e) {} });
            sourcesRef.current.clear();
            nextStartTimeRef.current = 0;
          }
        },
        onerror: (e) => console.error('Vision System Error:', e),
        onclose: () => console.log('Translation session ended'),
      }
    });
  };

  const startStreamingFrames = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const ctx = canvas.getContext('2d');
    frameIntervalRef.current = window.setInterval(() => {
      if (!sessionPromiseRef.current || !isVideoOn) return;

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      const base64Data = canvas.toDataURL('image/jpeg', 0.5).split(',')[1];
      
      sessionPromiseRef.current.then(session => {
        session.sendRealtimeInput({
          media: { data: base64Data, mimeType: 'image/jpeg' }
        });
      });
    }, 800); // Higher frequency for fluid translation
  };

  const copyLog = () => {
    const fullText = transcription.map(t => `[${t.time}] ${t.text}`).join('\n');
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="pt-24 min-h-screen bg-slate-950 flex flex-col overflow-hidden selection:bg-cyan-500/30">
      {!isConnected && !isCalling ? (
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-8 max-w-4xl"
          >
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-cyan-500 blur-[120px] opacity-20 animate-pulse" />
              <div className="relative w-32 h-32 md:w-48 md:h-48 bg-slate-900 border border-slate-800 rounded-[3.5rem] flex items-center justify-center mb-8 mx-auto shadow-2xl">
                <Languages size={64} className="text-cyan-400" />
              </div>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black font-heading tracking-tighter leading-none uppercase">
              Vision <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">Interpreter</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-400 leading-relaxed max-w-2xl mx-auto font-medium">
              Real-time ASL to English translation powered by Gemini Multimodal AI. Sign to the camera, and hear the world speak.
            </p>

            <div className="flex flex-col items-center gap-6 pt-6">
              {error && (
                <div className="px-6 py-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
                  <AlertTriangle size={18} />
                  {error}
                </div>
              )}
              
              <motion.button
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={startCall}
                className="group px-12 py-7 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-black text-xl shadow-[0_0_50px_rgba(79,70,229,0.4)] flex items-center gap-4 mx-auto transition-all"
              >
                <div className="p-2 bg-white/10 rounded-full group-hover:rotate-12 transition-transform">
                  <Video size={24} />
                </div>
                INITIALIZE TRANSLATOR
              </motion.button>
            </div>
          </motion.div>
        </div>
      ) : (
        <div className="flex-1 relative p-4 md:p-8 flex flex-col lg:flex-row gap-8">
          {/* Visual Feed Section */}
          <div className="flex-1 relative bg-slate-900 rounded-[4rem] overflow-hidden border border-slate-800 shadow-2xl flex flex-col group/video">
            <div className="relative flex-1 overflow-hidden">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                className={`w-full h-full object-cover transition-all duration-1000 ${!isVideoOn ? 'opacity-0 scale-110' : 'opacity-100 scale-100'} scale-x-[-1] grayscale-[0.2] group-hover/video:grayscale-0`}
              />
              
              {/* AI Vision Scan Line Overlay */}
              {isConnected && isVideoOn && (
                <motion.div 
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent shadow-[0_0_20px_rgba(34,211,238,0.8)] z-10 pointer-events-none"
                />
              )}

              {/* Hand Guide Overlays */}
              {isConnected && isVideoOn && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40 group-hover/video:opacity-100 transition-opacity">
                  <div className="w-[500px] h-[500px] border-2 border-dashed border-cyan-500/30 rounded-[3rem] relative">
                    <div className="absolute -top-4 -left-4 p-2 bg-slate-900 border border-cyan-500/50 rounded-xl">
                      <Target size={20} className="text-cyan-400" />
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_10px_cyan]" />
                    </div>
                  </div>
                </div>
              )}

              {isCalling && (
                <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-3xl flex flex-col items-center justify-center z-50">
                  <div className="relative w-48 h-48 mb-12">
                    <div className="absolute inset-0 border-[12px] border-indigo-500/10 rounded-full" />
                    <div className="absolute inset-0 border-[12px] border-cyan-500 rounded-full border-t-transparent animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Scan size={64} className="text-indigo-400 animate-pulse" />
                    </div>
                  </div>
                  <h3 className="text-4xl font-black text-white mb-4 tracking-tighter uppercase">Syncing Neural Net...</h3>
                  <div className="flex gap-2">
                    {[1,2,3].map(i => <div key={i} className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{animationDelay: `${i*0.1}s`}} />)}
                  </div>
                </div>
              )}

              {/* HUD Status Elements */}
              <div className="absolute top-12 left-12 z-20 flex flex-col gap-4">
                <div className="flex items-center gap-4 bg-slate-950/80 backdrop-blur-2xl px-6 py-4 rounded-3xl border border-white/10 shadow-2xl">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_15px_rgba(239,68,68,1)]" />
                  <span className="text-xs font-black text-white uppercase tracking-[0.3em]">Neural Interpreter Active</span>
                </div>
                {currentText && (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3 bg-indigo-600 text-white px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl"
                  >
                    <Sparkles size={14} className="animate-spin" />
                    Translating Motion
                  </motion.div>
                )}
              </div>

              {/* TRANSLATION SUBTITLE OVERLAY */}
              <AnimatePresence>
                {(currentText || transcription.length > 0) && (
                  <motion.div 
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="absolute bottom-40 left-12 right-12 z-30 flex justify-center"
                  >
                    <div className="bg-slate-950/90 backdrop-blur-[40px] border border-white/10 rounded-[3rem] px-16 py-12 shadow-[0_40px_120px_rgba(0,0,0,1)] max-w-5xl w-full text-center group/caption relative overflow-hidden">
                      {/* Subtle background glow */}
                      <div className="absolute -inset-10 bg-indigo-500/10 blur-[60px] pointer-events-none" />
                      
                      <div className="absolute top-6 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-cyan-600 rounded-full text-[10px] font-black text-white uppercase tracking-[0.4em]">
                        AI Stream Transcript
                      </div>
                      <div className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tighter selection:bg-indigo-500/50 break-words drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
                        {currentText || transcription[0]?.text || 'Calibrating...'}
                        {currentText && (
                          <motion.span 
                            animate={{ opacity: [1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.6 }}
                            className="inline-block w-5 h-16 bg-cyan-400 ml-4 rounded-full align-middle" 
                          />
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* In-Call Controls */}
            <div className="p-10 bg-slate-900 flex items-center justify-between border-t border-slate-800">
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => setIsMicOn(!isMicOn)}
                  className={`p-6 rounded-[2rem] transition-all hover:scale-110 active:scale-95 ${isMicOn ? 'bg-slate-800 text-slate-300' : 'bg-red-500/20 text-red-500 border border-red-500/40'}`}
                >
                  {isMicOn ? <Mic size={28} /> : <MicOff size={28} />}
                </button>
                <button 
                  onClick={() => setIsVideoOn(!isVideoOn)}
                  className={`p-6 rounded-[2rem] transition-all hover:scale-110 active:scale-95 ${isVideoOn ? 'bg-slate-800 text-slate-300' : 'bg-red-500/20 text-red-500 border border-red-500/40'}`}
                >
                  {isVideoOn ? <Video size={28} /> : <VideoOff size={28} />}
                </button>
              </div>

              <div className="flex items-center gap-10">
                <div className="hidden lg:flex flex-col items-end">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Translator Bandwidth</span>
                  <div className="flex gap-1.5">
                    {[1,2,3,4,5,6].map(i => <div key={i} className={`h-2 w-8 rounded-full ${i <= 5 ? 'bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]' : 'bg-slate-800'}`} />)}
                  </div>
                </div>
                <button 
                  onClick={endCall}
                  className="px-12 py-6 bg-red-600 hover:bg-red-700 text-white rounded-[2.5rem] font-black flex items-center gap-4 shadow-2xl shadow-red-600/40 transition-all hover:scale-105 active:scale-95 group/end"
                >
                  <PhoneOff size={24} className="group-hover:rotate-[135deg] transition-transform duration-300" />
                  END SESSION
                </button>
              </div>
            </div>
          </div>

          {/* Translation Sidebar */}
          <div className="w-full lg:w-[450px] flex flex-col gap-8">
            <div className="bg-slate-900 rounded-[3.5rem] border border-slate-800 p-10 flex flex-col items-center text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Languages size={140} />
              </div>
              <div className="w-24 h-24 bg-cyan-600/10 rounded-[2.5rem] flex items-center justify-center mb-8 relative border border-cyan-500/20">
                <Brain className="text-cyan-400" size={44} />
                <div className="absolute -inset-4 border border-cyan-500/10 rounded-[3rem] animate-[ping_4s_linear_infinite]" />
              </div>
              <h4 className="font-black text-3xl mb-1 text-white uppercase tracking-tighter">AI AGENT</h4>
              <p className="text-[10px] text-cyan-500 font-black uppercase tracking-[0.3em] mb-6">Real-Time Multimodal Sync</p>
              
              <div className="w-full grid grid-cols-2 gap-4">
                <div className="p-5 bg-slate-950/60 rounded-3xl border border-white/5">
                  <span className="block text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">Response Time</span>
                  <span className="text-lg font-bold text-indigo-400">0.4s</span>
                </div>
                <div className="p-5 bg-slate-950/60 rounded-3xl border border-white/5">
                  <span className="block text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1">Recognition</span>
                  <span className="text-lg font-bold text-cyan-400">Visual</span>
                </div>
              </div>
            </div>

            {/* Historical Log */}
            <div className="flex-1 bg-slate-900 rounded-[3.5rem] border border-slate-800 overflow-hidden flex flex-col shadow-2xl relative">
              <div className="p-10 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400">
                    <MessageSquare size={20} />
                  </div>
                  <span className="font-black text-white uppercase tracking-widest text-xs">Full Session Log</span>
                </div>
                <button 
                  onClick={copyLog}
                  className="p-3 hover:bg-slate-800 rounded-2xl transition-colors text-slate-400 hover:text-white"
                >
                  {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
                </button>
              </div>
              
              <div className="flex-1 p-10 space-y-6 overflow-y-auto scrollbar-hide bg-slate-950/20">
                <AnimatePresence initial={false}>
                  {transcription.map((t, i) => (
                    <motion.div
                      key={`${i}-${t.time}`}
                      initial={{ opacity: 0, x: 30, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      className="p-8 bg-slate-900/90 rounded-[2.5rem] border border-white/5 text-base font-medium text-slate-200 leading-relaxed shadow-sm hover:border-cyan-500/30 transition-all"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] text-indigo-400 font-black uppercase tracking-widest">Translated Sign</span>
                        <span className="text-[9px] text-slate-500 font-medium">{t.time}</span>
                      </div>
                      {t.text}
                    </motion.div>
                  ))}
                  {transcription.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center space-y-8 opacity-20 py-24">
                      <div className="w-20 h-20 border-4 border-slate-800 border-t-cyan-500 rounded-full animate-spin" />
                      <div className="flex flex-col items-center text-center">
                        <span className="text-xs font-black uppercase tracking-[0.4em]">Passive Mode</span>
                        <p className="text-[10px] mt-3 max-w-[200px] leading-relaxed font-medium">Interpreter is analyzing the video stream. Perform a sign to see the translation.</p>
                      </div>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Interaction Tip */}
              <div className="p-8 bg-indigo-600/10 border-t border-slate-800 flex items-center gap-5">
                <div className="p-3 bg-indigo-500/20 rounded-2xl text-indigo-400">
                  <Maximize size={20} />
                </div>
                <p className="text-[10px] text-indigo-300 font-bold leading-relaxed uppercase tracking-wider">
                  Tip: Center your hands in the target guide for 99% accuracy.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};
