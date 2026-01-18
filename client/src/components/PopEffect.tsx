import { motion } from "framer-motion";

interface PopEffectProps {
  x: number;
  y: number;
  text: string;
  type: "good" | "bad";
}

export function PopEffect({ x, y, text, type }: PopEffectProps) {
  return (
    <motion.div
      initial={{ opacity: 1, scale: 0.5, y: y, x: x }}
      animate={{ opacity: 0, scale: 1.5, y: y - 100 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`
        fixed pointer-events-none z-50 font-bold text-4xl font-display
        ${type === "good" ? "text-yellow-400 drop-shadow-[0_2px_0_rgba(0,0,0,0.2)]" : "text-red-500"}
        stroke-black stroke-2
      `}
      style={{ 
        textShadow: '2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000' 
      }}
    >
      {text}
    </motion.div>
  );
}
