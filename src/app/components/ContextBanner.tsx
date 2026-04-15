import { useState } from "react";
import { MapPin, ChevronDown, ChevronUp, Layers } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { useTheme } from "./ThemeContext";
import type { HyperionContext } from "../types/hyperionContext";
import { contextToSummary } from "../utils/contextToPrompt";

interface ContextBannerProps {
  hyperionContext: HyperionContext;
}

export function ContextBanner({ hyperionContext }: ContextBannerProps) {
  const { isDark } = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);

  const summary = contextToSummary(hyperionContext);
  const layers: string[] = [];
  if (hyperionContext.activeLayers.wells) layers.push("Wells");
  if (hyperionContext.activeLayers.rigs) layers.push("Rigs");
  if (hyperionContext.activeLayers.fracCrews) layers.push("Frac Crews");

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className={cn(
        "rounded-xl border mb-3 overflow-hidden",
        isDark
          ? "bg-[#0DC0D4]/5 border-[#0DC0D4]/15"
          : "bg-[#0DC0D4]/[0.04] border-[#0DC0D4]/10"
      )}
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-left"
      >
        <div className="w-6 h-6 rounded-md bg-[#0DC0D4]/15 flex items-center justify-center shrink-0">
          <MapPin size={12} className="text-[#0DC0D4]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className={cn("text-[11px] font-medium", isDark ? "text-[#0DC0D4]/80" : "text-[#0DC0D4]")}>
            Imported from Hyperion
          </p>
          <p className={cn("text-[10px] truncate", isDark ? "text-white/30" : "text-[#00171F]/30")}>
            {summary}
          </p>
        </div>
        {isExpanded ? (
          <ChevronUp size={12} className={isDark ? "text-white/25" : "text-[#00171F]/25"} />
        ) : (
          <ChevronDown size={12} className={isDark ? "text-white/25" : "text-[#00171F]/25"} />
        )}
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className={cn("px-3.5 pb-3 pt-1 space-y-2", isDark ? "border-t border-white/5" : "border-t border-[#0DC0D4]/8")}>
              {/* Region */}
              {hyperionContext.regionFilter.region !== "All" && (
                <div className="flex items-center gap-2">
                  <span className={cn("text-[10px] font-medium uppercase tracking-wider w-14 shrink-0", isDark ? "text-white/25" : "text-[#00171F]/25")}>Region</span>
                  <div className="flex flex-wrap gap-1">
                    <span className={cn("px-2 py-0.5 rounded text-[10px] font-medium", isDark ? "bg-white/8 text-white/60" : "bg-[#00171F]/5 text-[#00171F]/60")}>
                      {hyperionContext.regionFilter.region}
                    </span>
                    {hyperionContext.regionFilter.subRegions.map(s => (
                      <span key={s} className={cn("px-2 py-0.5 rounded text-[10px]", isDark ? "bg-white/5 text-white/40" : "bg-[#00171F]/[0.03] text-[#00171F]/40")}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Layers */}
              <div className="flex items-center gap-2">
                <span className={cn("text-[10px] font-medium uppercase tracking-wider w-14 shrink-0", isDark ? "text-white/25" : "text-[#00171F]/25")}>Layers</span>
                <div className="flex items-center gap-1.5">
                  <Layers size={10} className={isDark ? "text-white/25" : "text-[#00171F]/25"} />
                  <span className={cn("text-[10px]", isDark ? "text-white/40" : "text-[#00171F]/40")}>
                    {layers.join(", ") || "None"}
                  </span>
                </div>
              </div>

              {/* Counts */}
              {hyperionContext.layerCounts && (
                <div className="flex gap-3">
                  {layers.includes("Wells") && (
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-[#51f56f]" />
                      <span className={cn("text-[9px]", isDark ? "text-white/30" : "text-[#00171F]/30")}>{hyperionContext.layerCounts.wells.toLocaleString()} wells</span>
                    </div>
                  )}
                  {layers.includes("Rigs") && (
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-sm bg-[#4274e8]" />
                      <span className={cn("text-[9px]", isDark ? "text-white/30" : "text-[#00171F]/30")}>{hyperionContext.layerCounts.rigs.toLocaleString()} rigs</span>
                    </div>
                  )}
                  {layers.includes("Frac Crews") && (
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rotate-45 bg-[#874bb8]" />
                      <span className={cn("text-[9px]", isDark ? "text-white/30" : "text-[#00171F]/30")}>{hyperionContext.layerCounts.fracCrews.toLocaleString()} frac crews</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
