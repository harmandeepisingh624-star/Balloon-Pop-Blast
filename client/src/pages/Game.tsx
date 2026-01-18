import { useEffect, useRef, useState, useCallback } from "react";
import { useLocation } from "wouter";
import { CloudBackground } from "@/components/CloudBackground";
import { Balloon, type BalloonType } from "@/components/Balloon";
import { PopEffect } from "@/components/PopEffect";
import { useGameSounds } from "@/hooks/use-sound";
import { Heart, Clock } from "lucide-react";
import { motion } from "framer-motion";

// Game Constants
const INITIAL_LIVES = 3;
const GAME_DURATION = 60; // seconds
const SPAWN_RATE = 800; // ms

interface ActiveBalloon {
  id: string;
  type: BalloonType;
  x: number;
  speed: number;
}

interface Effect {
  id: number;
  x: number;
  y: number;
  text: string;
  type: "good" | "bad";
}

export default function Game() {
  const [, setLocation] = useLocation();
  const { playPop, playGameOver } = useGameSounds();
  
  // Game State
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(INITIAL_LIVES);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [isPlaying, setIsPlaying] = useState(true);
  
  // Entities
  const [balloons, setBalloons] = useState<ActiveBalloon[]>([]);
  const [effects, setEffects] = useState<Effect[]>([]);
  
  // Loop Refs
  const lastSpawnTime = useRef(0);
  const requestRef = useRef<number>();
  const gameStartTime = useRef(Date.now());
  const scoreRef = useRef(0); // For referencing in closure

  // Sync score ref
  useEffect(() => { scoreRef.current = score; }, [score]);

  // Game Loop
  const gameLoop = useCallback((timestamp: number) => {
    if (!isPlaying) return;

    // Timer Logic
    const elapsed = Math.floor((Date.now() - gameStartTime.current) / 1000);
    const remaining = Math.max(0, GAME_DURATION - elapsed);
    
    // We update time state only if it changed to avoid re-renders
    setTimeLeft(prev => {
      if (prev !== remaining) return remaining;
      return prev;
    });

    if (remaining <= 0) {
      endGame(scoreRef.current, "Time's Up!");
      return;
    }

    // Spawn Logic
    if (timestamp - lastSpawnTime.current > SPAWN_RATE) {
      spawnBalloon();
      lastSpawnTime.current = timestamp;
    }

    requestRef.current = requestAnimationFrame(gameLoop);
  }, [isPlaying]);

  // Start Loop
  useEffect(() => {
    requestRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameLoop]);

  // Helper: Spawn Balloon
  const spawnBalloon = () => {
    const id = Math.random().toString(36).substr(2, 9);
    const x = Math.random() * 80 + 10; // Keep within 10%-90% width
    
    // Determine type based on probability
    const rand = Math.random();
    let type: BalloonType = "red";
    let speed = 4; // seconds to cross screen

    if (rand > 0.95) { type = "clock"; speed = 3; }
    else if (rand > 0.85) { type = "gold"; speed = 2.5; }
    else if (rand > 0.70) { type = "black"; speed = 3.5; }
    else if (rand > 0.45) { type = "blue"; speed = 3.5; }

    setBalloons(prev => [...prev, { id, type, x, speed }]);
  };

  // Interaction Handlers
  const handlePop = (id: string, type: BalloonType) => {
    // Find balloon location for effect (approximate since we don't track Y in React state perfectly)
    // In a real canvas game we'd know exactly. Here we fake the Y based on assumption user tapped it.
    // We'll get coordinates from the click event in the Balloon component if needed, 
    // but for now let's just center effect or pass coords up. 
    // Simplified: Balloon component handles the click event details.

    // Remove balloon
    setBalloons(prev => prev.filter(b => b.id !== id));
    playPop();

    // Logic
    let points = 0;
    let timeBonus = 0;
    let lifePenalty = 0;

    switch (type) {
      case "red": points = 10; break;
      case "blue": points = 20; break;
      case "gold": points = 50; break;
      case "clock": timeBonus = 10; break;
      case "black": lifePenalty = 1; break;
    }

    if (lifePenalty > 0) {
      setLives(l => {
        const newLives = l - lifePenalty;
        if (newLives <= 0) endGame(scoreRef.current, "Game Over!");
        return newLives;
      });
      addEffect(`-${lifePenalty} ❤️`, "bad");
    } else if (timeBonus > 0) {
      gameStartTime.current += (timeBonus * 1000); // Add time by pushing start time back
      addEffect(`+${timeBonus}s`, "good");
    } else {
      setScore(s => s + points);
      addEffect(`+${points}`, "good");
    }
  };

  const handleMiss = (id: string, type: BalloonType) => {
    setBalloons(prev => prev.filter(b => b.id !== id));
    
    // Only penalize missing regular balloons? Or just black ones are safe to miss?
    // User requirement: "Missing a balloon reduces one life."
    // Assuming we DON'T lose life for missing black balloons (bombs).
    if (type !== "black") {
      setLives(l => {
        const newLives = l - 1;
        if (newLives <= 0) endGame(scoreRef.current, "Game Over!");
        return newLives;
      });
    }
  };

  const addEffect = (text: string, type: "good" | "bad") => {
    // Since we don't have exact coordinates from the child without complex prop drilling, 
    // we'll randomise slightly around center-ish or where touch likely happened
    // This is a simplification for the React DOM approach.
    // A better way: Balloon calls onPop with its ref's rect. 
    // For now, center screen pop for simplicity or random X.
    const x = window.innerWidth / 2 + (Math.random() * 100 - 50);
    const y = window.innerHeight / 2 + (Math.random() * 100 - 50);
    
    const id = Date.now();
    setEffects(prev => [...prev, { id, x, y, text, type }]);
    
    // Cleanup effect
    setTimeout(() => {
      setEffects(prev => prev.filter(e => e.id !== id));
    }, 1000);
  };

  const endGame = (finalScore: number, reason: string) => {
    setIsPlaying(false);
    playGameOver();
    // Use replace to avoid back button loop
    setLocation(`/game-over?score=${finalScore}&reason=${encodeURIComponent(reason)}`);
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-sky-200 select-none">
      <CloudBackground />

      {/* HUD */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start z-30 pointer-events-none">
        {/* Score */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-4 py-2 border-b-4 border-gray-200 shadow-sm">
          <p className="text-xs font-bold text-gray-500 uppercase">Score</p>
          <p className="text-3xl font-display font-bold text-blue-600">{score}</p>
        </div>

        {/* Timer */}
        <div className={`
          flex flex-col items-center bg-white/80 backdrop-blur-sm rounded-2xl px-4 py-2 border-b-4 shadow-sm
          ${timeLeft <= 10 ? 'border-red-200 animate-pulse' : 'border-gray-200'}
        `}>
          <Clock className={`w-5 h-5 ${timeLeft <= 10 ? 'text-red-500' : 'text-purple-500'}`} />
          <p className={`text-2xl font-display font-bold ${timeLeft <= 10 ? 'text-red-600' : 'text-gray-700'}`}>
            {timeLeft}s
          </p>
        </div>

        {/* Lives */}
        <div className="flex gap-1 bg-white/80 backdrop-blur-sm rounded-2xl px-3 py-2 border-b-4 border-gray-200 shadow-sm">
          {[...Array(INITIAL_LIVES)].map((_, i) => (
            <Heart 
              key={i} 
              className={`w-6 h-6 transition-all ${i < lives ? "fill-red-500 text-red-600" : "fill-gray-300 text-gray-300"}`} 
            />
          ))}
        </div>
      </div>

      {/* Game Area */}
      <div className="absolute inset-0 z-20">
        {balloons.map(b => (
          <Balloon 
            key={b.id} 
            {...b} 
            onPop={handlePop} 
            onMiss={handleMiss} 
          />
        ))}
      </div>

      {/* Effects Layer */}
      {effects.map(e => (
        <PopEffect key={e.id} {...e} />
      ))}
    </div>
  );
}
