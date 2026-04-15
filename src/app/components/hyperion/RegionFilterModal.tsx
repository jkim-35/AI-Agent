import { X, Search, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import type { HyperionContext } from "../../types/hyperionContext";

interface RegionFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  region: string;
  subRegions: string[];
  onApply: (region: string, subRegions: string[]) => void;
  onAnalyzeWithAI?: (ctx: HyperionContext) => void;
}

const REGIONS = [
  { key: "All", label: "All" },
  { key: "Gulf", label: "Gulf", count: 8 },
  { key: "West", label: "West", count: 5 },
  { key: "NorthEast", label: "North East", count: 4 },
  { key: "MidWest", label: "MidWest", count: 2 },
  { key: "Canada", label: "Canada" },
];

const SUB_REGIONS: Record<string, { group: string; items: { label: string; sub?: string }[] }[]> = {
  All: [
    { group: "Gulf", items: [
      { label: "All" }, { label: "Central", sub: "TX" }, { label: "South", sub: "TX" },
      { label: "Haynesville", sub: "TX" }, { label: "West", sub: "TX" }, { label: "North", sub: "TX" },
      { label: "North", sub: "LA" }, { label: "South", sub: "LA" }, { label: "Haynesville", sub: "LA" },
    ]},
    { group: "West", items: [
      { label: "All" }, { label: "Permian", sub: "NM" }, { label: "New Mexico" },
      { label: "San Juan", sub: "CO" }, { label: "Colorado", sub: "w/o SJ" }, { label: "Wyoming" },
    ]},
    { group: "North East", items: [
      { label: "All" }, { label: "North East PA" }, { label: "Ohio" },
      { label: "SouthWest PA" }, { label: "West Virginia" },
    ]},
    { group: "MidWest", items: [
      { label: "All" }, { label: "North Dakota" }, { label: "Oklahoma" },
    ]},
  ],
  Gulf: [
    { group: "Gulf", items: [
      { label: "All" }, { label: "Central", sub: "TX" }, { label: "South", sub: "TX" },
      { label: "Haynesville", sub: "TX" }, { label: "West", sub: "TX" }, { label: "North", sub: "TX" },
      { label: "North", sub: "LA" }, { label: "South", sub: "LA" }, { label: "Haynesville", sub: "LA" },
    ]},
  ],
  West: [
    { group: "West", items: [
      { label: "All" }, { label: "Permian", sub: "NM" }, { label: "New Mexico" },
      { label: "San Juan", sub: "CO" }, { label: "Colorado", sub: "w/o SJ" }, { label: "Wyoming" },
    ]},
  ],
  NorthEast: [
    { group: "North East", items: [
      { label: "All" }, { label: "North East PA" }, { label: "Ohio" },
      { label: "SouthWest PA" }, { label: "West Virginia" },
    ]},
  ],
  MidWest: [
    { group: "MidWest", items: [
      { label: "All" }, { label: "North Dakota" }, { label: "Oklahoma" },
    ]},
  ],
};

const WELL_STATUSES = ["Completed", "Shut-in", "Active", "Permitted", "DUC", "DTIL"];
const RIG_TYPES = ["Gas", "Oil"];
const FRAC_TYPES = ["Gas", "Oil", "TBD"];

export function RegionFilterModal({ isOpen, onClose, region, subRegions, onApply, onAnalyzeWithAI }: RegionFilterModalProps) {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(region || null);
  const [selectedSubs, setSelectedSubs] = useState<Set<string>>(new Set(subRegions));
  const [selectedWellStatuses, setSelectedWellStatuses] = useState<Set<string>>(new Set());
  const [selectedRigTypes, setSelectedRigTypes] = useState<Set<string>>(new Set());
  const [selectedFracTypes, setSelectedFracTypes] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (isOpen) {
      setSelectedRegion(region || null);
      setSelectedSubs(new Set(subRegions));
    }
  }, [isOpen, region, subRegions]);

  const toggleSub = (label: string) => {
    setSelectedSubs(prev => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  const toggleWellStatus = (status: string) => {
    setSelectedWellStatuses(prev => {
      const next = new Set(prev);
      if (next.has(status)) next.delete(status);
      else next.add(status);
      return next;
    });
  };

  const toggleRigType = (type: string) => {
    setSelectedRigTypes(prev => {
      const next = new Set(prev);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      return next;
    });
  };

  const toggleFracType = (type: string) => {
    setSelectedFracTypes(prev => {
      const next = new Set(prev);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      return next;
    });
  };

  const clearAll = () => {
    setSelectedRegion(null);
    setSelectedSubs(new Set());
    setSelectedWellStatuses(new Set());
    setSelectedRigTypes(new Set());
    setSelectedFracTypes(new Set());
  };

  const hasAnySelection = selectedSubs.size > 0 || selectedWellStatuses.size > 0 || selectedRigTypes.size > 0 || selectedFracTypes.size > 0;

  const allSubGroups = !selectedRegion || selectedRegion === "All"
    ? SUB_REGIONS.All
    : (SUB_REGIONS[selectedRegion] || []);

  const chipKey = (label: string, sub?: string) => sub ? `${label}-${sub}` : label;

  // Build context for "Analyze with AI"
  const buildContext = (): HyperionContext => {
    const subArr = Array.from(selectedSubs);
    // Build a natural prompt from selections
    const regionLabel = selectedRegion && selectedRegion !== "All" ? selectedRegion : "";
    return {
      regionFilter: {
        region: (selectedRegion || "All") as HyperionContext["regionFilter"]["region"],
        subRegions: subArr,
      },
      activeLayers: {
        wells: selectedWellStatuses.size > 0 || (!selectedRigTypes.size && !selectedFracTypes.size),
        rigs: selectedRigTypes.size > 0,
        fracCrews: selectedFracTypes.size > 0,
      },
      viewport: { center: { lat: 39.5, lng: -98.35 }, zoom: 6 },
      searchQuery: "",
      layerCounts: { wells: 23000, rigs: 23000, fracCrews: 23000 },
      timestamp: Date.now(),
    };
  };

  const canAnalyze = onAnalyzeWithAI && (selectedSubs.size > 0 || selectedWellStatuses.size > 0);

  // Build description of what will be analyzed
  const analyzeDescription = () => {
    const parts: string[] = [];
    if (selectedSubs.size > 0) parts.push(Array.from(selectedSubs).join(", "));
    if (selectedWellStatuses.size > 0) parts.push(`${Array.from(selectedWellStatuses).join("/")} wells`);
    if (selectedRigTypes.size > 0) parts.push(`${Array.from(selectedRigTypes).join("/")} rigs`);
    if (selectedFracTypes.size > 0) parts.push(`${Array.from(selectedFracTypes).join("/")} frac crews`);
    return parts.join(" · ");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/30"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.25 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-[682px] max-h-[85vh] bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-[18px] py-4 shrink-0">
              <span className="text-[16px] font-semibold text-[#14113b]">Filter</span>
              <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 text-[#727089] transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-5 pb-4">

              {/* Selected tags */}
              {hasAnySelection && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[16px] font-semibold text-[#14113b]">Selected</span>
                    <button onClick={clearAll} className="text-[12px] font-medium text-[#e74c3c] hover:text-[#c0392b] transition-colors">Clear All</button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {Array.from(selectedSubs).map(s => (
                      <div key={s} className="flex items-center gap-1.5 bg-[#2ecc71]/15 border border-[#2ecc71]/30 rounded-full px-2.5 py-1 text-[12px] font-medium text-[#27ae60]">
                        {s}
                        <button onClick={() => toggleSub(s)} className="text-[#27ae60]/60 hover:text-[#27ae60]"><X size={10} /></button>
                      </div>
                    ))}
                    {Array.from(selectedWellStatuses).map(s => (
                      <div key={`w-${s}`} className="flex items-center gap-1.5 bg-[#3498db]/10 border border-[#3498db]/25 rounded-full px-2.5 py-1 text-[12px] font-medium text-[#2980b9]">
                        {s}
                        <button onClick={() => toggleWellStatus(s)} className="text-[#2980b9]/60 hover:text-[#2980b9]"><X size={10} /></button>
                      </div>
                    ))}
                    {Array.from(selectedRigTypes).map(s => (
                      <div key={`r-${s}`} className="flex items-center gap-1.5 bg-[#9b59b6]/10 border border-[#9b59b6]/25 rounded-full px-2.5 py-1 text-[12px] font-medium text-[#8e44ad]">
                        Rig: {s}
                        <button onClick={() => toggleRigType(s)} className="text-[#8e44ad]/60 hover:text-[#8e44ad]"><X size={10} /></button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Regions */}
              <div className="mb-5">
                <span className="text-[16px] font-semibold text-[#14113b] block mb-3">Regions</span>
                <div className="flex flex-wrap gap-[6px]">
                  {REGIONS.map(r => (
                    <button
                      key={r.key}
                      onClick={() => setSelectedRegion(selectedRegion === r.key ? null : r.key)}
                      className={`flex items-center justify-center w-[102px] h-[54px] rounded-lg border text-[13px] font-medium tracking-[-0.25px] transition-colors ${
                        selectedRegion === r.key
                          ? "bg-[#2ecc71] text-white border-[#2ecc71]"
                          : "bg-white text-[#14113b] border-[#e5e5e5] hover:border-[#b0b0b0]"
                      }`}
                    >
                      {r.label}
                      {r.count && <span className="ml-1 opacity-60"><span className="inline-block w-[2px] h-[2px] rounded-full bg-current mx-0.5 align-middle" />{r.count}</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sub Regions */}
              {allSubGroups.length > 0 && (
                <div className="mb-5">
                  <span className="text-[16px] font-semibold text-[#14113b] block mb-3">Sub Regions</span>
                  <div className="space-y-4">
                    {allSubGroups.map((group, gi) => (
                      <div key={gi}>
                        <p className="text-[14px] font-normal text-[#14113b] mb-2">{group.group}</p>
                        <div className="flex flex-wrap gap-[6px]">
                          {group.items.map((item, ii) => {
                            const key = chipKey(item.label, item.sub);
                            const isSelected = selectedSubs.has(key);
                            return (
                              <button
                                key={ii}
                                onClick={() => toggleSub(key)}
                                className={`flex flex-col items-center justify-center w-[102px] h-[54px] rounded-lg border text-[13px] font-medium tracking-[-0.25px] transition-colors ${
                                  isSelected
                                    ? "bg-[#2ecc71] text-white border-[#2ecc71]"
                                    : "bg-white text-[#14113b] border-[#e5e5e5] hover:border-[#b0b0b0]"
                                }`}
                              >
                                <span>{item.label}</span>
                                {item.sub && <span className={`text-[10px] ${isSelected ? "text-white/70" : "text-[#727089]"}`}>{item.sub}</span>}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* County */}
              <div className="mb-5">
                <span className="text-[16px] font-semibold text-[#14113b] block mb-3">County</span>
                <div className="flex items-center justify-center h-[41px] rounded-lg border border-[#e5e5e5] text-[#b9b8c4]">
                  <Search size={14} className="mr-2" />
                  <span className="text-[13px]">Search County</span>
                </div>
              </div>

              {/* Operators */}
              <div className="mb-5">
                <span className="text-[16px] font-semibold text-[#14113b] block mb-3">Operators</span>
                <div className="flex items-center justify-center h-[41px] rounded-lg border border-[#e5e5e5] text-[#b9b8c4]">
                  <Search size={14} className="mr-2" />
                  <span className="text-[13px]">Search Operators</span>
                </div>
              </div>

              {/* Data Types */}
              <div className="mb-2">
                <span className="text-[16px] font-semibold text-[#14113b] block mb-3">Data Types</span>

                {/* Wells */}
                <div className="border border-[#e5e5e5] rounded-lg p-3 mb-3">
                  <p className="text-[14px] font-medium text-[#14113b] mb-3">Wells</p>
                  <div className="space-y-3">
                    <div>
                      <p className="text-[11px] text-[#727089] mb-1.5">Status</p>
                      <div className="flex flex-wrap gap-1.5">
                        {WELL_STATUSES.map(s => (
                          <button
                            key={s}
                            onClick={() => toggleWellStatus(s)}
                            className={`px-3 py-1.5 rounded-lg border text-[13px] transition-colors ${
                              selectedWellStatuses.has(s)
                                ? "bg-[#2ecc71] text-white border-[#2ecc71]"
                                : "border-[#e5e5e5] text-[#14113b] hover:border-[#b0b0b0]"
                            }`}
                          >{s}</button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#727089] mb-1.5">Dates</p>
                      <div className="flex gap-2">
                        <div className="flex items-center justify-between w-[106px] h-[30px] px-2.5 rounded-lg border border-[#e5e5e5] text-[12px] text-[#b9b8c4]">Select</div>
                        <div className="flex items-center justify-between w-[106px] h-[30px] px-2.5 rounded-lg border border-[#e5e5e5] text-[12px] text-[#b9b8c4]">Select</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rigs */}
                <div className="border border-[#e5e5e5] rounded-lg p-3 mb-3">
                  <p className="text-[14px] font-medium text-[#14113b] mb-2">Rigs</p>
                  <p className="text-[11px] text-[#727089] mb-1.5">Types</p>
                  <div className="flex gap-1.5">
                    {RIG_TYPES.map(t => (
                      <button
                        key={t}
                        onClick={() => toggleRigType(t)}
                        className={`px-3 py-1.5 rounded-lg border text-[13px] transition-colors ${
                          selectedRigTypes.has(t)
                            ? "bg-[#2ecc71] text-white border-[#2ecc71]"
                            : "border-[#e5e5e5] text-[#14113b] hover:border-[#b0b0b0]"
                        }`}
                      >{t}</button>
                    ))}
                  </div>
                </div>

                {/* Frac Crews */}
                <div className="border border-[#e5e5e5] rounded-lg p-3">
                  <p className="text-[14px] font-medium text-[#14113b] mb-2">Frac Crews</p>
                  <p className="text-[11px] text-[#727089] mb-1.5">Types</p>
                  <div className="flex gap-1.5">
                    {FRAC_TYPES.map(t => (
                      <button
                        key={t}
                        onClick={() => toggleFracType(t)}
                        className={`px-3 py-1.5 rounded-lg border text-[13px] transition-colors ${
                          selectedFracTypes.has(t)
                            ? "bg-[#2ecc71] text-white border-[#2ecc71]"
                            : "border-[#e5e5e5] text-[#14113b] hover:border-[#b0b0b0]"
                        }`}
                      >{t}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-5 py-4 border-t border-[#e5e5e5] shrink-0">
              {/* Analyze with AI — appears when there's a meaningful selection */}
              <div>
                {canAnalyze && (
                  <motion.button
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => {
                      onAnalyzeWithAI!(buildContext());
                      onClose();
                    }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-[13px] font-medium transition-all relative overflow-hidden group"
                    style={{
                      background: "linear-gradient(135deg, rgba(13,192,212,0.08) 0%, rgba(7,200,129,0.08) 100%)",
                      border: "1px solid rgba(13,192,212,0.3)",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <Sparkles size={14} className="text-[#0DC0D4] relative z-10" />
                    <span className="relative z-10 bg-gradient-to-r from-[#0DC0D4] to-[#07c881] bg-clip-text text-transparent font-semibold">
                      Analyze with AI
                    </span>
                    <span className="relative z-10 text-[10px] text-[#727089] max-w-[200px] truncate ml-1">
                      {analyzeDescription()}
                    </span>
                  </motion.button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={clearAll}
                  className="px-5 py-2.5 rounded-lg border border-[#041233] text-[#041233] text-[13px] font-medium hover:bg-gray-50 transition-colors"
                >
                  Clear All
                </button>
                <button
                  onClick={() => {
                    onApply(selectedRegion || "All", Array.from(selectedSubs));
                    onClose();
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#2ecc71] text-white text-[13px] font-medium hover:bg-[#27ae60] transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
