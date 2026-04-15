import { Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface AnalyzeWithAIButtonProps {
  onClick: () => void;
}

export function AnalyzeWithAIButton({ onClick }: AnalyzeWithAIButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className="flex items-center gap-2 px-4 py-2.5 rounded-full text-white text-[13px] font-medium transition-all relative overflow-hidden group"
      style={{
        background: "linear-gradient(135deg, rgba(13,192,212,0.15) 0%, rgba(7,200,129,0.15) 100%)",
        border: "1px solid rgba(13,192,212,0.4)",
      }}
    >
      {/* Shimmer effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

      <Sparkles size={15} className="text-[#0DC0D4] relative z-10" />
      <span className="relative z-10 bg-gradient-to-r from-[#0DC0D4] to-[#07c881] bg-clip-text text-transparent font-semibold">
        Analyze with AI
      </span>
    </motion.button>
  );
}
