import { useState, useRef } from "react";
import { createPortal } from "react-dom";
import { Search, Home, Database, Map, BarChart2, FolderOpen, Star, Link2, Sparkles } from "lucide-react";
import svgPaths from "../../../imports/svg-0hkkvg107c";

interface HyperionSidebarProps {
  onAnalyzeWithAI?: () => void;
}

function SynmaxLogo() {
  return (
    <svg viewBox="0 0 62.6441 60.6358" className="w-[19px] h-[19px]" fill="none">
      <path clipRule="evenodd" d={svgPaths.pfbfa80} fill="white" fillRule="evenodd" />
    </svg>
  );
}

const NAV_ITEMS = [
  { icon: Search, label: "Search" },
  { icon: Home, label: "Home" },
  { icon: Database, label: "Data" },
  { icon: Map, label: "Geo", active: true },
  { icon: BarChart2, label: "Production Studio" },
  { icon: FolderOpen, label: "Resources" },
  { icon: Star, label: "Favorites" },
  { icon: Link2, label: "Links" },
];

function AIAgentButton({ onClick }: { onClick: () => void }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const [tooltipPos, setTooltipPos] = useState({ top: 0, left: 0 });

  const handleMouseEnter = () => {
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setTooltipPos({ top: rect.top + rect.height / 2, left: rect.right + 12 });
    }
    setShowTooltip(true);
  };

  return (
    <>
      <button
        ref={btnRef}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setShowTooltip(false)}
        className="w-10 h-10 rounded flex items-center justify-center text-[#0DC0D4] hover:bg-[#0DC0D4]/10 transition-colors"
      >
        <Sparkles size={20} strokeWidth={1.5} />
      </button>
      {showTooltip && createPortal(
        <div
          className="fixed z-[9999] px-2.5 py-1 rounded-md bg-[#0DC0D4] text-white text-[11px] font-medium whitespace-nowrap shadow-lg pointer-events-none -translate-y-1/2"
          style={{ top: tooltipPos.top, left: tooltipPos.left }}
        >
          AI Agent
        </div>,
        document.body
      )}
    </>
  );
}

export function HyperionSidebar({ onAnalyzeWithAI }: HyperionSidebarProps) {
  return (
    <div className="w-[72px] h-full bg-[#041233] flex flex-col items-center py-6 shrink-0 overflow-visible">
      {/* Synmax logo */}
      <div className="mb-10">
        <SynmaxLogo />
      </div>

      {/* Navigation icons */}
      <div className="flex flex-col items-center gap-5 flex-1">
        {NAV_ITEMS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              className={`w-10 h-10 rounded flex items-center justify-center transition-colors ${
                item.active
                  ? "bg-white/10 text-white"
                  : "text-white/40 hover:text-white/70 hover:bg-white/5"
              }`}
              title={item.label}
            >
              <Icon size={20} strokeWidth={1.5} />
            </button>
          );
        })}

        {/* AI Agent entry point */}
        {onAnalyzeWithAI && <AIAgentButton onClick={onAnalyzeWithAI} />}
      </div>

      {/* Profile */}
      <div className="w-[34px] h-[34px] rounded-full bg-white/10 flex items-center justify-center text-white/50">
        <span className="text-[13px] font-medium">JK</span>
      </div>
    </div>
  );
}
