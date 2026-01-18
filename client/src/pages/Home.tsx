import { Link } from "wouter";
import { CloudBackground } from "@/components/CloudBackground";
import { Play, Volume2, VolumeX, Trophy } from "lucide-react";
import { useGameSounds } from "@/hooks/use-sound";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const { isMuted, toggleSound } = useGameSounds();
  const [bestScore, setBestScore] = useState<number>(0);

  useEffect(() => {
    const stored = localStorage.getItem("best-score");
    if (stored) setBestScore(parseInt(stored));
  }, []);

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4 overflow-hidden">
      <CloudBackground />
      
      {/* Title */}
      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
        className="z-10 text-center mb-12"
      >
        <h1 className="text-5xl md:text-7xl font-display text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)] stroke-black"
            style={{ textShadow: '4px 4px 0 #3b82f6, -2px -2px 0 #3b82f6' }}>
          Super
        </h1>
        <h1 className="text-6xl md:text-8xl font-display text-primary mt-2 drop-shadow-lg"
            style={{ textShadow: '4px 4px 0 #ea580c, -2px -2px 0 #ea580c' }}>
          Balloon Pop
        </h1>
      </motion.div>

      {/* Main Actions */}
      <div className="z-10 flex flex-col items-center gap-6 w-full max-w-sm">
        <Link href="/game" className="w-full group">
          <button className="w-full relative bg-green-500 hover:bg-green-400 text-white font-display text-4xl py-6 rounded-3xl border-b-8 border-green-700 active:border-b-0 active:translate-y-2 transition-all shadow-xl group-hover:shadow-2xl group-hover:scale-105 flex items-center justify-center gap-4">
            <Play className="w-10 h-10 fill-current" />
            PLAY NOW
          </button>
        </Link>

        <div className="flex gap-4 w-full">
          {/* Sound Toggle */}
          <button 
            onClick={toggleSound}
            className="flex-1 bg-blue-500 hover:bg-blue-400 text-white rounded-2xl p-4 border-b-4 border-blue-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center"
          >
            {isMuted ? <VolumeX className="w-8 h-8" /> : <Volume2 className="w-8 h-8" />}
          </button>

          {/* High Score Badge */}
          <div className="flex-1 bg-white/90 backdrop-blur-sm rounded-2xl p-4 border-b-4 border-gray-200 flex flex-col items-center justify-center shadow-md">
            <div className="flex items-center gap-2 text-yellow-500 mb-1">
              <Trophy className="w-5 h-5 fill-current" />
              <span className="font-bold text-sm uppercase tracking-wide text-gray-500">Best</span>
            </div>
            <span className="text-3xl font-display font-bold text-gray-800">{bestScore}</span>
          </div>
        </div>
      </div>
      
      {/* Decorative Balloons */}
      <motion.div 
        animate={{ y: [-10, 10, -10] }} 
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute bottom-10 left-10 w-20 h-24 bg-red-500 rounded-[50%] opacity-80 blur-[2px] z-0" 
      />
      <motion.div 
        animate={{ y: [10, -10, 10] }} 
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute top-20 right-10 w-16 h-20 bg-yellow-400 rounded-[50%] opacity-80 blur-[2px] z-0" 
      />
    </div>
  );
}
