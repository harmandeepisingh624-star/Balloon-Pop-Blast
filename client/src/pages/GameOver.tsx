import { Link, useLocation } from "wouter";
import { useEffect } from "react";
import { useSubmitScore } from "@/hooks/use-scores";
import { CloudBackground } from "@/components/CloudBackground";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { RotateCcw, Home, Trophy } from "lucide-react";

export default function GameOver() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const score = parseInt(searchParams.get("score") || "0");
  const reason = searchParams.get("reason") || "Game Over";

  const { mutate: submitScore } = useSubmitScore();

  useEffect(() => {
    // Save to local
    const currentBest = parseInt(localStorage.getItem("best-score") || "0");
    if (score > currentBest) {
      localStorage.setItem("best-score", score.toString());
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    // Save to backend
    submitScore({ score, playerName: "Kid Player" });
  }, [score, submitScore]);

  const bestScore = Math.max(score, parseInt(localStorage.getItem("best-score") || "0"));

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4">
      <CloudBackground />

      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="z-10 w-full max-w-md bg-white/90 backdrop-blur-md rounded-[2rem] shadow-2xl p-8 text-center border-4 border-white"
      >
        <h2 className="text-3xl font-display font-bold text-gray-500 mb-2">{reason}</h2>
        <h1 className="text-6xl font-display font-bold text-blue-600 mb-8 drop-shadow-sm">{score} pts</h1>

        {score >= bestScore && score > 0 && (
          <div className="mb-8 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full inline-flex items-center gap-2 border border-yellow-200 animate-bounce">
            <Trophy className="w-5 h-5 fill-current" />
            <span className="font-bold">New High Score!</span>
          </div>
        )}

        <div className="flex flex-col gap-4">
          <Link href="/game" className="w-full group">
            <button className="w-full bg-green-500 hover:bg-green-400 text-white font-display text-2xl py-4 rounded-2xl border-b-4 border-green-700 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-3 shadow-lg">
              <RotateCcw className="w-6 h-6" />
              Play Again
            </button>
          </Link>

          <Link href="/" className="w-full">
            <button className="w-full bg-orange-400 hover:bg-orange-300 text-white font-display text-xl py-4 rounded-2xl border-b-4 border-orange-600 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-3 shadow-lg">
              <Home className="w-6 h-6" />
              Main Menu
            </button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
