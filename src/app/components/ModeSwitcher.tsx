import { useState } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "./ThemeContext";
import svgPaths from "../../imports/svg-0hkkvg107c";

interface ModeSwitcherProps {
  mode: "hyperion" | "agent";
  onSwitch: (mode: "hyperion" | "agent") => void;
  isTransitioning?: boolean;
}

export function ModeSwitcher({ mode, onSwitch, isTransitioning }: ModeSwitcherProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { isDark } = useTheme();

  const otherMode = mode === "hyperion" ? "agent" : "hyperion";

  // Hyperion mode is always dark — only agent mode can be light
  const isLightContext = !isDark && mode === "agent";

  return (
    <div
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={cn(
          "flex items-center rounded-full backdrop-blur-xl shadow-lg transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
          isLightContext
            ? "shadow-[0_2px_12px_rgba(0,0,0,0.08)]"
            : "shadow-[0_2px_12px_rgba(0,0,0,0.3)]"
        )}
        style={{
          background: isLightContext
            ? "linear-gradient(135deg, rgba(255,255,255,0.92) 0%, rgba(237,243,245,0.95) 100%)"
            : mode === "hyperion"
              ? "linear-gradient(135deg, rgba(4,18,51,0.85) 0%, rgba(13,192,212,0.1) 100%)"
              : "linear-gradient(135deg, rgba(15,26,32,0.85) 0%, rgba(7,200,129,0.1) 100%)",
          border: isLightContext
            ? "1px solid rgba(0,0,0,0.08)"
            : "1px solid rgba(13,192,212,0.25)",
          padding: "3px",
          gap: isHovered ? "2px" : "0px",
        }}
      >
        {/* Hyperion button */}
        <button
          onClick={() => { if (!isTransitioning) { onSwitch("hyperion"); setIsHovered(false); } }}
          disabled={isTransitioning}
          className={cn(
            "relative flex items-center rounded-full overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
            isHovered
              ? "gap-1.5 px-3 py-1.5"
              : mode === "hyperion" ? "w-0 p-0 opacity-0" : "p-2",
            mode === "hyperion"
              ? isLightContext ? "text-[#00171F]" : "text-white"
              : isLightContext ? "text-[#00171F]/40 hover:text-[#00171F]/70" : "text-white/50 hover:text-white/80"
          )}
          style={{
            width: !isHovered && mode !== "hyperion" ? 32 : undefined,
            height: !isHovered && mode !== "hyperion" ? 32 : undefined,
          }}
        >
          {mode === "hyperion" && isHovered && (
            <div
              className="absolute inset-0 rounded-full transition-opacity duration-200"
              style={{
                background: isLightContext
                  ? "linear-gradient(135deg, rgba(0,161,225,0.08) 0%, rgba(7,200,129,0.06) 100%)"
                  : "linear-gradient(135deg, rgba(13,192,212,0.15) 0%, rgba(7,200,129,0.15) 100%)",
                border: isLightContext
                  ? "1px solid rgba(0,161,225,0.15)"
                  : "1px solid rgba(13,192,212,0.3)",
              }}
            />
          )}
          <div className={cn(
            "absolute inset-0 bg-gradient-to-r from-transparent to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700 pointer-events-none rounded-full",
            isLightContext ? "via-black/[0.03]" : "via-white/10"
          )} />
          <svg viewBox="0 0 62.6441 60.6358" className={cn("relative z-10 shrink-0 transition-all duration-300", isHovered ? "w-[12px] h-[12px]" : "w-[14px] h-[14px]")} fill="none">
            <path clipRule="evenodd" d={svgPaths.pfbfa80} fill="currentColor" fillRule="evenodd" />
          </svg>
          <span className={cn(
            "relative z-10 text-[11px] font-medium whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
            isHovered ? "w-auto opacity-100" : "w-0 opacity-0 overflow-hidden"
          )}>
            Hyperion
          </span>
        </button>

        {/* Agent button */}
        <button
          onClick={() => { if (!isTransitioning) { onSwitch("agent"); setIsHovered(false); } }}
          disabled={isTransitioning}
          className={cn(
            "relative flex items-center rounded-full overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
            isHovered
              ? "gap-1.5 px-3 py-1.5"
              : mode === "agent" ? "w-0 p-0 opacity-0" : "p-2",
            mode === "agent"
              ? isLightContext ? "text-[#00171F]" : "text-white"
              : isLightContext ? "text-[#00171F]/40 hover:text-[#00171F]/70" : "text-white/50 hover:text-white/80"
          )}
          style={{
            width: !isHovered && mode !== "agent" ? 32 : undefined,
            height: !isHovered && mode !== "agent" ? 32 : undefined,
          }}
        >
          {mode === "agent" && isHovered && (
            <div
              className="absolute inset-0 rounded-full transition-opacity duration-200"
              style={{
                background: isLightContext
                  ? "linear-gradient(135deg, rgba(0,161,225,0.1) 0%, rgba(7,200,129,0.06) 100%)"
                  : "linear-gradient(135deg, rgba(13,192,212,0.2) 0%, rgba(7,200,129,0.15) 100%)",
                border: isLightContext
                  ? "1px solid rgba(0,161,225,0.15)"
                  : "1px solid rgba(13,192,212,0.35)",
              }}
            />
          )}
          <div className={cn(
            "absolute inset-0 bg-gradient-to-r from-transparent to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700 pointer-events-none rounded-full",
            isLightContext ? "via-black/[0.03]" : "via-white/10"
          )} />
          <Sparkles size={isHovered ? 12 : 14} className="relative z-10 shrink-0 transition-all duration-300" />
          <span className={cn(
            "relative z-10 text-[11px] font-medium whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
            isHovered ? "w-auto opacity-100" : "w-0 opacity-0 overflow-hidden"
          )}>
            Agent
          </span>
        </button>
      </div>
    </div>
  );
}
