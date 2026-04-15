import { useState, useRef, useEffect, useMemo } from "react";
import { Search, X, Clock, Anchor, Droplets, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Session } from "../data/mockData";
import { cn } from "../../lib/utils";
import { useTheme } from "./ThemeContext";

interface SearchSessionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: Session[];
  onSelectSession: (id: string) => void;
}

export function SearchSessionsModal({
  isOpen,
  onClose,
  sessions,
  onSelectSession,
}: SearchSessionsModalProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { isDark } = useTheme();

  // Reset on open
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActiveIndex(0);
      // small delay so the element is rendered
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  const filtered = useMemo(() => {
    if (!query.trim()) return sessions;
    const q = query.toLowerCase();
    return sessions.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.preview.toLowerCase().includes(q)
    );
  }, [query, sessions]);

  // Clamp active index
  useEffect(() => {
    if (activeIndex >= filtered.length) {
      setActiveIndex(Math.max(0, filtered.length - 1));
    }
  }, [filtered.length, activeIndex]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      onSelectSession(filtered[activeIndex].id);
      onClose();
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  const isMaritime = (title: string) =>
    /vessel|ais|fleet|spoof/i.test(title);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center font-['Inter',sans-serif]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-[#00171F]/25 backdrop-blur-[2px]"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(
              "relative w-full max-w-[520px] mx-4 rounded-2xl shadow-[0_16px_64px_rgba(0,23,31,0.18)] border overflow-hidden",
              isDark ? "bg-[#1a2830] border-white/10" : "bg-white border-black/8"
            )}
            onKeyDown={handleKeyDown}
          >
            {/* Search input */}
            <div className={cn("flex items-center gap-3 px-5 py-4 border-b", isDark ? "border-white/8" : "border-black/6")}>
              <Search size={18} strokeWidth={2} className={isDark ? "text-white/50 shrink-0" : "text-[#2C294F]/50 shrink-0"} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActiveIndex(0); }}
                placeholder="Search sessions by name or content..."
                className={cn(
                  "flex-1 text-[15px] bg-transparent outline-none tracking-[-0.2px]",
                  isDark ? "text-[#e0e8ec] placeholder:text-white/30" : "text-[#00171F] placeholder:text-[#00171F]/30"
                )}
              />
              {query && (
                <button
                  onClick={() => { setQuery(""); inputRef.current?.focus(); }}
                  className={cn("p-1 rounded-md transition-colors", isDark ? "hover:bg-white/10 text-white/30" : "hover:bg-black/5 text-[#00171F]/30")}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Results */}
            <div className="max-h-[340px] overflow-y-auto overscroll-contain">
              {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 px-5">
                  <Search size={28} className={isDark ? "text-white/12 mb-3" : "text-[#00171F]/12 mb-3"} />
                  <p className={cn("text-[14px] font-medium tracking-[-0.1px]", isDark ? "text-white/35" : "text-[#00171F]/35")}>
                    No sessions found
                  </p>
                  <p className={cn("text-[12px] mt-1", isDark ? "text-white/25" : "text-[#00171F]/25")}>
                    Try a different search term
                  </p>
                </div>
              ) : (
                <div className="py-2 px-2">
                  {!query.trim() && (
                    <p className={cn("text-[11px] font-medium uppercase tracking-[0.5px] px-3 pt-1 pb-2", isDark ? "text-white/30" : "text-[#00171F]/30")}>
                      Recent Sessions
                    </p>
                  )}
                  {filtered.map((session, idx) => {
                    const maritime = isMaritime(session.title);
                    const isActive = idx === activeIndex;

                    return (
                      <button
                        key={session.id}
                        onClick={() => {
                          onSelectSession(session.id);
                          onClose();
                        }}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-left group/item",
                          isDark
                            ? isActive ? "bg-white/8" : "hover:bg-white/5"
                            : isActive ? "bg-[#EDF3F5]" : "hover:bg-[#EDF3F5]/60"
                        )}
                      >
                        {/* Icon */}
                        <div className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                          maritime ? "bg-[#00a4e8]/10" : "bg-[#07c881]/10"
                        )}>
                          {maritime ? (
                            <Anchor size={15} className="text-[#00a4e8]" />
                          ) : (
                            <Droplets size={15} className="text-[#07c881]" />
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <p className={cn(
                            "text-[13.5px] font-medium truncate tracking-[-0.15px] leading-5",
                            isDark
                              ? isActive ? "text-white/90" : "text-white/60"
                              : isActive ? "text-[#00171F]" : "text-[#00171F]/70"
                          )}>
                            {highlightMatch(session.title, query)}
                          </p>
                          <p className={cn("text-[11.5px] truncate leading-4 mt-0.5", isDark ? "text-white/30" : "text-[#00171F]/35")}>
                            {highlightMatch(session.preview, query)}
                          </p>
                        </div>

                        {/* Date + arrow */}
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={cn("text-[10.5px] flex items-center gap-1", isDark ? "text-white/25" : "text-[#00171F]/25")}>
                            <Clock size={10} />
                            {session.date}
                          </span>
                          <ArrowRight
                            size={13}
                            className={cn(
                              "transition-all",
                              isActive
                                ? cn("opacity-100 translate-x-0", isDark ? "text-white/30" : "text-[#00171F]/30")
                                : "opacity-0 -translate-x-1"
                            )}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer hint */}
            {/* removed */}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// Highlight matching substring
function highlightMatch(text: string, query: string) {
  if (!query.trim()) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span className="text-[#00A1E1] font-semibold">
        {text.slice(idx, idx + query.length)}
      </span>
      {text.slice(idx + query.length)}
    </>
  );
}