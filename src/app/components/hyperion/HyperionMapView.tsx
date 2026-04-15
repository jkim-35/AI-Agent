import { useState } from "react";
import { Search, X, SlidersHorizontal, TrendingUp, PenTool, ChevronDown, Maximize, Plus, Minus, Layers, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { HyperionSidebar } from "./HyperionSidebar";
import { RegionFilterModal } from "./RegionFilterModal";
import { AnalyzeWithAIButton } from "./AnalyzeWithAIButton";
import { type HyperionContext, DEFAULT_HYPERION_CONTEXT } from "../../types/hyperionContext";

interface HyperionMapViewProps {
  onAnalyzeWithAI: (ctx: HyperionContext) => void;
}

// Mock well/rig positions for the map
const MAP_MARKERS = [
  { type: "well", x: 35, y: 52, active: true },
  { type: "well", x: 38, y: 48, active: true },
  { type: "well", x: 42, y: 55, active: true },
  { type: "well", x: 30, y: 60, active: false },
  { type: "well", x: 45, y: 45, active: true },
  { type: "well", x: 50, y: 50, active: true },
  { type: "rig", x: 37, y: 50, active: true },
  { type: "rig", x: 43, y: 53, active: true },
  { type: "rig", x: 48, y: 47, active: true },
  { type: "frac", x: 40, y: 51, active: true },
  { type: "frac", x: 36, y: 54, active: true },
];

export function HyperionMapView({ onAnalyzeWithAI }: HyperionMapViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [region, setRegion] = useState<string>("");
  const [subRegions, setSubRegions] = useState<string[]>([]);
  const [activeLayers, setActiveLayers] = useState({ wells: true, rigs: true, fracCrews: true });
  const [zoom, setZoom] = useState(4);

  const captureContext = (): HyperionContext => ({
    regionFilter: { region: region as HyperionContext["regionFilter"]["region"], subRegions },
    activeLayers,
    viewport: { center: { lat: 39.5, lng: -98.35 }, zoom },
    searchQuery,
    layerCounts: { wells: 23000, rigs: 23000, fracCrews: 23000 },
    timestamp: Date.now(),
  });

  const handleAnalyze = () => {
    onAnalyzeWithAI(captureContext());
  };

  const toggleLayer = (layer: keyof typeof activeLayers) => {
    setActiveLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
  };

  return (
    <div className="flex h-full w-full bg-[#041233] overflow-hidden">
      {/* Sidebar */}
      <HyperionSidebar onAnalyzeWithAI={handleAnalyze} />

      {/* Map area */}
      <div className="flex-1 relative overflow-hidden">
        {/* Map background — dark satellite-style */}
        <div className="absolute inset-0" style={{
          background: `
            radial-gradient(ellipse at 45% 40%, rgba(34,55,40,0.6) 0%, transparent 50%),
            radial-gradient(ellipse at 65% 30%, rgba(25,40,50,0.4) 0%, transparent 40%),
            radial-gradient(ellipse at 50% 70%, rgba(20,45,60,0.5) 0%, transparent 50%),
            linear-gradient(180deg, #0a1628 0%, #112040 30%, #0d2a3a 60%, #0a1a2e 100%)
          `,
        }}>
          {/* Grid lines (map grid) */}
          <div className="absolute inset-0 opacity-[0.08]" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }} />

          {/* State labels */}
          {[
            { name: "TEXAS", x: "42%", y: "62%" },
            { name: "NEW MEXICO", x: "28%", y: "55%" },
            { name: "OKLAHOMA", x: "48%", y: "48%" },
            { name: "KANSAS", x: "48%", y: "38%" },
            { name: "COLORADO", x: "33%", y: "38%" },
            { name: "WYOMING", x: "30%", y: "25%" },
            { name: "NEBRASKA", x: "45%", y: "28%" },
            { name: "IOWA", x: "55%", y: "25%" },
            { name: "MISSOURI", x: "58%", y: "42%" },
            { name: "ARKANSAS", x: "55%", y: "52%" },
            { name: "LOUISIANA", x: "55%", y: "62%" },
            { name: "OHIO", x: "72%", y: "32%" },
            { name: "PENNSYLVANIA", x: "78%", y: "25%" },
            { name: "WEST VIRGINIA", x: "73%", y: "38%" },
            { name: "NORTH DAKOTA", x: "42%", y: "15%" },
          ].map(s => (
            <span
              key={s.name}
              className="absolute text-white/20 text-[11px] font-medium tracking-[2px] pointer-events-none select-none"
              style={{ left: s.x, top: s.y }}
            >
              {s.name}
            </span>
          ))}

          {/* Well/Rig/Frac markers */}
          {MAP_MARKERS.map((m, i) => {
            if (m.type === "well" && !activeLayers.wells) return null;
            if (m.type === "rig" && !activeLayers.rigs) return null;
            if (m.type === "frac" && !activeLayers.fracCrews) return null;
            const color = m.type === "well" ? (m.active ? "#51f56f" : "#ef4444")
              : m.type === "rig" ? "#4274e8"
              : "#874bb8";
            return (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="absolute w-2.5 h-2.5 rounded-full shadow-lg cursor-pointer hover:scale-150 transition-transform"
                style={{ left: `${m.x}%`, top: `${m.y}%`, backgroundColor: color, boxShadow: `0 0 6px ${color}50` }}
                title={`${m.type} — ${m.active ? "Active" : "Inactive"}`}
              />
            );
          })}
        </div>

        {/* Top bar */}
        <div className="absolute top-5 left-5 right-5 flex items-center gap-2 z-10">
          <div className="flex items-center gap-1.5 bg-white/25 backdrop-blur-md border border-black/10 rounded-full p-1 shadow-[0_2px_12px_4px_rgba(0,0,0,0.15)]">
            {/* Search */}
            <div className="flex items-center bg-white rounded-full px-5 py-3 w-[284px]">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Well, Wellpad"
                className="flex-1 text-[14px] text-[#14113b] placeholder:text-[#b9b8c4] outline-none bg-transparent tracking-[-0.25px]"
              />
              <div className="flex items-center gap-3">
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")} className="text-gray-400 hover:text-gray-600">
                    <X size={14} />
                  </button>
                )}
                <Search size={16} className="text-[#14113b]" />
              </div>
            </div>

            {/* Tools */}
            <div className="flex items-center gap-5 bg-white rounded-full px-5 py-3">
              <button
                onClick={() => setIsFilterOpen(true)}
                className="text-[#14113b]/60 hover:text-[#14113b] transition-colors"
                title="Filter"
              >
                <SlidersHorizontal size={18} />
              </button>
              <button className="text-[#14113b]/60 hover:text-[#14113b] transition-colors" title="Production">
                <TrendingUp size={18} />
              </button>
              <div className="w-px h-[18px] bg-[#e5e5e5]" />
              <button className="flex items-center gap-0.5 text-[#14113b]/60 hover:text-[#14113b] transition-colors" title="Draw">
                <PenTool size={18} />
                <ChevronDown size={12} />
              </button>
            </div>
          </div>

          {/* Analyze with AI button removed — users switch via ModeSwitcher toggle */}
        </div>

        {/* Legend — bottom right */}
        <div className="absolute bottom-5 right-14 flex items-end gap-1 z-10">
          <div className="flex gap-1 bg-white/50 backdrop-blur-sm rounded-lg p-1">
            {/* Wells — circle icon */}
            <button
              onClick={() => toggleLayer("wells")}
              className={`flex flex-col items-center gap-1.5 pb-1.5 rounded-lg w-[81px] transition-colors ${
                activeLayers.wells ? "opacity-100" : "opacity-40"
              }`}
            >
              <div className="bg-white rounded-lg px-2 pt-2 pb-2 w-full flex flex-col items-center">
                <div className="w-[14px] h-[14px] rounded-full bg-[#51f56f] mb-1" />
                <span className="text-[13px] font-medium text-[#14113b] tracking-[-0.25px]">Wells</span>
                <span className="text-[10px] text-[#727089]">23,000</span>
              </div>
              <div className="w-4 h-4 rounded-full bg-white/90 flex items-center justify-center">
                <div className="w-[10.67px] h-[10.67px] rounded-full bg-[#51f56f] shadow-sm" />
              </div>
            </button>

            {/* Rigs — square icon */}
            <button
              onClick={() => toggleLayer("rigs")}
              className={`flex flex-col items-center gap-1.5 pb-1.5 rounded-lg w-[81px] transition-colors ${
                activeLayers.rigs ? "opacity-100" : "opacity-40"
              }`}
            >
              <div className="bg-white rounded-lg px-2 pt-2 pb-2 w-[81px] flex flex-col items-center">
                <div className="w-[12px] h-[12px] rounded-[2px] bg-[#4274e8] mb-1" />
                <span className="text-[13px] font-medium text-[#14113b] tracking-[-0.25px]">Rigs</span>
                <span className="text-[10px] text-[#727089]">23,000</span>
              </div>
              <div className="w-4 h-4 rounded-full bg-white/90 flex items-center justify-center">
                <div className="w-[10.67px] h-[10.67px] rounded-full bg-[#4274e8] shadow-sm" />
              </div>
            </button>

            {/* Frac Crews — triangle icon */}
            <button
              onClick={() => toggleLayer("fracCrews")}
              className={`flex flex-col items-center gap-1.5 pb-1.5 rounded-lg w-[81px] transition-colors ${
                activeLayers.fracCrews ? "opacity-100" : "opacity-40"
              }`}
            >
              <div className="bg-white rounded-lg px-2 pt-2 pb-2 w-[81px] flex flex-col items-center">
                <svg width="14" height="13" viewBox="0 0 14 13" fill="#874bb8" className="mb-1">
                  <polygon points="7,0 14,13 0,13" />
                </svg>
                <span className="text-[13px] font-medium text-[#14113b] tracking-[-0.25px] whitespace-nowrap">Frac Crews</span>
                <span className="text-[10px] text-[#727089]">23,000</span>
              </div>
              <div className="w-4 h-4 rounded-full bg-white/90 flex items-center justify-center">
                <div className="w-[10.67px] h-[10.67px] rounded-full bg-[#874bb8] shadow-sm" />
              </div>
            </button>
          </div>
        </div>

        {/* Map controls — aligned with legend at bottom */}
        <div className="absolute right-3 bottom-5 flex flex-col gap-1.5 z-10">
          <button className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors">
            <Maximize size={16} className="text-[#14113b]" />
          </button>
          <div className="bg-white rounded-full flex flex-col items-center py-2 gap-2 shadow-md">
            <button onClick={() => setZoom(z => Math.min(z + 1, 18))} className="hover:bg-gray-100 rounded p-1 transition-colors">
              <Plus size={16} className="text-[#14113b]" />
            </button>
            <button onClick={() => setZoom(z => Math.max(z - 1, 1))} className="hover:bg-gray-100 rounded p-1 transition-colors">
              <Minus size={16} className="text-[#14113b]" />
            </button>
          </div>
          <button className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors">
            <Layers size={16} className="text-[#14113b]" />
          </button>
        </div>

        {/* Active filter indicator */}
        {region && region !== "All" && (
          <div className="absolute top-[76px] left-5 z-10">
            <div className="flex items-center gap-2 bg-[#041233]/80 backdrop-blur-sm text-white text-[12px] font-medium px-3 py-1.5 rounded-full border border-white/10">
              <MapPin size={12} className="text-[#0DC0D4]" />
              {region}{subRegions.length > 0 && `: ${subRegions.join(", ")}`}
              <button
                onClick={() => { setRegion("All"); setSubRegions([]); }}
                className="ml-1 text-white/40 hover:text-white transition-colors"
              >
                <X size={12} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Region Filter Modal */}
      <RegionFilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        region={region}
        subRegions={subRegions}
        onApply={(r, s) => { setRegion(r); setSubRegions(s); }}
        onAnalyzeWithAI={(ctx) => { setIsFilterOpen(false); onAnalyzeWithAI(ctx); }}
      />
    </div>
  );
}
