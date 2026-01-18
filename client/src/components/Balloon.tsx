import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export type BalloonType = "red" | "blue" | "gold" | "black" | "clock";

interface BalloonProps {
  id: string;
  type: BalloonType;
  x: number; // percentage 0-100
  speed: number; // duration in seconds
  onPop: (id: string, type: BalloonType) => void;
  onMiss: (id: string, type: BalloonType) => void;
}

const BALLOON_STYLES = {
  red: { color: "bg-red-500", shadow: "shadow-red-500/50", points: "+10" },
  blue: { color: "bg-blue-500", shadow: "shadow-blue-500/50", points: "+20" },
  gold: { color: "bg-yellow-400", shadow: "shadow-yellow-400/50", points: "+50" },
  black: { color: "bg-gray-900", shadow: "shadow-gray-900/50", points: "☠️" },
  clock: { color: "bg-purple-500", shadow: "shadow-purple-500/50", points: "+10s" },
};

export function Balloon({ id, type, x, speed, onPop, onMiss }: BalloonProps) {
  const [popped, setPopped] = useState(false);
  const style = BALLOON_STYLES[type];

  const handlePop = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation(); // Prevent hitting elements behind
    if (popped) return;
    setPopped(true);
    onPop(id, type);
  };

  return (
    <AnimatePresence>
      {!popped && (
        <motion.div
          initial={{ bottom: "-150px", left: `${x}%` }}
          animate={{ bottom: "120%" }}
          transition={{ duration: speed, ease: "linear" }}
          onAnimationComplete={() => onMiss(id, type)}
          className="absolute cursor-pointer touch-none select-none z-20 w-24 h-32 md:w-28 md:h-36"
          onClick={handlePop}
          onTouchStart={handlePop}
        >
          {/* Balloon String */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-12 bg-white/60 origin-top animate-wiggle" />

          {/* Balloon Body */}
          <div 
            className={`
              relative w-full h-full rounded-[50%_50%_50%_50%_/_40%_40%_60%_60%]
              ${style.color} ${style.shadow} shadow-xl
              flex items-center justify-center
              border-b-4 border-black/10
              active:scale-95 transition-transform
            `}
          >
            {/* Shine/Reflection */}
            <div className="absolute top-4 left-4 w-4 h-8 bg-white/30 rounded-full rotate-[-15deg]" />
            <div className="absolute top-3 left-7 w-2 h-2 bg-white/30 rounded-full" />

            {/* Icon/Symbol inside */}
            <span className="text-3xl font-bold text-white/90 drop-shadow-md font-display">
              {type === 'clock' && '⏰'}
              {type === 'black' && '💣'}
              {type === 'gold' && '★'}
            </span>
          </div>

          {/* Knot */}
          <div className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-2 ${style.color} rounded-sm`} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
