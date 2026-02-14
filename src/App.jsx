import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Mail, ChevronRight, Loader2, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [stage, setStage] = useState('loading');
  const [inputValue, setInputValue] = useState('');
  const [isError, setIsError] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStage('gate'), 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleVerify = () => {
    const answer = inputValue.toLowerCase().trim();
    setIsProcessing(true);

    setTimeout(() => {
      if (answer === 'fawzii') {
        confetti({ 
          particleCount: 150, 
          spread: 70, 
          origin: { y: 0.6 }, 
          colors: ['#FF0000', '#FF8FA3', '#FFFFFF'] 
        });
        setStage('envelope');
      } else {
        setIsError(true);
        setTimeout(() => setIsError(false), 3000);
      }
      setIsProcessing(false);
    }, 1200);
  };

  return (
    // LIGHT BABY PINK BACKGROUND
    <div className="min-h-screen bg-[#FFF0F3] flex flex-col items-center justify-center overflow-hidden font-serif selection:bg-red-200">
      
      {/* FLOATING RED HEARTS - Softer Opacity */}
      <div className="fixed inset-0 pointer-events-none opacity-40">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -100],
              opacity: [0, 1, 0]
            }}
            transition={{ duration: 5 + i, repeat: Infinity, delay: i * 0.5 }}
            className="absolute text-red-400"
            style={{ 
              left: `${Math.random() * 100}%`, 
              bottom: '-5%' 
            }}
          >
            <Heart size={10 + (i * 2)} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        
        {/* 1. ROTATING HEARTS LOADER */}
        {stage === 'loading' && (
          <motion.div key="loader" exit={{ opacity: 0, scale: 0.8 }} className="flex flex-col items-center">
            <div className="relative w-24 h-24 mb-8">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-red-500"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  style={{
                    inset: 0,
                    transform: `rotate(${i * 60}deg) translateY(-40px)`
                  }}
                >
                  <Heart size={16} fill="currentColor" />
                </motion.div>
              ))}
              <div className="absolute inset-0 flex items-center justify-center">
                <Heart size={26} className="text-red-600 animate-pulse" fill="currentColor" />
              </div>
            </div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 tracking-[0.3em] text-xs uppercase font-bold"
            >
              happy valentineee...
            </motion.p>
          </motion.div>
        )}

        {/* 2. THE LIGHT GATE */}
        {stage === 'gate' && (
          <motion.div key="gate" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md px-10 z-10 text-center">
            <h2 className="text-red-600 font-black text-3xl mb-2 tracking-tight">Hi Fawziiyahhhh,</h2>
            <p className="text-red-400/80 mb-10 italic text-sm font-medium">What is your partner’s favourite name to call you?</p>
            
            <div className="relative mb-12 group">
              <input 
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="The secret word..."
                className={`w-full bg-white/50 backdrop-blur-sm border-2 ${isError ? 'border-red-500' : 'border-red-100'} rounded-2xl py-4 text-center text-red-600 focus:outline-none focus:border-red-500 transition-all text-xl tracking-widest font-bold placeholder:text-red-200`}
              />
            </div>

            <button 
              onClick={handleVerify}
              disabled={isProcessing}
              className="group relative px-12 py-4 overflow-hidden rounded-full bg-red-600 text-white transition-all shadow-lg shadow-red-200"
            >
              <div className="absolute inset-0 bg-red-500 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 font-black tracking-[0.2em] text-xs">
                {isProcessing ? <Loader2 className="animate-spin mx-auto" size={18} /> : "OPEN MY HEART"}
              </span>
            </button>
            
            <AnimatePresence>
              {isError && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-[11px] mt-6 uppercase tracking-widest font-black">
                  That's not it, baby... try again 🥺
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* 3. THE BRIGHT ENVELOPE */}
        {stage === 'envelope' && (
          <motion.div 
            key="env" 
            initial={{ scale: 0.5, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            className="flex flex-col items-center cursor-pointer" 
            onClick={() => setStage('message')}
          >
            <div className="relative text-red-600 drop-shadow-2xl">
              <Mail size={220} strokeWidth={1} fill="white" className="rounded-lg shadow-xl shadow-rose-200" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                  <Heart size={32} className="text-white fill-white animate-pulse" />
                </div>
              </div>
            </div>
            <p className="mt-10 text-red-500 text-[11px] tracking-[0.6em] uppercase font-black animate-pulse">Tap to read</p>
          </motion.div>
        )}

        {/* 4. THE MESSAGE (Soft Cream/Pink Stationery) */}
        {stage === 'message' && (
          <motion.div key="msg" initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-xl px-6 my-10 z-30">
            <div className="bg-[#FFFDFB] p-10 md:p-16 rounded-3xl shadow-2xl border border-red-50 text-gray-800 relative leading-relaxed overflow-hidden">
              {/* WATERMARK */}
              <div className="absolute -top-10 -right-10 opacity-5 pointer-events-none">
                <Heart size={300} fill="#FF0000" />
              </div>
              
              <h1 className="text-3xl font-black mb-10 text-red-600 border-b-2 border-red-50 pb-6">Hiii dadddyyy,</h1>
              
              <div className="space-y-8 text-base md:text-lg font-medium text-gray-700">
                <p>I could barely think of the words to say to you today!(smh🤦‍♀️) but I’ll try cos anything for my biggest baby😉and I hope as you read this you feel a bit of my love with every words.</p>
                
                <p className="text-red-600 font-black text-xl italic border-l-4 border-red-500 pl-6 py-4 bg-red-50/50">To the one who walks through my heart like he owns it, <span className="uppercase tracking-tighter underline decoration-red-200 decoration-4">Happy valentines my babyyyyyyyyy💗</span></p>
                
                <p>I haven’t been the nicest to you and I always wonder why you stick like glue! I’m grateful for the love you always shower on me! You’ve been super supportive over the years and life has been soo easy with you my baby!!</p>
                
                <p>I always said I wanted a particular type of man... But looking back at it now, it’s either I didn’t know my type or my type has changed since meeting you because I would always choose you over and over and I’m glad you know that like mad 🤣</p>
                
                <p>I hope and pray life treats you as good as you treat me and I can’t wait for our lives to get better and soo beautiful!</p>
                
                <p>My Fawziiyahhhh, I’m so short of words walahi... but I love you so so much you <span className="text-red-600 font-black tracking-tight uppercase underline decoration-red-200 underline-offset-8">Big Daddy❤️</span> and thank you, so so so much! muahhhh</p>
              </div>

              <div className="mt-16 pt-10 border-t-2 border-red-50">
                <p className="text-2xl font-black text-red-600 drop-shadow-sm">Love, your Mama girl, sexy baby girl❤️</p>
              </div>
            </div>

            <button onClick={() => setStage('gate')} className="mt-12 block mx-auto text-[10px] text-red-400 tracking-[0.5em] hover:text-red-600 uppercase transition-colors font-black"><RefreshCw size={14} className="inline mr-2"/> Re-read Letter</button>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}