import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  TrendingUp,
  Layers,
  Activity,
  DollarSign,
  Hammer,
  ArrowRight,
  ShieldAlert,
  EyeOff,
  Ship,
  Scale,
  Calendar,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronRight,
  MessageCircle,
  TrendingUp as TrendingUpIcon,
} from "lucide-react";
import { promptCategories, PromptCategory } from "../data/mockData";
import { motion, AnimatePresence } from "motion/react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/utils";
import svgPaths from "../../imports/svg-0hkkvg107c";
import thumbsUpSvg from "../../imports/svg-84taokzcly";
import { PromptSchedulerModal, ScheduledPrompt } from "./PromptSchedulerModal";
import { LiquidGlassOrb } from "./LiquidGlassOrb";
import { useTheme } from "./ThemeContext";

interface HomeScreenProps {
  onStartChat: (prompt: string) => void;
  userName?: string;
  onSchedulePrompt: (scheduled: ScheduledPrompt) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp size={20} />,
  Layers: <Layers size={20} />,
  Drill: <Hammer size={20} />,
  Activity: <Activity size={20} />,
  DollarSign: <DollarSign size={20} />,
  ShieldAlert: <ShieldAlert size={20} />,
  EyeOff: <EyeOff size={20} />,
  Ship: <Ship size={20} />,
  Scale: <Scale size={20} />,
};

type DomainFilter = "all" | "ep" | "maritime";

function SynmaxHeroIcon() {
  return (
    <LiquidGlassOrb svgPath={svgPaths.pfbfa80} />
  );
}

function SchedulerButton({ disabled, isDark, onClick }: { disabled: boolean; isDark: boolean; onClick: () => void }) {
  const [showTip, setShowTip] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const [tipPos, setTipPos] = useState({ top: 0, left: 0 });

  return (
    <div className="absolute right-[62px] top-1/2 -translate-y-1/2">
      <button
        ref={btnRef}
        type="button"
        onClick={onClick}
        disabled={disabled}
        onMouseEnter={() => {
          if (btnRef.current) {
            const r = btnRef.current.getBoundingClientRect();
            setTipPos({ top: r.top - 8, left: r.left + r.width / 2 });
          }
          setShowTip(true);
        }}
        onMouseLeave={() => setShowTip(false)}
        className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center transition-all",
          !disabled
            ? isDark
              ? "bg-[#1a2830] border border-white/15 text-[#c0d0d8] shadow-[0px_1px_2px_rgba(0,0,0,0.2)] hover:border-white/30 hover:text-white hover:shadow-[0px_2px_4px_rgba(0,0,0,0.3)] cursor-pointer"
              : "bg-white border border-black/[0.08] text-[#2C294F] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] hover:border-black/30 hover:shadow-[0px_2px_4px_rgba(0,0,0,0.08)] cursor-pointer"
            : isDark
              ? "bg-transparent border border-white/8 text-white/15 cursor-not-allowed"
              : "bg-white border border-black/[0.08] text-[#00171F]/15 cursor-not-allowed"
        )}
      >
        <Calendar size={18} />
      </button>
      {showTip && createPortal(
        <div
          className={cn(
            "fixed z-[9999] px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap pointer-events-none -translate-x-1/2 -translate-y-full shadow-lg",
            isDark ? "bg-[#e0e8ec] text-[#0f1a20]" : "bg-[#2C294F] text-white"
          )}
          style={{ top: tipPos.top, left: tipPos.left }}
        >
          Prompt Scheduler
        </div>,
        document.body
      )}
    </div>
  );
}

export function HomeScreen({ onStartChat, userName = "John", onSchedulePrompt }: HomeScreenProps) {
  const [inputText, setInputText] = useState("");
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [domainFilter, setDomainFilter] = useState<DomainFilter>("all");
  const [isTabsSticky, setIsTabsSticky] = useState(false);
  const tabsSentinelRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const inputContainerRef = useRef<HTMLDivElement>(null);

  // Scheduler state
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);
  const [scheduledPrompts, setScheduledPrompts] = useState<ScheduledPrompt[]>([]);
  const [scheduleConfirmation, setScheduleConfirmation] = useState<string | null>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const sentinel = tabsSentinelRef.current;
    const root = scrollContainerRef.current;
    if (!sentinel || !root) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsTabsSticky(!entry.isIntersecting);
      },
      { root, threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Clear confirmation toast
  useEffect(() => {
    if (scheduleConfirmation) {
      const t = setTimeout(() => setScheduleConfirmation(null), 3000);
      return () => clearTimeout(t);
    }
  }, [scheduleConfirmation]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onStartChat(inputText.trim());
    setInputText("");
  };

  const handleSchedulePrompt = (scheduled: ScheduledPrompt) => {
    setScheduledPrompts(prev => [...prev, scheduled]);
    setScheduleConfirmation(
      `Scheduled "${scheduled.prompt.length > 35 ? scheduled.prompt.slice(0, 35) + '...' : scheduled.prompt}"`
    );
    onSchedulePrompt(scheduled);
    setInputText(""); // Clear input after scheduling
  };

  const handleDeleteScheduled = (id: string) => {
    setScheduledPrompts(prev => prev.filter(s => s.id !== id));
  };

  const handlePromptClick = (prompt: string) => {
    onStartChat(prompt);
  };

  const filteredCategories =
    domainFilter === "all"
      ? promptCategories
      : promptCategories.filter((c) => c.domain === domainFilter);

  // Top 3 prompts
  const topPrompts = [
    "Analyze well performance in Permian Basin",
    "Track vessel movements in Gulf of Mexico",
    "Detect AIS spoofing patterns in Strait of Hormuz"
  ];

  return (
    <div className={cn(
      "flex-1 flex flex-col h-full relative overflow-hidden font-['Inter',sans-serif] transition-colors duration-300",
      isDark ? "bg-[#0f1a20]" : "bg-[#edf3f5]"
    )}>

      {/* Schedule confirmation toast */}
      <AnimatePresence>
        {scheduleConfirmation && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] text-[#07c881] flex items-center gap-1"
          >
            <Check size={12} />
            {scheduleConfirmation}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scheduler Modal */}
      <PromptSchedulerModal
        isOpen={isSchedulerOpen}
        onClose={() => setIsSchedulerOpen(false)}
        scheduledPrompts={scheduledPrompts}
        onSchedule={handleSchedulePrompt}
        onDeleteScheduled={handleDeleteScheduled}
        initialPrompt={inputText}
      />

      {/* Animated gradient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Blob 1 — green/teal, drifts upper-left to center */}
        <motion.div
          animate={{
            x: ["-10%", "5%", "-8%", "3%", "-10%"],
            y: ["-30%", "-20%", "-35%", "-22%", "-30%"],
            scale: [1, 1.15, 0.95, 1.1, 1],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px]"
        >
          <motion.div
            animate={{
              background: [
                "radial-gradient(circle, rgba(154,221,187,0.85) 0%, rgba(98,197,242,0.5) 40%, rgba(98,197,242,0.2) 70%, transparent 85%)",
                "radial-gradient(circle, rgba(98,197,242,0.85) 0%, rgba(7,200,129,0.5) 40%, rgba(7,200,129,0.2) 70%, transparent 85%)",
                "radial-gradient(circle, rgba(46,224,170,0.75) 0%, rgba(100,160,240,0.5) 40%, rgba(100,160,240,0.2) 70%, transparent 85%)",
                "radial-gradient(circle, rgba(154,221,187,0.85) 0%, rgba(98,197,242,0.5) 40%, rgba(98,197,242,0.2) 70%, transparent 85%)",
              ],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full rounded-full blur-[80px]"
          />
        </motion.div>

        {/* Blob 2 — blue/purple, drifts upper-right */}
        <motion.div
          animate={{
            x: ["15%", "-5%", "12%", "-3%", "15%"],
            y: ["-35%", "-25%", "-40%", "-28%", "-35%"],
            scale: [1, 0.9, 1.12, 0.95, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px]"
        >
          <motion.div
            animate={{
              background: [
                "radial-gradient(circle, rgba(98,197,242,0.75) 0%, rgba(130,120,220,0.45) 40%, rgba(130,120,220,0.15) 70%, transparent 85%)",
                "radial-gradient(circle, rgba(46,224,170,0.65) 0%, rgba(0,164,232,0.5) 40%, rgba(0,164,232,0.15) 70%, transparent 85%)",
                "radial-gradient(circle, rgba(160,140,255,0.65) 0%, rgba(98,197,242,0.45) 40%, rgba(98,197,242,0.15) 70%, transparent 85%)",
                "radial-gradient(circle, rgba(98,197,242,0.75) 0%, rgba(130,120,220,0.45) 40%, rgba(130,120,220,0.15) 70%, transparent 85%)",
              ],
            }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full rounded-full blur-[100px]"
          />
        </motion.div>

        {/* Blob 3 — accent green, smaller, wanders center-left */}
        <motion.div
          animate={{
            x: ["-20%", "0%", "-15%", "5%", "-20%"],
            y: ["-20%", "-10%", "-25%", "-15%", "-20%"],
            scale: [0.9, 1.1, 0.85, 1.05, 0.9],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[450px] h-[450px]"
        >
          <motion.div
            animate={{
              background: [
                "radial-gradient(circle, rgba(7,200,129,0.65) 0%, rgba(154,221,187,0.4) 40%, rgba(154,221,187,0.15) 70%, transparent 85%)",
                "radial-gradient(circle, rgba(0,164,232,0.55) 0%, rgba(46,224,170,0.4) 40%, rgba(46,224,170,0.15) 70%, transparent 85%)",
                "radial-gradient(circle, rgba(7,200,129,0.65) 0%, rgba(100,180,255,0.4) 40%, rgba(100,180,255,0.15) 70%, transparent 85%)",
                "radial-gradient(circle, rgba(7,200,129,0.65) 0%, rgba(154,221,187,0.4) 40%, rgba(154,221,187,0.15) 70%, transparent 85%)",
              ],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full rounded-full blur-[70px]"
          />
        </motion.div>

        {/* Glow overlay — soft concentrated light bloom */}
        <motion.div
          animate={{
            opacity: [0.4, 0.6, 0.35, 0.55, 0.4],
            scale: [1, 1.05, 0.98, 1.03, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full"
          style={{
            background: "radial-gradient(ellipse at center, rgba(98,220,200,0.35) 0%, rgba(46,224,170,0.15) 40%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        {/* Glass frost layer */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backdropFilter: "blur(40px) saturate(1.6)",
            WebkitBackdropFilter: "blur(40px) saturate(1.6)",
            background: isDark
              ? "linear-gradient(180deg, rgba(10,20,25,0.15) 0%, rgba(10,20,25,0.4) 100%)"
              : "linear-gradient(180deg, rgba(237,243,245,0.1) 0%, rgba(237,243,245,0.35) 100%)",
          }}
        />
      </div>

      {/* White circle overlay */}
      <motion.div
        initial={{ opacity: isDark ? 0.04 : 0.3, scale: 1, y: 0 }}
        animate={{
          scale: [1, 1.08, 1, 0.96, 1],
          y: [0, -12, 0, 10, 0],
          opacity: isDark ? [0.04, 0.02, 0.04, 0.04, 0.04] : [0.3, 0.15, 0.3, 0.35, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 -translate-x-1/2 top-[-1192px] w-[1408px] h-[1408px] pointer-events-none origin-center"
        style={{ willChange: "transform, opacity", filter: isDark ? "blur(10px)" : "none" }}
      >
        <svg width="1408" height="1408" viewBox="0 0 1408 1408" fill="none" className="w-full h-full">
          <circle cx="704" cy="704" r="704" fill="white" />
        </svg>
      </motion.div>

      <div className="flex-1 overflow-y-auto relative z-10" ref={scrollContainerRef}>
        {/* Hero section — logo & search (gets scrolled away) */}
        <div className="max-w-[870px] mx-auto px-6 -mt-[26px] flex flex-col items-center">
          {/* Hero Icon */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <SynmaxHeroIcon />
          </motion.div>

          {/* Search Input */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full max-w-[810px] mb-2"
            ref={inputContainerRef}
          >
            <h1 className={cn("text-[28px] font-normal tracking-[-0.5px] text-center mb-5 -mt-[40px]", isDark ? "text-white" : "text-[#2a6070]")}>
              What are you working on?
            </h1>
            <form onSubmit={handleSubmit} className="relative">
              <div
                className={cn(
                  "relative transition-[background-color,box-shadow,border-radius] duration-300",
                  isInputFocused
                    ? cn(
                        "rounded-[30px] overflow-hidden backdrop-blur-xl",
                        isDark
                          ? "bg-[#1a2830]/70 border border-[#0DC0D4] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.3),inset_0px_1px_0px_0px_rgba(255,255,255,0.05)]"
                          : "bg-white/60 border border-[#0DC0D4] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.08),inset_0px_1px_0px_0px_rgba(255,255,255,0.7)]"
                      )
                    : ""
                )}
              >
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Ask about well performance, vessel tracking, spoofing alerts..."
                    className={cn("w-full py-5 pl-6 pr-[120px] focus:outline-none transition-[background-color,color,box-shadow] duration-300 text-[16px] tracking-[-0.31px]", isInputFocused
    ? cn("rounded-full bg-transparent", isDark
        ? "text-[#e0e8ec] placeholder:text-white/25"
        : "text-[#00171F] placeholder:text-[#00171F]/30")
    : cn("rounded-full backdrop-blur-xl", isDark
        ? "bg-[#1a2830]/70 text-[#e0e8ec] placeholder:text-white/25 border border-white/[0.08] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.3),inset_0px_1px_0px_0px_rgba(255,255,255,0.05)]"
        : "bg-white/60 text-[#00171F] placeholder:text-[#00171F]/30 border border-white/50 shadow-[0px_2px_8px_0px_rgba(0,0,0,0.08),inset_0px_1px_0px_0px_rgba(255,255,255,0.7)]"))}
                    onFocus={() => setIsInputFocused(true)}
                    onBlur={(e) => {
                      // Delay blur to allow clicking prompts
                      const container = inputContainerRef.current;
                      if (container && container.contains(e.relatedTarget as Node)) return;
                      setTimeout(() => setIsInputFocused(false), 150);
                    }}
                  />

                  {/* Calendar button — opens scheduler modal */}
                  <SchedulerButton
                    disabled={!inputText.trim()}
                    isDark={isDark}
                    onClick={() => setIsSchedulerOpen(true)}
                  />

                  <button
                    type="submit"
                    disabled={!inputText.trim()}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white transition-opacity"
                    style={{
                      backgroundImage: `url("data:image/svg+xml;utf8,<svg viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%25' width='100%25' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(2.2 3.8 -3.8 2.2 7 5.5)'><stop stop-color='rgba(46,224,170,1)' offset='0'/><stop stop-color='rgba(30,169,219,1)' offset='0.55586'/><stop stop-color='rgba(48,129,183,1)' offset='0.7587'/><stop stop-color='rgba(66,90,147,1)' offset='0.96154'/></radialGradient></defs></svg>")`,
                      opacity: !inputText.trim() ? 0.3 : 1,
                      cursor: !inputText.trim() ? 'not-allowed' : 'pointer'
                    }}
                  >
                    <Send size={18} />
                  </button>
                </div>

                {/* Top Prompts dropdown — visible on focus */}
                <AnimatePresence>
                  {isInputFocused && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-[30px] pt-[2px] pb-4">
                        <p className={cn(
                          "text-[13px] font-normal tracking-[-0.25px] mb-[2px]",
                          isDark ? "text-white/40" : "text-[#00171F]/40"
                        )}>
                          Top Prompts
                        </p>
                        <div className="flex flex-col">
                          {topPrompts.map((prompt, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                                handlePromptClick(prompt);
                              }}
                              className={cn(
                                "flex items-center gap-2 py-[5px] px-[6px] rounded-tl-[100px] rounded-bl-[100px] rounded-tr-[120px] text-left transition-colors",
                                isDark
                                  ? "hover:bg-white/5"
                                  : "hover:bg-black/[0.03]"
                              )}
                            >
                              <div className="relative shrink-0 w-[13px] h-[13px]">
                                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6584 11.9271">
                                  <path
                                    d={thumbsUpSvg.p31572a00}
                                    stroke={isDark ? "#ffffff" : "#2c294f"}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.09375"
                                    fill="none"
                                  />
                                </svg>
                              </div>
                              <span className={cn(
                                "font-['Inter',sans-serif] font-normal leading-[19.5px] text-[13px] tracking-[-0.25px] whitespace-nowrap",
                                isDark ? "text-white" : "text-[#2c294f]"
                              )}>
                                {prompt}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Sentinel — placed right before the tabs+cards block */}
        <div ref={tabsSentinelRef} className="h-0 w-full" />

        {/* Tabs + Cards unified block — scrolls up together over hero */}
        <div className="relative mt-5">
          {/* Sticky Domain Filter Tabs — becomes nav header when stuck */}
          <div
            className={cn(
              "sticky top-0 z-20 transition-all duration-300",
              isTabsSticky
                ? isDark
                  ? "bg-[#0f1a20]/90 backdrop-blur-xl shadow-[0_1px_4px_rgba(0,0,0,0.3)] border-b border-white/5"
                  : "bg-[#edf3f5]/90 backdrop-blur-xl shadow-[0_1px_4px_rgba(0,0,0,0.08)] border-b border-black/5"
                : "bg-transparent"
            )}
          >
            <div className={cn(
              "flex items-center transition-all duration-300 px-6",
              isTabsSticky
                ? "max-w-full py-2.5 justify-between"
                : "max-w-[870px] mx-auto pt-[22px] pb-3 justify-center"
            )}>
              {/* Synmax mini logo — only visible when sticky */}
              <motion.div
                initial={false}
                animate={{
                  opacity: isTabsSticky ? 1 : 0,
                  width: isTabsSticky ? "auto" : 0,
                  marginRight: isTabsSticky ? 12 : 0,
                }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden flex items-center shrink-0"
              >
                <svg width="24" height="23" viewBox="0 0 62.6441 60.6358" fill="none">
                  <path clipRule="evenodd" d={svgPaths.pfbfa80} fill="#2C294F" fillRule="evenodd" />
                </svg>
              </motion.div>

              {/* Tab pills */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className={cn(
                  "flex items-center gap-1 rounded-full p-1 transition-all duration-300",
                  isDark
                    ? isTabsSticky ? "bg-[#1a2830]/80 shadow-sm" : "bg-white/10"
                    : isTabsSticky ? "bg-white/80 shadow-sm" : "bg-white/30"
                )}
              >
                {([
                  { key: "all", label: "All Domains" },
                  { key: "ep", label: "E&P Analysis" },
                  { key: "maritime", label: "Maritime Intel" },
                ] as const).map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => {
                      setDomainFilter(tab.key);
                      setExpandedCategory(null);
                    }}
                    className={cn(
                      "px-5 py-2 rounded-full text-[13px] font-medium tracking-[-0.25px] transition-all leading-[17px]",
                      domainFilter === tab.key
                        ? "bg-[#019EBE] text-white shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]"
                        : isDark
                          ? "text-white/50 hover:text-white/70"
                          : "text-[#00171F]/50 hover:text-[#00171F]/70"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </motion.div>

              {/* Spacer to balance layout when sticky */}
              {isTabsSticky && <div className="w-[36px] shrink-0" />}
            </div>
          </div>

          {/* Category Cards Grid — directly attached to tabs */}
          <div className="max-w-[650px] mx-auto px-6 pb-10">
            <div className="w-full flex flex-col gap-2">
              <AnimatePresence mode="popLayout">
                {filteredCategories.map((category, idx) => (
                  <motion.div
                    key={category.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                  >
                    <CategoryCard
                      category={category}
                      isExpanded={expandedCategory === category.id}
                      onToggle={() =>
                        setExpandedCategory(
                          expandedCategory === category.id ? null : category.id
                        )
                      }
                      onPromptClick={handlePromptClick}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CategoryCard({
  category,
  isExpanded,
  onToggle,
  onPromptClick,
}: {
  category: PromptCategory;
  isExpanded: boolean;
  onToggle: () => void;
  onPromptClick: (prompt: string) => void;
}) {
  const isMaritime = category.domain === "maritime";
  const { isDark } = useTheme();

  return (
    <div 
      className={cn("border-b", isDark ? "border-white/8" : "border-black/[0.08]")}
      onMouseEnter={onToggle}
    >
      {/* Accordion Header */}
      <div className="w-full text-left py-2.5 flex items-center gap-3 transition-opacity group cursor-pointer">
        {/* Icon */}
        <div
          className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0",
            isMaritime ? "bg-[#00a4e8]" : "bg-[#07c881]"
          )}
        >
          {iconMap[category.icon] ? (
            React.cloneElement(iconMap[category.icon] as React.ReactElement, { size: 16 })
          ) : (
            <Activity size={16} />
          )}
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <h3 className={cn("text-[15px] font-medium leading-5 tracking-[-0.25px]", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>
            {category.title}
          </h3>
        </div>

        {/* Chevron indicator */}
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0"
        >
          <ChevronDown size={18} className={cn("transition-colors", isDark ? "text-white/40 group-hover:text-white/60" : "text-[#00171F]/40 group-hover:text-[#00171F]/60")} />
        </motion.div>
      </div>

      {/* Accordion Content - prompt list */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-2.5 space-y-2 pl-11">
              {category.prompts.map((prompt, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: i * 0.05 }}
                  onClick={() => onPromptClick(prompt)}
                  className={cn(
                    "group w-full text-left py-2 px-3 rounded-md transition-all cursor-pointer flex items-center gap-2",
                    isDark ? "hover:bg-white/8" : "hover:bg-white/50"
                  )}
                >
                  <MessageCircle
                    size={14}
                    className={cn("shrink-0 group-hover:text-[#00A1E1] transition-all group-hover:translate-x-0.5", isDark ? "text-white/20" : "text-[#00171F]/20")}
                  />
                  <span className={cn(
                    "flex-1 text-[13px] leading-[18px] tracking-[-0.25px] transition-colors",
                    isDark ? "text-white/60 group-hover:text-[#e0e8ec]" : "text-[#00171F]/60 group-hover:text-[#00171F]"
                  )}>
                    {prompt}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}