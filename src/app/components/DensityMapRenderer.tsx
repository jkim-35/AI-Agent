// ── Wide-area AIS traffic density & change map renderer ──
// Sparse pixel-grid style — cells batched into grouped <path> elements per color bin
// to avoid stack overflow from thousands of individual React SVG elements.

import React from "react";

// ── Types ──
export type DensityCell = { row: number; col: number; lat: number; lon: number; d: number };
export type ChangeCell = DensityCell & { delta: number };

// ── Map bounds ──
const MAP = { minLat: 21.5, maxLat: 30.5, minLon: 46.5, maxLon: 67.5 } as const;
const STEP = 0.15;
const SVG_W = 1100, SVG_H = 500;
const DOT = 4;

// ── Seeded PRNG ──
function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ── Helpers ──
function dist(lat1: number, lon1: number, lat2: number, lon2: number) {
  const dLat = lat1 - lat2;
  const dLon = (lon1 - lon2) * Math.cos(((lat1 + lat2) / 2) * (Math.PI / 180));
  return Math.sqrt(dLat * dLat + dLon * dLon);
}
function distToSeg(px: number, py: number, x1: number, y1: number, x2: number, y2: number) {
  const dx = x2 - x1, dy = y2 - y1, lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return dist(px, py, x1, y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
  return dist(px, py, x1 + t * dx, y1 + t * dy);
}

// ── Land test ──
function isLand(lat: number, lon: number): boolean {
  if (lat > 27.5 && lon >= 48 && lon <= 56) return true;
  if (lat > 28.5 && lon >= 46.5 && lon <= 60) return true;
  if (lat > 26.8 && lon >= 51 && lon <= 54) return true;
  if (lat > 26.5 && lon >= 54 && lon <= 56.2) return true;
  if (lat > 26.7 && lon >= 56.2 && lon <= 57.2) return true;
  if (lat < 26.5 && lon < 50.5 && lat > 24) return true;
  if (lat < 24.5 && lon < 54 && lat > 22.5) return true;
  if (lat >= 24.5 && lat <= 26.2 && lon >= 50.7 && lon <= 51.7) return true;
  if (lat < 24.5 && lon >= 54 && lon < 56) return true;
  if (lat < 23.5 && lon >= 56 && lon < 59) return true;
  if (lat < 22.5 && lon >= 55 && lon < 60) return true;
  if (lat >= 26.0 && lat <= 26.4 && lon >= 56.0 && lon <= 56.5) return true;
  if (lat > 25.5 && lon >= 62) return true;
  if (lat > 26.0 && lon >= 61) return true;
  if (lat > 26.5 && lon >= 57 && lon < 62) return true;
  if (lat > 26.0 && lon >= 58 && lon < 62) return true;
  if (lat > 25.0 && lon >= 66) return true;
  if (lat > 24.5 && lon >= 67) return true;
  return false;
}

// ── Traffic corridors: [lat1, lon1, lat2, lon2, halfWidth] ──
type Lane = [number, number, number, number, number];
const LANES: Lane[] = [
  [29.3,48.5,28.5,49.5,0.35],[28.5,49.5,27.8,50.5,0.3],[27.8,50.5,27.2,51.5,0.3],
  [27.2,51.5,26.8,52.5,0.3],[26.8,52.5,26.5,53.5,0.3],[26.5,53.5,26.3,54.5,0.3],
  [26.3,54.5,26.1,55.5,0.3],[26.1,55.5,25.9,56.0,0.35],
  [25.9,56.0,25.6,56.5,0.4],[25.6,56.5,25.3,57.0,0.4],[25.3,57.0,25.1,57.5,0.35],
  [25.1,57.5,24.8,58.5,0.4],[24.8,58.5,24.3,59.5,0.4],[24.3,59.5,23.8,61.0,0.4],
  [23.8,61.0,24.0,63.0,0.5],[24.0,63.0,24.3,65.0,0.5],[24.3,65.0,24.8,67.0,0.45],
  [25.2,55.2,25.0,56.2,0.2],[23.6,58.5,23.2,59.0,0.25],
  [26.2,50.2,26.5,51.0,0.2],[26.5,51.0,26.7,52.0,0.2],
  [25.0,54.5,25.5,55.5,0.2],[24.5,54.0,25.0,54.5,0.2],
  [27.0,52.0,26.8,53.0,0.15],[26.8,53.0,26.6,54.0,0.15],[26.6,54.0,26.5,55.0,0.15],
];
// Ports: [lat, lon, radius, peakStrength]
const PORTS: [number,number,number,number][] = [
  [29.0,48.2,0.5,50],[26.2,50.2,0.4,45],[25.3,51.5,0.4,40],[24.5,54.4,0.5,55],
  [25.3,55.3,0.5,70],[25.1,56.3,0.45,55],[27.2,56.3,0.45,60],[23.6,58.5,0.4,40],
  [24.8,67.0,0.5,50],[25.5,57.0,0.3,35],[27.8,50.3,0.35,30],[26.5,53.0,0.3,25],
];

// ── Procedural density — corridor-only ──
function generateDensity(seed: number): DensityCell[] {
  const rng = mulberry32(seed);
  const cells: DensityCell[] = [];
  const rows = Math.floor((MAP.maxLat - MAP.minLat) / STEP);
  const cols = Math.floor((MAP.maxLon - MAP.minLon) / STEP);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lat = MAP.maxLat - r * STEP;
      const lon = MAP.minLon + c * STEP;
      if (isLand(lat, lon)) continue;
      let density = 0;
      for (const [lat1, lon1, lat2, lon2, hw] of LANES) {
        const d = distToSeg(lat, lon, lat1, lon1, lat2, lon2);
        if (d < hw) {
          const t = 1 - d / hw;
          let base = 55;
          if (lon >= 55.5 && lon <= 57.5 && lat >= 25.0 && lat <= 26.5) base = 85;
          else if (lon >= 48 && lon <= 50) base = 40;
          else if (lon >= 63 && lon <= 67) base = 35;
          density += base * t * t;
        }
      }
      for (const [plat, plon, pr, ps] of PORTS) {
        const pd = dist(lat, lon, plat, plon);
        if (pd < pr) { const t = 1 - pd / pr; density += ps * t * t; }
      }
      density += (rng() - 0.4) * 12;
      density = Math.max(0, Math.round(density));
      if (density > 0 && density < 15 && rng() < 0.4) continue;
      if (density > 0 && density < 8 && rng() < 0.6) continue;
      if (density >= 3) cells.push({ row: r, col: c, lat, lon, d: density });
    }
  }
  return cells;
}

const grid27Feb = generateDensity(42);
const grid02Mar = generateDensity(137);

const changeData: ChangeCell[] = (() => {
  const m27 = new Map<string, DensityCell>();
  grid27Feb.forEach(c => m27.set(`${c.row},${c.col}`, c));
  const m02 = new Map<string, DensityCell>();
  grid02Mar.forEach(c => m02.set(`${c.row},${c.col}`, c));
  const all = new Set([...m27.keys(), ...m02.keys()]);
  const out: ChangeCell[] = [];
  all.forEach(k => {
    const a = m27.get(k), b = m02.get(k);
    const delta = (b?.d ?? 0) - (a?.d ?? 0);
    if (Math.abs(delta) >= 3) {
      const ref = a ?? b!;
      out.push({ ...ref, d: Math.abs(delta), delta });
    }
  });
  return out;
})();

export const densityStats27Feb = { totalTransits: grid27Feb.reduce((s, c) => s + c.d, 0), peak: Math.max(...grid27Feb.map(c => c.d)), cells: grid27Feb.length };
export const densityStats02Mar = { totalTransits: grid02Mar.reduce((s, c) => s + c.d, 0), peak: Math.max(...grid02Mar.map(c => c.d)), cells: grid02Mar.length };
export const changeStats = {
  increased: changeData.filter(c => c.delta > 0).length,
  decreased: changeData.filter(c => c.delta < 0).length,
  unchanged: 0,
  maxIncrease: Math.max(...changeData.map(c => c.delta), 0),
  maxDecrease: Math.min(...changeData.map(c => c.delta), 0),
  netChange: densityStats02Mar.totalTransits - densityStats27Feb.totalTransits,
};

// ── Coordinate mappers ──
const toX = (lon: number) => ((lon - MAP.minLon) / (MAP.maxLon - MAP.minLon)) * SVG_W;
const toY = (lat: number) => ((MAP.maxLat - lat) / (MAP.maxLat - MAP.minLat)) * SVG_H;

// ═══════════════════════════════════════════════════════
// ── Batched rendering: group cells by quantized color,
//    emit ONE <path> per color bin instead of N <rect>s ──
// ═══════════════════════════════════════════════════════

const COLOR_BINS = 16; // number of quantization levels

/** Green→Yellow→Red color for density */
function densityColorHex(t: number): string {
  let r: number, g: number, b: number;
  if (t < 0.5) {
    const s = t / 0.5;
    r = Math.round(s * 255); g = Math.round(100 + s * 155); b = Math.round(30 * (1 - s));
  } else {
    const s = (t - 0.5) / 0.5;
    r = 255; g = Math.round(255 * (1 - s)); b = 0;
  }
  const a = 0.5 + t * 0.5;
  return `rgba(${r},${g},${b},${a})`;
}

/** Blue/Red change color */
function changeColorHex(t: number, negative: boolean): string {
  if (negative) {
    const r = Math.round(200 * (1 - t)), g = Math.round(200 * (1 - t) + 55 * t), b = Math.round(200 + 55 * t);
    return `rgba(${r},${g},${b},${0.35 + t * 0.6})`;
  }
  const r = Math.round(200 + 55 * t), g = Math.round(200 * (1 - t)), b = Math.round(200 * (1 - t));
  return `rgba(${r},${g},${b},${0.35 + t * 0.6})`;
}

/** Build a rect-per-cell SVG path string for one color group */
function cellsToPath(cells: { lat: number; lon: number }[]): string {
  const parts: string[] = [];
  for (const c of cells) {
    const x = toX(c.lon) - DOT / 2;
    const y = toY(c.lat) - DOT / 2;
    parts.push(`M${x},${y}h${DOT}v${DOT}h${-DOT}z`);
  }
  return parts.join("");
}

/** Precompute batched density paths for a grid */
function buildDensityBatches(grid: DensityCell[], peak: number): { color: string; d: string }[] {
  const bins = new Map<number, DensityCell[]>();
  for (const cell of grid) {
    const bin = Math.min(COLOR_BINS - 1, Math.floor((cell.d / peak) * COLOR_BINS));
    let arr = bins.get(bin);
    if (!arr) { arr = []; bins.set(bin, arr); }
    arr.push(cell);
  }
  const result: { color: string; d: string }[] = [];
  bins.forEach((cells, bin) => {
    const t = (bin + 0.5) / COLOR_BINS;
    result.push({ color: densityColorHex(t), d: cellsToPath(cells) });
  });
  return result;
}

/** Precompute batched change paths */
function buildChangeBatches(cells: ChangeCell[], maxAbs: number): { color: string; d: string }[] {
  const bins = new Map<number, ChangeCell[]>();
  for (const cell of cells) {
    const t = Math.min(1, Math.abs(cell.delta) / maxAbs);
    const signBit = cell.delta < 0 ? 0 : COLOR_BINS;
    const bin = signBit + Math.min(COLOR_BINS - 1, Math.floor(t * COLOR_BINS));
    let arr = bins.get(bin);
    if (!arr) { arr = []; bins.set(bin, arr); }
    arr.push(cell);
  }
  const result: { color: string; d: string }[] = [];
  bins.forEach((cs, bin) => {
    const neg = bin < COLOR_BINS;
    const idx = neg ? bin : bin - COLOR_BINS;
    const t = (idx + 0.5) / COLOR_BINS;
    result.push({ color: changeColorHex(t, neg), d: cellsToPath(cs) });
  });
  return result;
}

// Precompute all path batches at module init (fast — just string building)
const batches27Feb = buildDensityBatches(grid27Feb, densityStats27Feb.peak);
const batches02Mar = buildDensityBatches(grid02Mar, densityStats02Mar.peak);
const maxAbsChange = Math.max(changeStats.maxIncrease, Math.abs(changeStats.maxDecrease), 1);
const batchesChange = buildChangeBatches(changeData, maxAbsChange);

// ── Coastline data ──
const IRAN_COAST: [number, number][] = [
  [30.5,46.5],[30.3,48.0],[30.0,48.5],[29.4,49.0],[29.0,49.8],[28.5,50.5],[28.0,50.8],
  [27.8,51.0],[27.5,51.5],[27.3,52.0],[27.0,52.5],[26.9,53.0],[26.7,53.8],[26.6,54.2],
  [26.5,54.8],[26.4,55.3],[26.3,55.8],[26.35,56.2],[26.5,56.5],[26.6,56.8],[26.7,57.2],
  [26.5,57.8],[26.3,58.2],[26.2,58.8],[26.0,59.5],[25.8,60.0],[25.6,60.5],[25.5,61.0],
  [25.8,61.5],[26.0,62.0],[26.3,62.5],[26.5,63.0],[26.2,63.5],[25.8,64.0],[25.5,64.5],
  [25.2,65.0],[25.0,65.5],[24.9,66.0],[24.8,66.5],[24.8,67.0],[25.0,67.5],
];
const ARAB_COAST: [number, number][] = [
  [30.5,46.5],[29.5,47.5],[29.2,47.8],[29.0,48.0],[28.5,48.3],[28.0,48.5],[27.5,49.0],
  [27.0,49.5],[26.5,50.0],[26.2,50.2],[26.0,50.3],[25.8,50.5],[25.5,50.8],[25.3,51.2],
  [25.1,51.5],[24.8,51.8],[24.5,52.0],[24.3,52.5],[24.0,53.0],[23.8,53.5],[23.5,54.0],
  [23.6,54.5],[24.0,54.5],[24.3,54.4],[24.5,54.6],[25.0,55.0],[25.2,55.2],[25.1,55.5],
  [25.0,55.8],[25.0,56.2],[25.1,56.4],[25.3,56.3],[25.5,56.2],[25.8,56.3],[26.0,56.35],
  [26.2,56.4],[26.35,56.35],[26.3,56.2],[26.0,56.0],[25.5,55.8],[25.2,55.5],[25.1,55.2],
];
const OMAN_COAST: [number, number][] = [
  [25.8,56.3],[26.0,56.35],[26.2,56.4],[26.0,56.5],[25.7,56.6],[25.3,56.7],
  [25.0,56.8],[24.5,57.0],[24.0,57.5],[23.6,58.5],[23.2,58.8],[22.5,59.5],
  [22.0,59.8],[21.5,60.0],
];
const CITIES = [
  { name: "Kuwait City", lat: 29.4, lon: 47.9 },
  { name: "Shiraz", lat: 29.6, lon: 52.5 },
  { name: "Bahrain", lat: 26.2, lon: 50.6 },
  { name: "Doha", lat: 25.3, lon: 51.5 },
  { name: "Abu Dhabi", lat: 24.5, lon: 54.4 },
  { name: "Dubai", lat: 25.2, lon: 55.3 },
  { name: "Bandar Abbas", lat: 27.2, lon: 56.3 },
  { name: "Muscat", lat: 23.6, lon: 58.5 },
  { name: "Karachi", lat: 24.9, lon: 67.0 },
];

function coastD(pts: [number, number][]): string {
  return pts.map((p, i) => `${i === 0 ? "M" : "L"}${toX(p[1])},${toY(p[0])}`).join(" ");
}
function iranLandD(): string {
  const pts = IRAN_COAST.map(p => `${toX(p[1])},${toY(p[0])}`);
  return `M${toX(MAP.maxLon)},0 L0,0 L${pts.join(" L")} L${toX(MAP.maxLon)},${toY(IRAN_COAST[IRAN_COAST.length - 1][0])} Z`;
}
function arabLandD(): string {
  const pts = ARAB_COAST.slice(0, 22).map(p => `${toX(p[1])},${toY(p[0])}`);
  return `M0,0 L0,${SVG_H} L${toX(55)},${SVG_H} L${toX(55)},${toY(24.5)} L${pts.reverse().join(" L")} Z`;
}
function omanLandD(): string {
  const pts = OMAN_COAST.map(p => `${toX(p[1])},${toY(p[0])}`);
  return `M${pts.join(" L")} L${toX(MAP.maxLon)},${SVG_H} L${toX(56.3)},${SVG_H} Z`;
}
function pakistanLandD(): string {
  return `M${toX(62)},${toY(25.5)} L${toX(63)},${toY(25.3)} L${toX(64)},${toY(25.0)} L${toX(65)},${toY(25.0)} L${toX(66)},${toY(24.9)} L${toX(67)},${toY(25.0)} L${toX(MAP.maxLon)},${toY(25.0)} L${toX(MAP.maxLon)},${SVG_H} L${toX(62)},${SVG_H} Z`;
}

// ── Shared basemap — only ~20 SVG elements total ──
function Basemap({ isDark, dataPaths }: { isDark: boolean; dataPaths: { color: string; d: string }[] }) {
  const landFill = isDark ? "#141e26" : "#c2d2d9";
  const landStroke = isDark ? "#253540" : "#a8bcc5";
  const waterFill = isDark ? "#0a1118" : "#d0e4ed";
  const labelFill = isDark ? "rgba(255,255,255,0.55)" : "rgba(0,23,31,0.6)";

  return (
    <svg viewBox={`0 0 ${SVG_W} ${SVG_H}`} className="w-full h-auto" style={{ minHeight: 300, display: "block" }}>
      <rect x="0" y="0" width={SVG_W} height={SVG_H} fill={waterFill} />
      <path d={iranLandD()} fill={landFill} />
      <path d={arabLandD()} fill={landFill} />
      <path d={omanLandD()} fill={landFill} />
      <path d={pakistanLandD()} fill={landFill} />
      <path d={coastD(IRAN_COAST)} fill="none" stroke={landStroke} strokeWidth="0.8" />
      <path d={coastD(ARAB_COAST)} fill="none" stroke={landStroke} strokeWidth="0.8" />
      <path d={coastD(OMAN_COAST)} fill="none" stroke={landStroke} strokeWidth="0.8" />
      {/* Data layer — one <path> per color bin */}
      {dataPaths.map((batch, i) => (
        <path key={i} d={batch.d} fill={batch.color} />
      ))}
      {/* City labels */}
      {CITIES.map(c => (
        <g key={c.name}>
          <circle cx={toX(c.lon)} cy={toY(c.lat)} r="1.5" fill={labelFill} />
          <text x={toX(c.lon) + 5} y={toY(c.lat) + 3} fontSize="8" fontWeight="500" fill={labelFill} fontFamily="Inter, sans-serif">{c.name}</text>
        </g>
      ))}
    </svg>
  );
}

// ═══════════════════════════════════════════════
// ── Density Heatmap Component ──
// ═══════════════════════════════════════════════

export function DensityHeatmap({ type, isDark }: { type: "density-map-feb27" | "density-map-mar02"; isDark: boolean }) {
  const isFeb = type === "density-map-feb27";
  const stats = isFeb ? densityStats27Feb : densityStats02Mar;
  const batches = isFeb ? batches27Feb : batches02Mar;
  const dateLabel = isFeb ? "27 Feb 2026" : "02 Mar 2026";

  return (
    <div className="space-y-2">
      <div className={`flex items-center gap-4 px-3 py-2 rounded-lg ${isDark ? "bg-[#0f1a20] border border-white/[0.06]" : "bg-[#EDF3F5]"}`}>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full" style={{ background: "linear-gradient(135deg, #22c55e, #eab308, #ef4444)" }} />
          <span className={`text-[10px] font-bold ${isDark ? "text-[#e0e8ec]" : "text-[#00171F]"}`}>{dateLabel}</span>
        </div>
        {[
          { label: "Total Transits", value: stats.totalTransits.toLocaleString() },
          { label: "Peak Density", value: String(stats.peak) },
          { label: "Active Cells", value: stats.cells.toLocaleString() },
        ].map(k => (
          <div key={k.label} className="flex items-center gap-1.5">
            <span className={`text-[9px] font-medium ${isDark ? "text-white/35" : "text-[#00171F]/35"}`}>{k.label}:</span>
            <span className={`text-[10px] font-bold tabular-nums ${isDark ? "text-[#e0e8ec]" : "text-[#00171F]"}`}>{k.value}</span>
          </div>
        ))}
      </div>
      <div className={`rounded-lg overflow-hidden relative ${isDark ? "bg-[#0a1118]" : "bg-[#d0e4ed]"}`}>
        <Basemap isDark={isDark} dataPaths={batches} />
        <div className={`absolute top-3 right-3 rounded-lg px-3 py-2.5 backdrop-blur-md border ${isDark ? "bg-[#0d1820]/90 border-white/[0.07]" : "bg-[#162530]/90 border-white/[0.08]"}`} style={{ minWidth: 140 }}>
          <p className="text-[8px] font-bold text-white/50 uppercase tracking-[0.5px] mb-1.5">Vessel Density</p>
          <div className="flex items-center gap-1">
            <span className="text-[7px] text-white/35 font-medium">Low</span>
            <div className="flex-1 h-[6px] rounded-sm overflow-hidden" style={{ background: "linear-gradient(to right, rgba(30,160,50,0.6), rgba(200,200,0,0.8), rgba(240,160,0,0.9), rgba(220,30,30,1))" }} />
            <span className="text-[7px] text-white/35 font-medium">High</span>
          </div>
          <p className="text-[7px] text-white/20 mt-1">0.15° × 0.15° cells</p>
        </div>
        <div className="absolute bottom-2 left-3 text-[7px] font-medium text-white/15" style={{ fontFamily: "Inter, sans-serif" }}>
          AIS transit density · {dateLabel} · {stats.cells.toLocaleString()} active cells · {stats.totalTransits.toLocaleString()} transits
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// ── Change Detection Map Component ──
// ═══════════════════════════════════════════════

export function DensityChangeMap({ isDark }: { isDark: boolean }) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-5 gap-2">
        {[
          { label: "Net Change", value: `${changeStats.netChange > 0 ? "+" : ""}${changeStats.netChange.toLocaleString()}`, accent: true, color: changeStats.netChange < 0 ? "#3b82f6" : "#ef4444" },
          { label: "Cells Increased", value: String(changeStats.increased), accent: false, color: "#ef4444" },
          { label: "Cells Decreased", value: String(changeStats.decreased), accent: false, color: "#3b82f6" },
          { label: "Max Increase", value: `+${changeStats.maxIncrease}`, accent: false, color: "#ef4444" },
          { label: "Max Decrease", value: String(changeStats.maxDecrease), accent: false, color: "#3b82f6" },
        ].map(k => (
          <div key={k.label} className={`rounded-lg p-2.5 relative overflow-hidden ${isDark ? "bg-[#0f1a20] border border-white/[0.06]" : "bg-[#EDF3F5]"} ${k.accent ? (changeStats.netChange < 0 ? "ring-1 ring-inset ring-[#3b82f6]/30" : "ring-1 ring-inset ring-[#ef4444]/30") : ""}`}>
            {k.accent && <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ backgroundColor: k.color }} />}
            <p className={`text-[8px] font-medium uppercase tracking-[0.5px] ${isDark ? "text-white/35" : "text-[#00171F]/35"}`}>{k.label}</p>
            <p className="text-[15px] font-bold mt-0.5 leading-5 tabular-nums" style={{ color: k.color }}>{k.value}</p>
          </div>
        ))}
      </div>
      <div className={`rounded-lg overflow-hidden relative ${isDark ? "bg-[#0a1118]" : "bg-[#d0e4ed]"}`}>
        <Basemap isDark={isDark} dataPaths={batchesChange} />
        <div className={`absolute top-3 right-3 rounded-lg px-3 py-2.5 backdrop-blur-md border ${isDark ? "bg-[#0d1820]/90 border-white/[0.07]" : "bg-[#162530]/90 border-white/[0.08]"}`} style={{ minWidth: 190 }}>
          <p className="text-[8px] font-semibold text-white/55 mb-1">Traffic Decrease (fewer on 02 Mar)</p>
          <div className="flex items-center gap-1 mb-2">
            <span className="text-[7px] text-white/35 tabular-nums">0.1</span>
            <div className="flex-1 h-[8px] rounded-sm overflow-hidden" style={{ background: "linear-gradient(to right, #3b82f6, #8ba8f0, #c8d4f8, #eee)" }} />
            <span className="text-[7px] text-white/35 tabular-nums">1.0</span>
          </div>
          <p className="text-[8px] font-semibold text-white/55 mb-1">Traffic Increase (more on 02 Mar)</p>
          <div className="flex items-center gap-1">
            <span className="text-[7px] text-white/35 tabular-nums">0.1</span>
            <div className="flex-1 h-[8px] rounded-sm overflow-hidden" style={{ background: "linear-gradient(to right, #eee, #f8c8c8, #f08b8b, #ef4444)" }} />
            <span className="text-[7px] text-white/35 tabular-nums">1.0</span>
          </div>
        </div>
        <div className={`absolute bottom-3 right-3 rounded-lg px-3 py-2.5 backdrop-blur-md border max-w-[280px] ${isDark ? "bg-[#0d1820]/90 border-white/[0.07]" : "bg-[#162530]/90 border-white/[0.08]"}`}>
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-[9px] font-bold text-[#f59e0b] uppercase tracking-[0.3px]">Key Observation</span>
          </div>
          <p className="text-[9px] text-white/55 leading-[14px]">
            Traffic decreased <strong className="text-[#3b82f6]">in the central strait</strong> while
            <strong className="text-[#ef4444]"> shifting east toward Gulf of Oman</strong> — consistent with rerouting or congestion avoidance.
          </p>
        </div>
        <div className="absolute bottom-2 left-3 text-[7px] font-medium text-white/15" style={{ fontFamily: "Inter, sans-serif" }}>
          Δ change: 02 Mar minus 27 Feb 2026 · {changeData.length} cells with change
        </div>
      </div>
    </div>
  );
}
