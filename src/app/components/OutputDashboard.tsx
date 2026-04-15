import { useState, useCallback, useRef, useEffect, useId } from "react";
import {
  Download,
  RefreshCw,
  X,
  Plus,
  GripVertical,
  Trash2,
  BarChart2,
  Activity,
  Database,
  TrendingUp,
  Ship,
  ShieldAlert,
  Gauge,
  ChevronDown,
  Maximize2,
  Minimize2,
  FileText,
  FileSpreadsheet,
  File,
  PackageOpen,
  Anchor,
  AlertTriangle,
  MapPin,
  Zap,
  Loader2,
  Check,
  Sparkles,
  Grid3x3,
  Maximize,
  Clock,
  Users,
  Eye,
  Target,
  Globe,
  Shield,
  ArrowRight,
  Droplets,
  MessageSquare,
  Pencil,
  Share2,
  Copy,
  Lock,
  Globe2,
  Link2,
  MoreHorizontal,
  EyeOff,
  Send,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { productionData } from "../data/mockData";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { motion, AnimatePresence } from "motion/react";
import { createPortal } from "react-dom";
import { useTheme } from "./ThemeContext";
import { DensityHeatmap, DensityChangeMap, densityStats27Feb as dStats27Feb, densityStats02Mar as dStats02Mar, changeStats as cStats } from "./DensityMapRenderer";

// ── Widget type definitions ──

type WidgetDomain = "ep" | "maritime" | "general";

interface DashboardWidget {
  id: string;
  type: string;
  title: string;
  category: "visualization" | "dataset" | "kpi";
  icon: string;
  domain: WidgetDomain;
}

const WIDGET_CATALOG: DashboardWidget[] = [
  { id: "production-overview", type: "production-area", title: "Production Overview", category: "visualization", icon: "TrendingUp", domain: "ep" },
  { id: "pressure-water", type: "pressure-bar", title: "Pressure vs Water Cut", category: "visualization", icon: "BarChart2", domain: "ep" },
  { id: "decline-curve", type: "decline-line", title: "Decline Curve Analysis", category: "visualization", icon: "Activity", domain: "ep" },
  { id: "output-breakdown", type: "output-pie", title: "Output Breakdown", category: "visualization", icon: "Gauge", domain: "ep" },
  { id: "vessel-activity", type: "vessel-bar", title: "Vessel Activity Summary", category: "visualization", icon: "Ship", domain: "maritime" },
  { id: "spoofing-trend", type: "spoofing-line", title: "Spoofing Detections Trend", category: "visualization", icon: "ShieldAlert", domain: "maritime" },
  { id: "production-table", type: "data-table", title: "Raw Production Data", category: "dataset", icon: "Database", domain: "ep" },
  { id: "kpi-summary", type: "kpi-cards", title: "KPI Summary", category: "kpi", icon: "Gauge", domain: "general" },
];

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp size={14} />,
  BarChart2: <BarChart2 size={14} />,
  Activity: <Activity size={14} />,
  Gauge: <Gauge size={14} />,
  Ship: <Ship size={14} />,
  ShieldAlert: <ShieldAlert size={14} />,
  Database: <Database size={14} />,
  FileText: <FileText size={14} />,
  FileSpreadsheet: <FileSpreadsheet size={14} />,
  File: <File size={14} />,
  PackageOpen: <PackageOpen size={14} />,
  Anchor: <Anchor size={14} />,
  AlertTriangle: <AlertTriangle size={14} />,
  MapPin: <MapPin size={14} />,
  Zap: <Zap size={14} />,
  Clock: <Clock size={14} />,
  Users: <Users size={14} />,
  Eye: <Eye size={14} />,
  Target: <Target size={14} />,
  Globe: <Globe size={14} />,
  Shield: <Shield size={14} />,
};

// ── Mock data ──

const vesselData = [
  { zone: "Arabian Gulf", active: 124, dark: 8, spoofing: 3 },
  { zone: "Strait of Hormuz", active: 67, dark: 12, spoofing: 7 },
  { zone: "Red Sea", active: 89, dark: 5, spoofing: 2 },
  { zone: "Med Sea", active: 156, dark: 3, spoofing: 1 },
  { zone: "W. Africa", active: 45, dark: 9, spoofing: 4 },
];

const spoofingTrend = [
  { day: "Mon", detections: 12 },
  { day: "Tue", detections: 19 },
  { day: "Wed", detections: 8 },
  { day: "Thu", detections: 24 },
  { day: "Fri", detections: 16 },
  { day: "Sat", detections: 31 },
  { day: "Sun", detections: 22 },
];

const outputBreakdown = [
  { name: "Oil", value: 3550, color: "#00E96C" },
  { name: "Gas", value: 1680, color: "#00A1E1" },
  { name: "Water", value: 520, color: "#ef4444" },
];

// ── Additional mock data for prompt-driven widgets ──

const productionTrend6M = [
  { month: "Oct", oil: 4120, gas: 1580, water: 310 },
  { month: "Nov", oil: 4050, gas: 1610, water: 340 },
  { month: "Dec", oil: 3920, gas: 1540, water: 360 },
  { month: "Jan", oil: 3870, gas: 1490, water: 385 },
  { month: "Feb", oil: 3780, gas: 1520, water: 410 },
  { month: "Mar", oil: 3710, gas: 1460, water: 440 },
];

const underperformingWells = [
  { well: "X-14", actual: 820, expected: 1200, efficiency: 68, status: "Critical" },
  { well: "B-07", actual: 940, expected: 1150, efficiency: 82, status: "Warning" },
  { well: "C-31", actual: 1050, expected: 1300, efficiency: 81, status: "Warning" },
  { well: "A-22", actual: 680, expected: 1100, efficiency: 62, status: "Critical" },
  { well: "D-09", actual: 1180, expected: 1400, efficiency: 84, status: "Warning" },
];

const reservoirForecast = [
  { year: "2026", p10: 3800, p50: 3200, p90: 2600 },
  { year: "2027", p10: 3500, p50: 2800, p90: 2100 },
  { year: "2028", p10: 3100, p50: 2400, p90: 1700 },
  { year: "2029", p10: 2700, p50: 2000, p90: 1300 },
  { year: "2030", p10: 2300, p50: 1600, p90: 1000 },
];

const vesselRouteHistory = [
  { timestamp: "03/01 08:00", lat: "26.2°N", lon: "50.5°E", speed: "12.3 kn", heading: "NNW", status: "Normal" },
  { timestamp: "03/01 14:00", lat: "27.1°N", lon: "50.2°E", speed: "11.8 kn", heading: "NW", status: "Normal" },
  { timestamp: "03/02 02:00", lat: "27.9°N", lon: "49.8°E", speed: "0.0 kn", heading: "—", status: "Anchored" },
  { timestamp: "03/02 18:00", lat: "28.3°N", lon: "49.5°E", speed: "13.1 kn", heading: "NNW", status: "Normal" },
  { timestamp: "03/03 06:00", lat: "29.1°N", lon: "49.0°E", speed: "12.7 kn", heading: "NW", status: "Normal" },
  { timestamp: "03/03 22:00", lat: "29.8°N", lon: "48.5°E", speed: "0.2 kn", heading: "—", status: "Dark" },
];

const aisGapData = [
  { zone: "Arabian Gulf", gaps: 14, avgDuration: "4.2h", riskLevel: "High" },
  { zone: "Strait of Hormuz", gaps: 23, avgDuration: "6.8h", riskLevel: "Critical" },
  { zone: "Red Sea", gaps: 8, avgDuration: "2.1h", riskLevel: "Medium" },
  { zone: "Persian Gulf", gaps: 11, avgDuration: "3.5h", riskLevel: "High" },
  { zone: "Gulf of Oman", gaps: 6, avgDuration: "1.8h", riskLevel: "Low" },
];

const sanctionEncounters = [
  { vessel: "TANKER OMEGA", imo: "9412856", flag: "Panama", risk: "High", encounter: "STS Transfer", date: "Mar 02" },
  { vessel: "CARGO VIPER", imo: "9387124", flag: "Cameroon", risk: "Critical", encounter: "Dark Rendezvous", date: "Mar 01" },
  { vessel: "MV SHADOW", imo: "9456321", flag: "Comoros", risk: "High", encounter: "Flag Hopping", date: "Feb 28" },
  { vessel: "BULK NEPTUNE", imo: "9234567", flag: "Tanzania", risk: "Medium", encounter: "Zone Entry", date: "Feb 27" },
];

const vesselNearRigs = [
  { rig: "Platform Alpha", vessels: 8, closest: "0.4 nm", alerts: 2 },
  { rig: "Platform Bravo", vessels: 5, closest: "1.2 nm", alerts: 0 },
  { rig: "Deepwater Horizon II", vessels: 12, closest: "0.2 nm", alerts: 4 },
  { rig: "Jack-Up Delta", vessels: 3, closest: "2.8 nm", alerts: 0 },
];

const keyInsights = [
  { category: "Production", insight: "Overall oil production declined 7.2% over 6 months", impact: "negative" as const },
  { category: "Wells", insight: "4 of 28 wells are underperforming by >20%", impact: "negative" as const },
  { category: "Maritime", insight: "Spoofing incidents up 31% week-over-week", impact: "negative" as const },
  { category: "Efficiency", insight: "Gas production remains stable with +5.4% growth", impact: "positive" as const },
  { category: "Safety", insight: "3 sanction-risk encounters detected in 7 days", impact: "negative" as const },
  { category: "AIS", insight: "Average dark period duration reduced to 3.4h", impact: "positive" as const },
];

// ── AIS Activity — Strait of Hormuz mock data ──

const hormuzStraitBreakdown = [
  { side: "Persian Gulf (Inbound)", tankers: 28, vlcc: 9, suezmax: 7, aframax: 5, panamax: 4, small: 3, crude: 19, product: 9, anchor: 8, maneuvering: 5, transit: 15 },
  { side: "Gulf of Oman (Outbound)", tankers: 19, vlcc: 5, suezmax: 4, aframax: 4, panamax: 4, small: 2, crude: 12, product: 7, anchor: 4, maneuvering: 3, transit: 12 },
];

const hormuzClassDistribution = [
  { class: "VLCC", count: 14, color: "#00A1E1" },
  { class: "Suezmax", count: 11, color: "#00E96C" },
  { class: "Aframax", count: 9, color: "#f59e0b" },
  { class: "Panamax", count: 8, color: "#8b5cf6" },
  { class: "Small", count: 5, color: "#ef4444" },
];

const hormuzCargoDistribution = [
  { name: "Crude Oil Tankers", value: 31, color: "#00A1E1" },
  { name: "Product Tankers", value: 16, color: "#00E96C" },
];

const hormuzVesselPositions: {
  id: string; name: string; imo: string; class: string; status: "In Transit" | "At Anchor" | "Maneuvering";
  lat: number; lon: number; heading: number; speed: string; cargo: string; side: string;
}[] = [
  { id: "v1", name: "FRONT JAGUAR", imo: "9328104", class: "VLCC", status: "In Transit", lat: 26.56, lon: 56.24, heading: 315, speed: "12.4 kn", cargo: "Crude", side: "PG" },
  { id: "v2", name: "PACIFIC VOYAGER", imo: "9412003", class: "Suezmax", status: "In Transit", lat: 26.48, lon: 56.38, heading: 290, speed: "11.8 kn", cargo: "Crude", side: "PG" },
  { id: "v3", name: "AL SALAM II", imo: "9367821", class: "Aframax", status: "At Anchor", lat: 26.62, lon: 56.10, heading: 0, speed: "0.0 kn", cargo: "Product", side: "PG" },
  { id: "v4", name: "EAGLE BRAVO", imo: "9445612", class: "VLCC", status: "In Transit", lat: 26.34, lon: 56.52, heading: 135, speed: "13.1 kn", cargo: "Crude", side: "GO" },
  { id: "v5", name: "DELTA MARINER", imo: "9501234", class: "Panamax", status: "Maneuvering", lat: 26.70, lon: 56.02, heading: 45, speed: "3.2 kn", cargo: "Product", side: "PG" },
  { id: "v6", name: "SEAVICTORY", imo: "9389456", class: "Suezmax", status: "In Transit", lat: 26.28, lon: 56.60, heading: 120, speed: "12.0 kn", cargo: "Crude", side: "GO" },
  { id: "v7", name: "RAS TANURA EXPRESS", imo: "9478901", class: "VLCC", status: "At Anchor", lat: 26.74, lon: 55.98, heading: 0, speed: "0.1 kn", cargo: "Crude", side: "PG" },
  { id: "v8", name: "OCEAN PEARL", imo: "9356789", class: "Small", status: "In Transit", lat: 26.40, lon: 56.45, heading: 300, speed: "9.8 kn", cargo: "Product", side: "GO" },
  { id: "v9", name: "FUJAIRAH GUARDIAN", imo: "9423567", class: "Aframax", status: "Maneuvering", lat: 26.52, lon: 56.30, heading: 200, speed: "4.1 kn", cargo: "Crude", side: "PG" },
  { id: "v10", name: "MUSCAT CARRIER", imo: "9298456", class: "Panamax", status: "In Transit", lat: 26.22, lon: 56.68, heading: 145, speed: "11.5 kn", cargo: "Crude", side: "GO" },
  { id: "v11", name: "PERSIAN STAR", imo: "9534210", class: "VLCC", status: "In Transit", lat: 26.60, lon: 56.15, heading: 310, speed: "12.7 kn", cargo: "Crude", side: "PG" },
  { id: "v12", name: "GULF NAVIGATOR", imo: "9467823", class: "Suezmax", status: "At Anchor", lat: 26.66, lon: 56.05, heading: 0, speed: "0.0 kn", cargo: "Product", side: "PG" },
  { id: "v13", name: "KHARG ISLAND", imo: "9512045", class: "VLCC", status: "In Transit", lat: 26.30, lon: 56.55, heading: 140, speed: "12.9 kn", cargo: "Crude", side: "GO" },
  { id: "v14", name: "MINERVA HELEN", imo: "9376201", class: "Aframax", status: "In Transit", lat: 26.44, lon: 56.34, heading: 305, speed: "11.2 kn", cargo: "Crude", side: "PG" },
  { id: "v15", name: "NAVE ANDROMEDA", imo: "9491683", class: "Panamax", status: "At Anchor", lat: 26.68, lon: 56.08, heading: 0, speed: "0.0 kn", cargo: "Product", side: "PG" },
  { id: "v16", name: "MARLIN LUANDA", imo: "9302587", class: "Suezmax", status: "In Transit", lat: 26.26, lon: 56.62, heading: 130, speed: "13.4 kn", cargo: "Crude", side: "GO" },
  { id: "v17", name: "NORDIC DIANA", imo: "9548723", class: "VLCC", status: "In Transit", lat: 26.50, lon: 56.28, heading: 320, speed: "12.1 kn", cargo: "Crude", side: "PG" },
  { id: "v18", name: "RIDGEBURY JOHN T", imo: "9420318", class: "Aframax", status: "Maneuvering", lat: 26.72, lon: 55.96, heading: 60, speed: "2.8 kn", cargo: "Crude", side: "PG" },
  { id: "v19", name: "STENA SUPREME", imo: "9456102", class: "Suezmax", status: "In Transit", lat: 26.38, lon: 56.48, heading: 285, speed: "11.6 kn", cargo: "Product", side: "PG" },
  { id: "v20", name: "CELSIUS RIGA", imo: "9387654", class: "Small", status: "In Transit", lat: 26.24, lon: 56.65, heading: 150, speed: "9.4 kn", cargo: "Product", side: "GO" },
  { id: "v21", name: "HAFNIA GUANGZHOU", imo: "9523401", class: "Panamax", status: "In Transit", lat: 26.42, lon: 56.40, heading: 295, speed: "10.9 kn", cargo: "Product", side: "PG" },
  { id: "v22", name: "DHT CONDOR", imo: "9471256", class: "VLCC", status: "At Anchor", lat: 26.76, lon: 55.94, heading: 0, speed: "0.0 kn", cargo: "Crude", side: "PG" },
  { id: "v23", name: "TORM THUNDER", imo: "9398567", class: "Panamax", status: "Maneuvering", lat: 26.54, lon: 56.22, heading: 170, speed: "3.5 kn", cargo: "Product", side: "PG" },
  { id: "v24", name: "ENEOS OCEAN", imo: "9563214", class: "VLCC", status: "In Transit", lat: 26.20, lon: 56.72, heading: 125, speed: "13.0 kn", cargo: "Crude", side: "GO" },
  { id: "v25", name: "EURONAV CEDAR", imo: "9345678", class: "Suezmax", status: "In Transit", lat: 26.46, lon: 56.36, heading: 310, speed: "12.3 kn", cargo: "Crude", side: "PG" },
  { id: "v26", name: "GENER8 MILTIADES", imo: "9502345", class: "VLCC", status: "In Transit", lat: 26.32, lon: 56.54, heading: 138, speed: "12.6 kn", cargo: "Crude", side: "GO" },
  { id: "v27", name: "SCORPIO TANKERS IV", imo: "9418902", class: "Small", status: "At Anchor", lat: 26.64, lon: 56.12, heading: 0, speed: "0.1 kn", cargo: "Product", side: "PG" },
  { id: "v28", name: "BW BAUHINIA", imo: "9476310", class: "VLCC", status: "Maneuvering", lat: 26.58, lon: 56.18, heading: 225, speed: "3.8 kn", cargo: "Crude", side: "PG" },
  { id: "v29", name: "AMORE MIO II", imo: "9361478", class: "Aframax", status: "In Transit", lat: 26.36, lon: 56.50, heading: 280, speed: "11.0 kn", cargo: "Crude", side: "GO" },
  { id: "v30", name: "KRITI BASTION", imo: "9543210", class: "Suezmax", status: "At Anchor", lat: 26.78, lon: 55.92, heading: 0, speed: "0.0 kn", cargo: "Crude", side: "PG" },
  { id: "v31", name: "ATLANTIC SPIRIT", imo: "9429871", class: "Panamax", status: "In Transit", lat: 26.18, lon: 56.74, heading: 155, speed: "10.7 kn", cargo: "Product", side: "GO" },
];

// ── VMAS SUZHOU vessel investigation mock data ──

const suzhouVesselProfile = {
  name: "VMAS SUZHOU",
  imo: "9322774",
  mmsi: "477362100",
  callSign: "VRGS9",
  flag: "Hong Kong, China",
  flagHistory: ["Hong Kong, China (2019–present)", "Panama (2014–2019)", "Mongolia (2011–2014)", "Cambodia (2006–2011)"],
  type: "Bulk Carrier",
  built: 2006,
  builder: "Oshima Shipbuilding, Japan",
  grossTonnage: 32987,
  deadweight: 56752,
  length: 190,
  beam: 32.26,
  class: "Handymax",
  status: "Active — In Transit",
  lastPort: "Cam Pha, Vietnam",
  nextPort: "Rizhao, China",
  lastInspection: "2025-08-14",
  detentions: 2,
};

const suzhouAISTrack = [
  { id: "t1", date: "2026-01-18", port: "Rizhao, China", lat: 35.38, lon: 119.53, event: "Departure", speed: "12.2 kn", status: "normal" },
  { id: "t2", date: "2026-01-23", port: "Open Sea — E. China Sea", lat: 30.12, lon: 124.88, event: "AIS Gap Start", speed: "0.0 kn", status: "dark" },
  { id: "t3", date: "2026-01-25", port: "Open Sea — E. China Sea", lat: 29.85, lon: 125.10, event: "AIS Gap End (42h)", speed: "11.8 kn", status: "warning" },
  { id: "t4", date: "2026-01-30", port: "Cam Pha, Vietnam", lat: 20.97, lon: 107.33, event: "Port Call — Loading", speed: "0.0 kn", status: "normal" },
  { id: "t5", date: "2026-02-05", port: "Cam Pha, Vietnam", lat: 20.97, lon: 107.33, event: "Departure", speed: "11.5 kn", status: "normal" },
  { id: "t6", date: "2026-02-10", port: "Offshore — S. China Sea", lat: 18.45, lon: 112.60, event: "STS Transfer Detected", speed: "2.1 kn", status: "critical" },
  { id: "t7", date: "2026-02-12", port: "Open Sea — S. China Sea", lat: 19.70, lon: 114.30, event: "AIS Gap Start", speed: "0.0 kn", status: "dark" },
  { id: "t8", date: "2026-02-14", port: "Open Sea — S. China Sea", lat: 20.10, lon: 115.05, event: "AIS Gap End (51h)", speed: "12.0 kn", status: "warning" },
  { id: "t9", date: "2026-02-18", port: "Qinzhou, China", lat: 21.60, lon: 108.60, event: "Port Call — Discharge", speed: "0.0 kn", status: "normal" },
  { id: "t10", date: "2026-02-24", port: "Qinzhou, China", lat: 21.60, lon: 108.60, event: "Departure", speed: "10.8 kn", status: "normal" },
  { id: "t11", date: "2026-03-02", port: "Cam Pha, Vietnam", lat: 20.97, lon: 107.33, event: "Port Call — Loading", speed: "0.0 kn", status: "normal" },
  { id: "t12", date: "2026-03-08", port: "Cam Pha, Vietnam", lat: 20.97, lon: 107.33, event: "Departure", speed: "11.9 kn", status: "normal" },
  { id: "t13", date: "2026-03-14", port: "En Route — Yellow Sea", lat: 32.50, lon: 122.80, event: "Current Position", speed: "12.4 kn", status: "normal" },
];

const suzhouOwnership = {
  registeredOwner: "Vast Ocean Shipping Ltd.",
  registeredOwnerCountry: "Hong Kong",
  beneficialOwner: "Suzhou Maritime Holdings Group",
  beneficialOwnerCountry: "China (PRC)",
  operator: "Victory Maritime Advisors S.A.",
  operatorCountry: "Panama",
  technicalManager: "Sino Ship Management Co.",
  technicalManagerCountry: "Shanghai, China",
  commercialManager: "Eastway Chartering Ltd.",
  commercialManagerCountry: "Singapore",
  pAndIClub: "Unknown / Not Listed",
  corporateLinks: [
    { entity: "Vast Ocean Shipping Ltd.", role: "Registered Owner", jurisdiction: "Hong Kong", risk: "Medium", note: "Shell company — no physical office identified" },
    { entity: "Suzhou Maritime Holdings Group", role: "Beneficial Owner", jurisdiction: "Suzhou, PRC", risk: "High", note: "Linked to sanctioned entity Hailong Energy Trading" },
    { entity: "Victory Maritime Advisors S.A.", role: "ISM Operator", jurisdiction: "Panama", risk: "High", note: "Manages 3 other flagged vessels" },
    { entity: "Sino Ship Management Co.", role: "Technical Manager", jurisdiction: "Shanghai", risk: "Medium", note: "Prior association with DPRK-linked fleet" },
    { entity: "Eastway Chartering Ltd.", role: "Commercial Manager", jurisdiction: "Singapore", risk: "Low", note: "Legitimate chartering firm" },
  ],
};

const suzhouSanctionsReview = {
  overallStatus: "Elevated Risk",
  directSanctions: false,
  indirectExposure: true,
  findings: [
    { source: "OFAC SDN List", status: "Not Listed", detail: "No direct match for IMO 9322774", severity: "clear" as const },
    { source: "EU Consolidated List", status: "Not Listed", detail: "No direct match", severity: "clear" as const },
    { source: "UN Security Council", status: "Not Listed", detail: "No direct match", severity: "clear" as const },
    { source: "OFAC — Indirect Link", status: "Flagged", detail: "Beneficial owner linked to Hailong Energy Trading (added OFAC 2025-06)", severity: "high" as const },
    { source: "IHS / Equasis", status: "Warning", detail: "4 flag changes since 2006; 2 detentions in 3 years", severity: "medium" as const },
    { source: "Windward / Pole Star", status: "Alert", detail: "2 STS transfers in dark zones, 93h total AIS gaps (90d)", severity: "high" as const },
    { source: "P&I Club", status: "Unknown", detail: "No verifiable P&I insurance on record", severity: "high" as const },
  ],
};

const suzhouRiskIndicators = [
  { indicator: "AIS Manipulation", score: 82, weight: "High", detail: "93h of AIS dark time in 90 days, 2 gap events", color: "#ef4444" },
  { indicator: "Sanctions Proximity", score: 78, weight: "High", detail: "Beneficial owner linked to OFAC-listed entity", color: "#ef4444" },
  { indicator: "STS Transfer Activity", score: 75, weight: "High", detail: "1 confirmed STS in unmonitored waters", color: "#f59e0b" },
  { indicator: "Flag State Risk", score: 68, weight: "Medium", detail: "4 flag changes — Mongolia, Cambodia history", color: "#f59e0b" },
  { indicator: "Ownership Opacity", score: 72, weight: "High", detail: "Shell owner, multi-layer corporate structure", color: "#f59e0b" },
  { indicator: "Port State Control", score: 55, weight: "Medium", detail: "2 detentions, last inspection Aug 2025", color: "#f59e0b" },
  { indicator: "Insurance Verification", score: 85, weight: "High", detail: "No verifiable P&I coverage", color: "#ef4444" },
  { indicator: "Vessel Age", score: 45, weight: "Low", detail: "Built 2006, 20 years old — moderate concern", color: "#00A1E1" },
];

// Density stats (from DensityMapRenderer)
const densityStats27Feb = dStats27Feb;
const densityStats02Mar = dStats02Mar;
const changeStats = cStats;

// ── Extended widget catalog with prompt-specific widgets ──

const EXTENDED_CATALOG: DashboardWidget[] = [
  // AIS density analysis
  { id: "density-map-feb27", type: "density-map-feb27", title: "AIS Density — 27 Feb 2026", category: "visualization", icon: "MapPin", domain: "maritime" },
  { id: "density-map-mar02", type: "density-map-mar02", title: "AIS Density — 02 Mar 2026", category: "visualization", icon: "MapPin", domain: "maritime" },
  { id: "density-change-map", type: "density-change-map", title: "Traffic Change Analysis", category: "visualization", icon: "Activity", domain: "maritime" },
  // VMAS SUZHOU investigation
  { id: "suzhou-exec-summary", type: "suzhou-exec-summary", title: "Executive Summary", category: "kpi", icon: "FileText", domain: "maritime" },
  { id: "suzhou-ais-map", type: "suzhou-ais-map", title: "AIS Track Map", category: "visualization", icon: "Globe", domain: "maritime" },
  { id: "suzhou-timeline", type: "suzhou-timeline", title: "Event Timeline", category: "dataset", icon: "Clock", domain: "maritime" },
  { id: "suzhou-ownership", type: "suzhou-ownership", title: "Ownership Analysis", category: "dataset", icon: "Users", domain: "maritime" },
  { id: "suzhou-sanctions", type: "suzhou-sanctions", title: "Sanctions Review", category: "dataset", icon: "Shield", domain: "maritime" },
  { id: "suzhou-risk-score", type: "suzhou-risk-score", title: "Risk Score & Indicators", category: "kpi", icon: "Target", domain: "maritime" },
  // AIS Activity — Strait of Hormuz
  { id: "hormuz-ais-kpi", type: "hormuz-ais-kpi", title: "AIS Activity Summary", category: "kpi", icon: "Gauge", domain: "maritime" },
  { id: "hormuz-strait-table", type: "hormuz-strait-table", title: "Strait Breakdown by Side", category: "dataset", icon: "Anchor", domain: "maritime" },
  { id: "hormuz-ais-map", type: "hormuz-ais-map", title: "AIS Vessel Position Map", category: "visualization", icon: "MapPin", domain: "maritime" },
  { id: "hormuz-tanker-list", type: "hormuz-tanker-list", title: "All Oil Tankers", category: "dataset", icon: "Database", domain: "maritime" },
  { id: "hormuz-cargo-pie", type: "hormuz-cargo-pie", title: "Cargo Type Split", category: "visualization", icon: "BarChart2", domain: "maritime" },
  // Production trends
  { id: "prod-trend-6m", type: "prod-trend-6m", title: "6-Month Production Trend", category: "visualization", icon: "TrendingUp", domain: "ep" },
  { id: "prod-trend-kpi", type: "prod-trend-kpi", title: "Production KPIs (6M)", category: "kpi", icon: "Gauge", domain: "ep" },
  // Underperforming wells
  { id: "underperform-table", type: "underperform-table", title: "Underperforming Wells", category: "dataset", icon: "AlertTriangle", domain: "ep" },
  { id: "underperform-bar", type: "underperform-bar", title: "Well Efficiency Comparison", category: "visualization", icon: "BarChart2", domain: "ep" },
  // Reservoir simulation
  { id: "reservoir-forecast", type: "reservoir-forecast", title: "Reservoir Simulation Forecast", category: "visualization", icon: "Activity", domain: "ep" },
  { id: "reservoir-kpi", type: "reservoir-kpi", title: "Forecast KPIs", category: "kpi", icon: "Gauge", domain: "ep" },
  // Vessel route history
  { id: "vessel-route-table", type: "vessel-route-table", title: "Vessel Route Log", category: "dataset", icon: "Anchor", domain: "maritime" },
  { id: "vessel-route-kpi", type: "vessel-route-kpi", title: "Vessel Tracking KPIs", category: "kpi", icon: "Ship", domain: "maritime" },
  // AIS gaps
  { id: "ais-gap-table", type: "ais-gap-table", title: "AIS Gaps by Region", category: "dataset", icon: "MapPin", domain: "maritime" },
  { id: "ais-gap-bar", type: "ais-gap-bar", title: "AIS Gap Frequency", category: "visualization", icon: "ShieldAlert", domain: "maritime" },
  // Sanction encounters
  { id: "sanction-table", type: "sanction-table", title: "Sanction-Risk Encounters", category: "dataset", icon: "AlertTriangle", domain: "maritime" },
  { id: "sanction-kpi", type: "sanction-kpi", title: "Sanction Risk KPIs", category: "kpi", icon: "ShieldAlert", domain: "maritime" },
  // Vessel near rigs
  { id: "vessel-rig-table", type: "vessel-rig-table", title: "Vessel Activity Near Rigs", category: "dataset", icon: "Anchor", domain: "general" },
  { id: "vessel-rig-kpi", type: "vessel-rig-kpi", title: "Rig Proximity KPIs", category: "kpi", icon: "Gauge", domain: "general" },
  // Key insights
  { id: "insights-summary", type: "insights-summary", title: "Key Insights Summary", category: "dataset", icon: "Zap", domain: "general" },
  // Port traffic YoY
  { id: "port-traffic-yoy-chart", type: "port-traffic-yoy-chart", title: "Port Traffic Year-over-Year", category: "visualization", icon: "BarChart2", domain: "maritime" },
  { id: "port-traffic-kpi", type: "port-traffic-kpi", title: "Port Traffic KPIs", category: "kpi", icon: "Gauge", domain: "maritime" },
  { id: "port-traffic-table", type: "port-traffic-table", title: "Top Ports by Volume Change", category: "dataset", icon: "Anchor", domain: "maritime" },
  // E&P Development Activity — Permian Basin
  { id: "dev-property-map", type: "dev-property-map", title: "Property Location & Nearby Wells", category: "visualization", icon: "MapPin", domain: "ep" },
  { id: "dev-property-details", type: "dev-property-details", title: "Property Details", category: "dataset", icon: "FileText", domain: "ep" },
  { id: "dev-activity-kpi", type: "dev-activity-kpi", title: "Development Activity Summary", category: "kpi", icon: "Gauge", domain: "ep" },
  { id: "dev-drilling-chart", type: "dev-drilling-chart", title: "Drilling Activity (12-Month)", category: "visualization", icon: "Activity", domain: "ep" },
  { id: "dev-nearby-wells", type: "dev-nearby-wells", title: "Nearby Well Performance", category: "dataset", icon: "Database", domain: "ep" },
  // E&P Production Data — follow-up from development activity
  { id: "prod-well-inventory", type: "prod-well-inventory", title: "Well Inventory", category: "dataset", icon: "Database", domain: "ep" },
  { id: "prod-lease-production", type: "prod-lease-production", title: "Lease Production — Daily Rates", category: "visualization", icon: "TrendingUp", domain: "ep" },
  { id: "prod-decline-curve", type: "prod-decline-curve", title: "Decline Curve — Per Well Average", category: "visualization", icon: "Activity", domain: "ep" },
];

// ── Domain detection ──

const EP_KEYWORDS = [
  "production", "well", "reservoir", "decline", "drilling", "oil", "gas",
  "pressure", "water cut", "offset well", "underperform", "completion",
  "workover", "stimulation", "injection", "recovery", "barrel", "bopd",
];
const MARITIME_KEYWORDS = [
  "vessel", "ship", "maritime", "ais", "spoofing", "sanction", "route",
  "dark", "imo", "flag", "port", "cargo", "tanker", "anchor", "fleet",
  "sts transfer", "rendezvous", "going dark",
];

function detectDomain(prompt: string): WidgetDomain {
  const p = prompt.toLowerCase();
  const epScore = EP_KEYWORDS.filter(k => p.includes(k)).length;
  const maritimeScore = MARITIME_KEYWORDS.filter(k => p.includes(k)).length;
  if (epScore > 0 && maritimeScore === 0) return "ep";
  if (maritimeScore > 0 && epScore === 0) return "maritime";
  if (epScore > maritimeScore) return "ep";
  if (maritimeScore > epScore) return "maritime";
  return "general";
}

// ── Prompt → widget preset mapping ──

function getWidgetsForPrompt(prompt: string): DashboardWidget[] {
  const p = prompt.toLowerCase();

  // AIS density / transit density / heatmap / AIS traffic in Persian Gulf region
  if (
    (p.includes("density") && (p.includes("ais") || p.includes("transit") || p.includes("traffic"))) ||
    (p.includes("heatmap") && (p.includes("vessel") || p.includes("ais") || p.includes("traffic"))) ||
    (p.includes("traffic") && p.includes("change") && (p.includes("persian") || p.includes("hormuz") || p.includes("gulf"))) ||
    (p.includes("ais") && p.includes("traffic") && (p.includes("persian") || p.includes("gulf") || p.includes("oman") || p.includes("hormuz")))
  ) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "density-map-feb27")!,
      EXTENDED_CATALOG.find(w => w.id === "density-map-mar02")!,
      EXTENDED_CATALOG.find(w => w.id === "density-change-map")!,
    ];
  }

  // VMAS SUZHOU vessel investigation
  if (p.includes("vmas suzhou") || p.includes("9322774") || (p.includes("investigate") && p.includes("suzhou"))) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "suzhou-exec-summary")!,
      EXTENDED_CATALOG.find(w => w.id === "suzhou-ais-map")!,
      EXTENDED_CATALOG.find(w => w.id === "suzhou-timeline")!,
      EXTENDED_CATALOG.find(w => w.id === "suzhou-ownership")!,
      EXTENDED_CATALOG.find(w => w.id === "suzhou-sanctions")!,
      EXTENDED_CATALOG.find(w => w.id === "suzhou-risk-score")!,
    ];
  }

  // AIS activity / Strait of Hormuz
  if ((p.includes("ais") && (p.includes("activity") || p.includes("summary"))) || (p.includes("hormuz") && (p.includes("tanker") || p.includes("vessel") || p.includes("oil"))) || (p.includes("strait") && p.includes("hormuz"))) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "hormuz-ais-kpi")!,
      EXTENDED_CATALOG.find(w => w.id === "hormuz-strait-table")!,
      EXTENDED_CATALOG.find(w => w.id === "hormuz-ais-map")!,
      EXTENDED_CATALOG.find(w => w.id === "hormuz-tanker-list")!,
      EXTENDED_CATALOG.find(w => w.id === "hormuz-cargo-pie")!,
    ];
  }

  // E&P Hyperion context-driven — well performance/analysis in a specific region (Permian, etc.)
  if (
    (p.includes("well") && p.includes("performance") && (p.includes("permian") || p.includes("nm") || p.includes("tx") || p.includes("basin"))) ||
    (p.includes("active") && p.includes("well") && (p.includes("permian") || p.includes("region"))) ||
    (p.includes("analyze") && p.includes("well") && (p.includes("permian") || p.includes("nm")))
  ) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "dev-property-map")!,
      EXTENDED_CATALOG.find(w => w.id === "dev-nearby-wells")!,
      EXTENDED_CATALOG.find(w => w.id === "dev-activity-kpi")!,
      EXTENDED_CATALOG.find(w => w.id === "dev-drilling-chart")!,
    ];
  }

  // E&P Development Activity — Permian Basin
  if (
    (p.includes("development") && (p.includes("activity") || p.includes("around") || p.includes("near"))) ||
    (p.includes("drilling") && p.includes("activity") && (p.includes("permian") || p.includes("basin") || p.includes("area") || p.includes("region"))) ||
    (p.includes("what") && p.includes("development") && (p.includes("permian") || p.includes("midland") || p.includes("delaware"))) ||
    (p.includes("development") && (p.includes("permian") || p.includes("midland") || p.includes("delaware"))) ||
    (p.includes("nearby") && p.includes("well") && (p.includes("permian") || p.includes("property")))
  ) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "dev-property-map")!,
      EXTENDED_CATALOG.find(w => w.id === "dev-activity-kpi")!,
      EXTENDED_CATALOG.find(w => w.id === "dev-drilling-chart")!,
      EXTENDED_CATALOG.find(w => w.id === "dev-nearby-wells")!,
    ];
  }

  // E&P Production data for nearby wells (follow-up from development activity)
  if (
    (p.includes("production data") && (p.includes("within") || p.includes("nearby") || p.includes("wells") || p.includes("area"))) ||
    (p.includes("production") && p.includes("nearby") && p.includes("well")) ||
    (p.includes("show production") && (p.includes("2 mile") || p.includes("mile") || p.includes("property")))
  ) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "prod-well-inventory")!,
      EXTENDED_CATALOG.find(w => w.id === "prod-lease-production")!,
      EXTENDED_CATALOG.find(w => w.id === "prod-decline-curve")!,
    ];
  }

  // E&P follow-ups
  if (p.includes("production trend") || p.includes("trends over")) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "prod-trend-6m")!,
      EXTENDED_CATALOG.find(w => w.id === "prod-trend-kpi")!,
      WIDGET_CATALOG.find(w => w.id === "output-breakdown")!,
    ];
  }
  if (p.includes("underperform")) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "underperform-bar")!,
      EXTENDED_CATALOG.find(w => w.id === "underperform-table")!,
      WIDGET_CATALOG.find(w => w.id === "kpi-summary")!,
    ];
  }
  if (p.includes("reservoir") || p.includes("simulation forecast")) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "reservoir-forecast")!,
      EXTENDED_CATALOG.find(w => w.id === "reservoir-kpi")!,
      WIDGET_CATALOG.find(w => w.id === "decline-curve")!,
    ];
  }
  // Maritime follow-ups
  if (p.includes("vessel route") || p.includes("track vessel")) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "vessel-route-table")!,
      EXTENDED_CATALOG.find(w => w.id === "vessel-route-kpi")!,
      WIDGET_CATALOG.find(w => w.id === "vessel-activity")!,
    ];
  }
  if (p.includes("ais gap")) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "ais-gap-bar")!,
      EXTENDED_CATALOG.find(w => w.id === "ais-gap-table")!,
      WIDGET_CATALOG.find(w => w.id === "spoofing-trend")!,
    ];
  }
  if (p.includes("sanction")) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "sanction-table")!,
      EXTENDED_CATALOG.find(w => w.id === "sanction-kpi")!,
      WIDGET_CATALOG.find(w => w.id === "vessel-activity")!,
    ];
  }
  // Port traffic year-over-year
  if ((p.includes("port traffic") || p.includes("port volume")) && (p.includes("year") || p.includes("yoy") || p.includes("compare"))) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "port-traffic-yoy-chart")!,
      EXTENDED_CATALOG.find(w => w.id === "port-traffic-kpi")!,
      EXTENDED_CATALOG.find(w => w.id === "port-traffic-table")!,
    ];
  }
  // Cross-domain follow-ups
  if (p.includes("vessel activity near") || p.includes("near rig")) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "vessel-rig-table")!,
      EXTENDED_CATALOG.find(w => w.id === "vessel-rig-kpi")!,
      WIDGET_CATALOG.find(w => w.id === "vessel-activity")!,
    ];
  }
  if (p.includes("summarize") || p.includes("key insight")) {
    return [
      EXTENDED_CATALOG.find(w => w.id === "insights-summary")!,
      WIDGET_CATALOG.find(w => w.id === "kpi-summary")!,
    ];
  }
  // Initial suggested prompts — E&P
  if (p.includes("decline curve")) {
    return [
      WIDGET_CATALOG.find(w => w.id === "decline-curve")!,
      WIDGET_CATALOG.find(w => w.id === "kpi-summary")!,
      WIDGET_CATALOG.find(w => w.id === "production-table")!,
    ];
  }
  if (p.includes("compare production") || p.includes("offset well")) {
    return [
      WIDGET_CATALOG.find(w => w.id === "production-overview")!,
      WIDGET_CATALOG.find(w => w.id === "pressure-water")!,
      WIDGET_CATALOG.find(w => w.id === "kpi-summary")!,
    ];
  }
  // Initial suggested prompts — Maritime
  if (p.includes("spoofing detection")) {
    return [
      WIDGET_CATALOG.find(w => w.id === "spoofing-trend")!,
      WIDGET_CATALOG.find(w => w.id === "vessel-activity")!,
      EXTENDED_CATALOG.find(w => w.id === "sanction-kpi")!,
    ];
  }
  if (p.includes("vessels going dark") || p.includes("going dark")) {
    return [
      WIDGET_CATALOG.find(w => w.id === "vessel-activity")!,
      WIDGET_CATALOG.find(w => w.id === "spoofing-trend")!,
      EXTENDED_CATALOG.find(w => w.id === "ais-gap-table")!,
    ];
  }
  // Export prompt - keep current widgets
  if (p.includes("export")) {
    return [];
  }
  // Default fallback — detect domain and return relevant defaults
  const domain = detectDomain(prompt);
  if (domain === "maritime") {
    return [
      WIDGET_CATALOG.find(w => w.id === "vessel-activity")!,
      WIDGET_CATALOG.find(w => w.id === "spoofing-trend")!,
      WIDGET_CATALOG.find(w => w.id === "kpi-summary")!,
    ];
  }
  return [
    WIDGET_CATALOG.find(w => w.id === "production-overview")!,
    WIDGET_CATALOG.find(w => w.id === "kpi-summary")!,
    WIDGET_CATALOG.find(w => w.id === "pressure-water")!,
  ];
}

// ── Tailored follow-up suggestions per prompt context ──

interface FollowUpSuggestion {
  text: string;
  domain: "ep" | "maritime";
  icon: "vessel" | "drill";
  description: string;
}

function getFollowUpSuggestions(prompt: string): FollowUpSuggestion[] {
  const p = prompt.toLowerCase();

  // AIS density / traffic heatmap
  if (
    (p.includes("density") && (p.includes("ais") || p.includes("transit") || p.includes("traffic"))) ||
    (p.includes("heatmap") && (p.includes("vessel") || p.includes("ais") || p.includes("traffic"))) ||
    (p.includes("traffic") && p.includes("change"))
  ) {
    return [
      { text: "Show all oil tankers currently transiting the Strait of Hormuz", domain: "maritime", icon: "vessel", description: "View live AIS positions and vessel details" },
      { text: "Identify vessels that went dark in the Persian Gulf this week", domain: "maritime", icon: "vessel", description: "Detect AIS gap events and suspicious behavior" },
      { text: "Compare traffic density with spoofing incident overlay", domain: "maritime", icon: "vessel", description: "Correlate high-traffic zones with anomaly detections" },
      { text: "Show AIS gap frequency by region for the last 30 days", domain: "maritime", icon: "vessel", description: "Regional breakdown of signal loss events" },
    ];
  }

  // VMAS SUZHOU investigation
  if (p.includes("vmas suzhou") || p.includes("9322774") || (p.includes("investigate") && p.includes("suzhou"))) {
    return [
      { text: "Show all vessels operated by Victory Maritime Advisors S.A.", domain: "maritime", icon: "vessel", description: "Cross-reference the operator's full fleet" },
      { text: "Check sanctions exposure for Hailong Energy Trading", domain: "maritime", icon: "vessel", description: "Deep-dive into the flagged beneficial owner link" },
      { text: "Map all STS transfer locations in the South China Sea (90d)", domain: "maritime", icon: "vessel", description: "Visualize ship-to-ship activity in the region" },
      { text: "Compare VMAS SUZHOU AIS gaps against fleet average", domain: "maritime", icon: "vessel", description: "Benchmark dark activity for this vessel class" },
      { text: "List all port state control detentions for IMO 9322774", domain: "maritime", icon: "vessel", description: "Review inspection and detention history" },
    ];
  }

  // AIS activity / Strait of Hormuz
  if ((p.includes("ais") && (p.includes("activity") || p.includes("summary"))) || (p.includes("hormuz") && (p.includes("tanker") || p.includes("vessel") || p.includes("oil"))) || (p.includes("strait") && p.includes("hormuz"))) {
    return [
      { text: "Show AIS traffic density heatmap for the Persian Gulf and Gulf of Oman", domain: "maritime", icon: "vessel", description: "Pixel-grid density visualization of vessel positions" },
      { text: "Flag any sanctioned vessels currently near the Strait of Hormuz", domain: "maritime", icon: "vessel", description: "Cross-check live positions against sanctions lists" },
      { text: "Investigate FRONT JAGUAR — VLCC in transit, IMO 9328104", domain: "maritime", icon: "vessel", description: "Full vessel profile, ownership, and risk assessment" },
      { text: "Show spoofing detection trends for the Strait of Hormuz this month", domain: "maritime", icon: "vessel", description: "AIS manipulation alerts in the chokepoint" },
      { text: "Compare Hormuz tanker volumes week-over-week", domain: "maritime", icon: "vessel", description: "Track throughput changes for crude and product tankers" },
    ];
  }

  // E&P Development Activity
  if (
    (p.includes("development") && (p.includes("activity") || p.includes("around") || p.includes("near"))) ||
    (p.includes("drilling") && p.includes("activity") && (p.includes("permian") || p.includes("basin") || p.includes("area"))) ||
    (p.includes("development") && (p.includes("permian") || p.includes("midland") || p.includes("delaware")))
  ) {
    return [
      { text: "Show production data for wells within 2 miles of this property", domain: "ep", icon: "drill", description: "Monthly oil, gas, and water production for nearby completions" },
      { text: "Compare well performance by operator in this area", domain: "ep", icon: "drill", description: "Benchmark IP rates and EUR across operators" },
      { text: "Show completion details and frac design for nearby wells", domain: "ep", icon: "drill", description: "Lateral length, proppant loading, and stage count analysis" },
      { text: "What permits have been filed in this section in the last 6 months?", domain: "ep", icon: "drill", description: "Recent drilling permit activity and planned wells" },
      { text: "Run decline curve analysis on the top producing offset wells", domain: "ep", icon: "drill", description: "Arps hyperbolic decline fit and EUR projections" },
    ];
  }

  // Production trend
  if (p.includes("production trend") || p.includes("trends over")) {
    return [
      { text: "Which wells are underperforming against type curves?", domain: "ep", icon: "drill", description: "Identify wells declining faster than expected" },
      { text: "Run reservoir simulation forecast for the next 5 years", domain: "ep", icon: "drill", description: "P10/P50/P90 probabilistic production outlook" },
      { text: "Show decline curve analysis for the top producing wells", domain: "ep", icon: "drill", description: "Arps hyperbolic fit and EUR estimates" },
      { text: "Compare production by completion type", domain: "ep", icon: "drill", description: "Frac stage count vs output correlation" },
    ];
  }

  // Underperforming wells
  if (p.includes("underperform")) {
    return [
      { text: "Show stimulation and workover history for flagged wells", domain: "ep", icon: "drill", description: "Review intervention records and effectiveness" },
      { text: "Run decline curve analysis on underperforming wells", domain: "ep", icon: "drill", description: "Project remaining reserves at current rates" },
      { text: "Compare offset well performance in the same formation", domain: "ep", icon: "drill", description: "Benchmark against nearby completions" },
      { text: "Estimate production uplift from re-completion scenarios", domain: "ep", icon: "drill", description: "Model expected gains from intervention" },
    ];
  }

  // Reservoir simulation
  if (p.includes("reservoir") || p.includes("simulation forecast")) {
    return [
      { text: "Show 6-month production trend leading into this forecast", domain: "ep", icon: "drill", description: "Historical context for the simulation inputs" },
      { text: "Which wells contribute most to the P50 decline?", domain: "ep", icon: "drill", description: "Sensitivity analysis by well" },
      { text: "Model the impact of adding 3 infill wells", domain: "ep", icon: "drill", description: "Scenario planning for development decisions" },
    ];
  }

  // Vessel route
  if (p.includes("vessel route") || p.includes("track vessel")) {
    return [
      { text: "Show AIS gap analysis for this vessel's route", domain: "maritime", icon: "vessel", description: "Identify dark periods and signal anomalies" },
      { text: "Check if this vessel had any STS transfers en route", domain: "maritime", icon: "vessel", description: "Detect ship-to-ship cargo operations" },
      { text: "Cross-reference port calls with sanction-risk jurisdictions", domain: "maritime", icon: "vessel", description: "Flag visits to high-risk ports" },
    ];
  }

  // AIS gaps
  if (p.includes("ais gap")) {
    return [
      { text: "Show vessels with the longest dark periods this month", domain: "maritime", icon: "vessel", description: "Rank by total hours of AIS silence" },
      { text: "Overlay AIS gaps on traffic density to find dark zones", domain: "maritime", icon: "vessel", description: "Spatial correlation of gaps and traffic" },
      { text: "Investigate the vessel with the most gap events", domain: "maritime", icon: "vessel", description: "Full profile and behavioral analysis" },
    ];
  }

  // Sanctions
  if (p.includes("sanction")) {
    return [
      { text: "Show all STS transfers involving flagged vessels (30d)", domain: "maritime", icon: "vessel", description: "Detect sanctions evasion through cargo transfers" },
      { text: "Map sanction-risk vessel positions in real time", domain: "maritime", icon: "vessel", description: "Live geographic overlay of flagged fleet" },
      { text: "Investigate CARGO VIPER — Critical risk, dark rendezvous", domain: "maritime", icon: "vessel", description: "Full ownership and behavioral investigation" },
    ];
  }

  // Spoofing
  if (p.includes("spoofing detection")) {
    return [
      { text: "Show AIS gap frequency by region for the last 30 days", domain: "maritime", icon: "vessel", description: "Regional breakdown of signal loss events" },
      { text: "List all vessels flagged for position manipulation this week", domain: "maritime", icon: "vessel", description: "GPS spoofing and location falsification alerts" },
      { text: "Cross-reference spoofing alerts with sanction-risk vessels", domain: "maritime", icon: "vessel", description: "Check if flagged vessels appear on watch lists" },
    ];
  }

  // Vessels going dark
  if (p.includes("vessels going dark") || p.includes("going dark")) {
    return [
      { text: "Show AIS traffic density heatmap for dark event hotspots", domain: "maritime", icon: "vessel", description: "Identify geographic clusters of AIS gaps" },
      { text: "Investigate the longest dark event vessel this week", domain: "maritime", icon: "vessel", description: "Full vessel profile and behavioral timeline" },
      { text: "Check sanction-risk exposure for dark fleet vessels", domain: "maritime", icon: "vessel", description: "Cross-match dark activity with sanctions data" },
    ];
  }

  // Default fallback based on domain
  const domain = detectDomain(prompt);
  if (domain === "maritime") {
    return [
      { text: "Show AIS traffic density heatmap for the Persian Gulf", domain: "maritime", icon: "vessel", description: "Visualize vessel concentration patterns" },
      { text: "Identify vessels going dark in the last 7 days", domain: "maritime", icon: "vessel", description: "Detect AIS signal loss events" },
      { text: "Review sanction-risk vessel encounters this month", domain: "maritime", icon: "vessel", description: "Flag high-risk vessel interactions" },
    ];
  }
  return [
    { text: "Show production trends over the last 6 months", domain: "ep", icon: "drill", description: "Track oil, gas, and water output" },
    { text: "Which wells are underperforming against type curves?", domain: "ep", icon: "drill", description: "Identify efficiency gaps" },
    { text: "Run reservoir simulation forecast for the next 5 years", domain: "ep", icon: "drill", description: "Probabilistic production outlook" },
  ];
}

const ITEM_TYPE = "DASHBOARD_WIDGET";
const PALETTE_ITEM_TYPE = "PALETTE_WIDGET";

// ── Drag & Drop Widget Card ──

function DraggableDashboardCard({
  widget,
  index,
  moveCard,
  onDelete,
  onRename,
  onDrillDown,
  overrideData,
}: {
  widget: DashboardWidget;
  index: number;
  moveCard: (dragIndex: number, hoverIndex: number) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, newTitle: string) => void;
  onDrillDown: (widget: DashboardWidget) => void;
  overrideData?: Record<string, string | number>[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const ellipsisRef = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(widget.title);
  const [ellipsisOpen, setEllipsisOpen] = useState(false);
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, [isEditing]);

  useEffect(() => {
    if (!ellipsisOpen) return;
    function handleClick(e: MouseEvent) {
      if (ellipsisRef.current && !ellipsisRef.current.contains(e.target as Node)) setEllipsisOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [ellipsisOpen]);

  const commitRename = () => {
    const trimmed = editTitle.trim();
    if (trimmed && trimmed !== widget.title) {
      onRename(widget.id, trimmed);
    } else {
      setEditTitle(widget.title);
    }
    setIsEditing(false);
  };

  const [{ isDragging }, drag, preview] = useDrag({
    type: ITEM_TYPE,
    item: () => ({ id: widget.id, index }),
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [{ isOver }, drop] = useDrop({
    accept: ITEM_TYPE,
    hover(item: { id: string; index: number }, monitor) {
      if (!ref.current) return;
      const dragIndex = item.index;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) return;

      const hoverBoundingRect = ref.current.getBoundingClientRect();
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      if (!clientOffset) return;
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) return;
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) return;

      moveCard(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  preview(drop(ref));

  return (
    <div
      ref={ref}
      className={cn(
        "group rounded-[14px] transition-all duration-200 overflow-hidden",
        isDark ? "bg-[#1a2830]" : "bg-white",
        isDragging
          ? "opacity-40 shadow-lg scale-[0.98] border border-[#00A1E1]"
          : isOver
          ? "border border-[#00A1E1]/50 shadow-md"
          : isDark
          ? "border border-white/10 hover:shadow-sm"
          : "border border-[#d1d9de] hover:shadow-sm"
      )}
    >
      {/* Card header */}
      <div className={cn("flex items-center justify-between px-3 h-[43px] border-b", isDark ? "border-white/8" : "border-[#edf3f5]")}>
        <div className="flex items-center gap-2 min-w-0">
          <div
            ref={(node) => { drag(node); }}
            className={cn("cursor-grab active:cursor-grabbing p-1 -ml-1 transition-colors", isDark ? "text-white/25 hover:text-white/50" : "text-[#00171F]/25 hover:text-[#00171F]/50")}
          >
            <GripVertical size={14} />
          </div>
          <span className="text-[#00A1E1]">{iconMap[widget.icon]}</span>
          {isEditing ? (
            <input
              ref={titleInputRef}
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={commitRename}
              onKeyDown={(e) => {
                if (e.key === "Enter") commitRename();
                if (e.key === "Escape") { setEditTitle(widget.title); setIsEditing(false); }
              }}
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              className={cn(
                "text-[14px] font-semibold leading-4 bg-transparent border-b-2 border-[#00A1E1] outline-none px-0.5 w-full min-w-0",
                isDark ? "text-[#e0e8ec]" : "text-[#00171F]"
              )}
            />
          ) : (
            <div className="group/title flex items-center gap-1.5 min-w-0 cursor-default">
              <h4
                className={cn("text-[14px] font-semibold truncate leading-4", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}
                onDoubleClick={(e) => { e.stopPropagation(); setEditTitle(widget.title); setIsEditing(true); }}
              >{widget.title}</h4>
              <button
                onClick={(e) => { e.stopPropagation(); setEditTitle(widget.title); setIsEditing(true); }}
                onMouseDown={(e) => e.stopPropagation()}
                className={cn(
                  "shrink-0 p-0.5 rounded opacity-0 group-hover/title:opacity-100 transition-opacity duration-100",
                  isDark ? "text-white/30 hover:text-white/60" : "text-[#00171F]/25 hover:text-[#00171F]/50"
                )}
              >
                <Pencil size={11} />
              </button>
            </div>
          )}
        </div>
        <div className="flex items-center gap-0.5">
          {/* Dataset / View raw data */}
          <div className="relative group/rawdata">
            <button
              onClick={(e) => { e.stopPropagation(); onDrillDown(widget); }}
              onMouseDown={(e) => e.stopPropagation()}
              className={cn(
                "p-1 rounded transition-all",
                isDark
                  ? "text-white/25 hover:text-[#0DC0D4] hover:bg-[#0DC0D4]/10"
                  : "text-[#00171F]/20 hover:text-[#0DC0D4] hover:bg-[#0DC0D4]/5"
              )}
            >
              <Database size={12} />
            </button>
            <div className={cn(
              "absolute top-full left-1/2 -translate-x-1/2 mt-1.5 px-2 py-1 rounded-md text-[11px] font-medium whitespace-nowrap pointer-events-none opacity-0 group-hover/rawdata:opacity-100 transition-opacity duration-100 z-50 shadow-lg",
              isDark ? "bg-[#e0e8ec] text-[#0f1a20]" : "bg-[#00171F] text-white"
            )}>View raw data</div>
          </div>

          {/* Ellipsis menu */}
          <div ref={ellipsisRef} className="relative group/ellipsis">
            <button
              onClick={(e) => { e.stopPropagation(); setEllipsisOpen(!ellipsisOpen); }}
              onMouseDown={(e) => e.stopPropagation()}
              className={cn(
                "p-1 rounded transition-all",
                isDark
                  ? "text-white/25 hover:text-white/60 hover:bg-white/5"
                  : "text-[#00171F]/20 hover:text-[#00171F]/50 hover:bg-[#EDF3F5]"
              )}
            >
              <MoreHorizontal size={14} />
            </button>
            <div className={cn(
              "absolute top-full right-0 mt-1.5 px-2 py-1 rounded-md text-[11px] font-medium whitespace-nowrap pointer-events-none opacity-0 transition-opacity duration-100 z-50 shadow-lg",
              ellipsisOpen ? "opacity-0" : "group-hover/ellipsis:opacity-100",
              isDark ? "bg-[#e0e8ec] text-[#0f1a20]" : "bg-[#00171F] text-white"
            )}>More options</div>
            {ellipsisOpen && (
              <div
                className={cn("absolute right-0 top-full mt-1 w-[140px] rounded-lg shadow-lg z-50 py-1 border overflow-hidden", isDark ? "bg-[#1a2830] border-white/10" : "bg-white border-[#d1d9de]")}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
              >
                <button
                  className={cn("w-full flex items-center gap-2.5 px-3 py-2 text-[12px] transition-colors", isDark ? "text-white/70 hover:bg-white/8" : "text-[#00171F]/70 hover:bg-[#EDF3F5]")}
                  onClick={() => { setEllipsisOpen(false); setEditTitle(widget.title); setIsEditing(true); }}
                >
                  <Pencil size={13} className={isDark ? "text-white/40" : "text-[#00171F]/40"} />
                  Edit name
                </button>
                <button
                  className={cn("w-full flex items-center gap-2.5 px-3 py-2 text-[12px] transition-colors", isDark ? "text-white/70 hover:bg-white/8" : "text-[#00171F]/70 hover:bg-[#EDF3F5]")}
                  onClick={() => { setEllipsisOpen(false); onDelete(widget.id); }}
                >
                  <EyeOff size={13} className={isDark ? "text-white/40" : "text-[#00171F]/40"} />
                  Hide
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        <WidgetContent type={widget.type} overrideData={overrideData} />
      </div>
    </div>
  );
}

// ── Widget content renderer ──

function WidgetContent({ type, overrideData }: { type: string; overrideData?: Record<string, string | number>[] }) {
  const gradientId = useId().replace(/:/g, "");
  const { isDark } = useTheme();

  const hasOverride = !!overrideData;

  // Use override data if available for production-based widgets
  const effectiveProductionData = overrideData
    ? overrideData.map(r => ({ date: String(r["Date"] ?? r["date"] ?? ""), oil: Number(r["Oil (bbl/d)"] ?? r["oil"] ?? 0), gas: Number(r["Gas (mcf/d)"] ?? r["gas"] ?? 0), water: Number(r["Water (bbl/d)"] ?? r["water"] ?? 0), pressure: Number(r["Pressure (psi)"] ?? r["pressure"] ?? 0) }))
    : productionData;

  // Merged data with original values for before/after comparison
  const comparisonData = hasOverride
    ? effectiveProductionData.map((d, i) => ({
        ...d,
        origOil: productionData[i]?.oil ?? d.oil,
        origGas: productionData[i]?.gas ?? d.gas,
        origWater: productionData[i]?.water ?? d.water,
        origPressure: productionData[i]?.pressure ?? d.pressure,
      }))
    : effectiveProductionData;

  switch (type) {
    case "production-area":
      return (
        <div className="h-[180px]">
          {hasOverride && <div className="flex items-center gap-3 mb-1 px-1"><span className="text-[9px] font-medium text-[#00E96C] flex items-center gap-1"><span className="inline-block w-3 h-[2px] bg-[#00E96C]" /> Modified</span><span className="text-[9px] text-[#00171F]/30 flex items-center gap-1"><span className="inline-block w-3 h-[2px] border-t border-dashed border-[#00171F]/25" /> Original</span></div>}
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={comparisonData}>
              <defs key="defs-prod">
                <linearGradient id={`dColorOil${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00E96C" stopOpacity={hasOverride ? 0.4 : 0.3} />
                  <stop offset="95%" stopColor="#00E96C" stopOpacity={0} />
                </linearGradient>
                <linearGradient id={`dColorGas${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00A1E1" stopOpacity={hasOverride ? 0.4 : 0.3} />
                  <stop offset="95%" stopColor="#00A1E1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#EDF3F5" />
              <XAxis key="xaxis" dataKey="date" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <YAxis key="yaxis" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <Tooltip key="tooltip" contentStyle={{ backgroundColor: "#fff", borderColor: "#d1d9de", fontSize: "11px", borderRadius: "8px" }} />
              {hasOverride && <Area key="origOil" type="monotone" dataKey="origOil" stroke="#00171F" strokeWidth={1} strokeDasharray="4 3" strokeOpacity={0.2} fillOpacity={0} fill="none" name="Oil (original)" />}
              {hasOverride && <Area key="origGas" type="monotone" dataKey="origGas" stroke="#00171F" strokeWidth={1} strokeDasharray="4 3" strokeOpacity={0.2} fillOpacity={0} fill="none" name="Gas (original)" />}
              <Area key="oil" type="monotone" dataKey="oil" stroke="#00E96C" strokeWidth={hasOverride ? 2.5 : 1} fillOpacity={1} fill={`url(#dColorOil${gradientId})`} name="Oil (modified)" />
              <Area key="gas" type="monotone" dataKey="gas" stroke="#00A1E1" strokeWidth={hasOverride ? 2.5 : 1} fillOpacity={1} fill={`url(#dColorGas${gradientId})`} name="Gas (modified)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      );

    case "pressure-bar":
      return (
        <div className="h-[180px]">
          {hasOverride && <div className="flex items-center gap-3 mb-1 px-1"><span className="text-[9px] font-medium text-[#6366f1] flex items-center gap-1"><span className="inline-block w-3 h-2 bg-[#6366f1] rounded-sm" /> Modified</span><span className="text-[9px] text-[#00171F]/30 flex items-center gap-1"><span className="inline-block w-3 h-2 bg-[#00171F]/10 rounded-sm border border-dashed border-[#00171F]/20" /> Original</span></div>}
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData}>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#EDF3F5" />
              <XAxis key="xaxis" dataKey="date" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <YAxis key="yaxis-left" yAxisId="left" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <YAxis key="yaxis-right" yAxisId="right" orientation="right" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <Tooltip key="tooltip" contentStyle={{ backgroundColor: "#fff", borderColor: "#d1d9de", fontSize: "11px", borderRadius: "8px" }} />
              <Legend key="legend" wrapperStyle={{ fontSize: "10px" }} />
              {hasOverride && <Bar key="origPressure" yAxisId="left" dataKey="origPressure" fill="#00171F" fillOpacity={0.08} radius={[3, 3, 0, 0]} name="Pressure (original)" />}
              <Bar key="pressure" yAxisId="left" dataKey="pressure" fill="#6366f1" radius={[3, 3, 0, 0]} name={hasOverride ? "Pressure (modified)" : "pressure"} />
              {hasOverride && <Bar key="origWater" yAxisId="right" dataKey="origWater" fill="#00171F" fillOpacity={0.08} radius={[3, 3, 0, 0]} name="Water (original)" />}
              <Bar key="water" yAxisId="right" dataKey="water" fill="#ef4444" radius={[3, 3, 0, 0]} name={hasOverride ? "Water (modified)" : "water"} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      );

    case "decline-line":
      return (
        <div className="h-[180px]">
          {hasOverride && <div className="flex items-center gap-3 mb-1 px-1"><span className="text-[9px] font-medium text-[#00E96C] flex items-center gap-1"><span className="inline-block w-3 h-[2px] bg-[#00E96C]" /> Modified</span><span className="text-[9px] text-[#00171F]/30 flex items-center gap-1"><span className="inline-block w-3 h-[2px] border-t border-dashed border-[#00171F]/25" /> Original</span></div>}
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={comparisonData}>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#EDF3F5" />
              <XAxis key="xaxis" dataKey="date" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <YAxis key="yaxis" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <Tooltip key="tooltip" contentStyle={{ backgroundColor: "#fff", borderColor: "#d1d9de", fontSize: "11px", borderRadius: "8px" }} />
              {hasOverride && <Line key="origOil" type="monotone" dataKey="origOil" stroke="#00171F" strokeWidth={1} strokeDasharray="4 3" strokeOpacity={0.2} dot={false} name="Oil (original)" />}
              {hasOverride && <Line key="origGas" type="monotone" dataKey="origGas" stroke="#00171F" strokeWidth={1} strokeDasharray="4 3" strokeOpacity={0.2} dot={false} name="Gas (original)" />}
              <Line key="oil" type="monotone" dataKey="oil" stroke="#00E96C" strokeWidth={hasOverride ? 2.5 : 2} dot={hasOverride ? { r: 3, fill: "#00E96C" } : false} name="Oil (modified)" />
              <Line key="gas" type="monotone" dataKey="gas" stroke="#00A1E1" strokeWidth={hasOverride ? 2.5 : 2} dot={hasOverride ? { r: 3, fill: "#00A1E1" } : false} strokeDasharray={hasOverride ? undefined : "5 5"} name="Gas (modified)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      );

    case "output-pie":
      return (
        <div className="h-[180px] flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                key="pie"
                data={outputBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
              >
                {outputBreakdown.map((entry, i) => (
                  <Cell key={`cell-${i}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip key="tooltip" contentStyle={{ fontSize: "11px", borderRadius: "8px" }} />
              <Legend key="legend" wrapperStyle={{ fontSize: "10px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      );

    case "vessel-bar":
      return (
        <div className="h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={vesselData} layout="vertical">
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#EDF3F5" />
              <XAxis key="xaxis" type="number" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <YAxis key="yaxis" type="category" dataKey="zone" stroke="#00171F50" fontSize={8} tickLine={false} axisLine={false} width={80} />
              <Tooltip key="tooltip" contentStyle={{ backgroundColor: "#fff", borderColor: "#d1d9de", fontSize: "11px", borderRadius: "8px" }} />
              <Legend key="legend" wrapperStyle={{ fontSize: "10px" }} />
              <Bar key="active" dataKey="active" fill="#00A1E1" radius={[0, 3, 3, 0]} />
              <Bar key="dark" dataKey="dark" fill="#f59e0b" radius={[0, 3, 3, 0]} />
              <Bar key="spoofing" dataKey="spoofing" fill="#ef4444" radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      );

    case "spoofing-line":
      return (
        <div className="h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={spoofingTrend}>
              <defs key="defs-spoof">
                <linearGradient id={`dColorSpoof${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#EDF3F5" />
              <XAxis key="xaxis" dataKey="day" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <YAxis key="yaxis" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <Tooltip key="tooltip" contentStyle={{ backgroundColor: "#fff", borderColor: "#d1d9de", fontSize: "11px", borderRadius: "8px" }} />
              <Area key="detections" type="monotone" dataKey="detections" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill={`url(#dColorSpoof${gradientId})`} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      );

    case "data-table":
      return (
        <div className="overflow-x-auto max-h-52 overflow-y-auto">
          <table className="w-full text-left text-[10px] text-[#00171F]/60">
            <thead className="text-[#00171F]/70 sticky top-0 bg-white">
              <tr>
                <th className="px-2 py-1.5 font-medium">Date</th>
                <th className="px-2 py-1.5 font-medium">Oil (bbl)</th>
                <th className="px-2 py-1.5 font-medium">Gas (mcf)</th>
                <th className="px-2 py-1.5 font-medium">Water</th>
                <th className="px-2 py-1.5 font-medium">Pressure</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF3F5]">
              {effectiveProductionData.map((row, i) => (
                <tr key={i} className="hover:bg-[#EDF3F5]/50">
                  <td className="px-2 py-1.5">{row.date}</td>
                  <td className="px-2 py-1.5">{row.oil.toLocaleString()}</td>
                  <td className="px-2 py-1.5">{row.gas.toLocaleString()}</td>
                  <td className="px-2 py-1.5">{row.water}</td>
                  <td className="px-2 py-1.5">{row.pressure.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "kpi-cards":
      return (
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Avg Oil Rate", value: "3,988 bbl/d", change: "-2.1%", down: true },
            { label: "Avg Gas Rate", value: "1,432 mcf/d", change: "+5.4%", down: false },
            { label: "Water Cut", value: "12.8%", change: "+1.2%", down: true },
            { label: "Avg Pressure", value: "2,925 psi", change: "-3.7%", down: true },
          ].map((kpi) => (
            <div key={kpi.label} className={cn("rounded-[10px] pt-[10px] px-[10px] pb-3", isDark ? "bg-[#0f1a20] border border-white/[0.06]" : "bg-[#EDF3F5]")}>
              <p className={cn("text-[9px] font-medium uppercase tracking-[0.62px] leading-[13.5px]", isDark ? "text-white/40" : "text-[#00171F]/45")}>{kpi.label}</p>
              <p className={cn("text-[14px] font-bold mt-0.5 leading-5 tracking-[-0.15px]", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{kpi.value}</p>
              <p className={cn("text-[10px] font-medium mt-0.5 tracking-[0.12px] leading-[15px]", kpi.down ? "text-[#fb2c36]" : "text-[#00e96c]")}>{kpi.change}</p>
            </div>
          ))}
        </div>
      );

    // ── New prompt-driven widget types ��─

    case "prod-trend-6m": {
      const trend6MData = overrideData
        ? overrideData.map(r => ({ month: String(r["Month"] ?? r["month"] ?? ""), oil: Number(r["Oil (bbl/d)"] ?? r["oil"] ?? 0), gas: Number(r["Gas (mcf/d)"] ?? r["gas"] ?? 0), water: Number(r["Water (bbl/d)"] ?? r["water"] ?? 0) }))
        : productionTrend6M;
      const has6MOverride = !!overrideData;
      const comp6M = has6MOverride
        ? trend6MData.map((d, i) => ({ ...d, origOil: productionTrend6M[i]?.oil ?? d.oil, origGas: productionTrend6M[i]?.gas ?? d.gas }))
        : trend6MData;
      return (
        <div className="h-[180px]">
          {has6MOverride && <div className="flex items-center gap-3 mb-1 px-1"><span className="text-[9px] font-medium text-[#00E96C] flex items-center gap-1"><span className="inline-block w-3 h-[2px] bg-[#00E96C]" /> Modified</span><span className="text-[9px] text-[#00171F]/30 flex items-center gap-1"><span className="inline-block w-3 h-[2px] border-t border-dashed border-[#00171F]/25" /> Original</span></div>}
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={comp6M}>
              <defs key="defs-pt6">
                <linearGradient id={`pt6Oil${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00E96C" stopOpacity={has6MOverride ? 0.4 : 0.3} />
                  <stop offset="95%" stopColor="#00E96C" stopOpacity={0} />
                </linearGradient>
                <linearGradient id={`pt6Gas${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00A1E1" stopOpacity={has6MOverride ? 0.4 : 0.3} />
                  <stop offset="95%" stopColor="#00A1E1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#EDF3F5" />
              <XAxis key="xaxis" dataKey="month" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <YAxis key="yaxis" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <Tooltip key="tooltip" contentStyle={{ backgroundColor: "#fff", borderColor: "#d1d9de", fontSize: "11px", borderRadius: "8px" }} />
              <Legend key="legend" wrapperStyle={{ fontSize: "10px" }} />
              {has6MOverride && <Area key="origOil" type="monotone" dataKey="origOil" stroke="#00171F" strokeWidth={1} strokeDasharray="4 3" strokeOpacity={0.2} fillOpacity={0} fill="none" name="Oil (original)" />}
              {has6MOverride && <Area key="origGas" type="monotone" dataKey="origGas" stroke="#00171F" strokeWidth={1} strokeDasharray="4 3" strokeOpacity={0.2} fillOpacity={0} fill="none" name="Gas (original)" />}
              <Area key="oil" type="monotone" dataKey="oil" name={has6MOverride ? "Oil (modified)" : "Oil (bbl/d)"} stroke="#00E96C" strokeWidth={has6MOverride ? 2.5 : 2} fillOpacity={1} fill={`url(#pt6Oil${gradientId})`} />
              <Area key="gas" type="monotone" dataKey="gas" name={has6MOverride ? "Gas (modified)" : "Gas (mcf/d)"} stroke="#00A1E1" strokeWidth={has6MOverride ? 2.5 : 2} fillOpacity={1} fill={`url(#pt6Gas${gradientId})`} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      );
    }

    case "prod-trend-kpi":
      return (
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "6M Oil Decline", value: "-9.9%", change: "4,120 → 3,710", down: true },
            { label: "6M Gas Change", value: "-7.6%", change: "1,580 → 1,460", down: true },
            { label: "Water Cut Trend", value: "+41.9%", change: "310 → 440 bbl", down: true },
            { label: "Avg Monthly Δ", value: "-68 bbl/d", change: "Oil rate", down: true },
          ].map((kpi) => (
            <div key={kpi.label} className={cn("rounded-[10px] pt-[10px] px-[10px] pb-3", isDark ? "bg-[#0f1a20] border border-white/[0.06]" : "bg-[#EDF3F5]")}>
              <p className={cn("text-[9px] font-medium uppercase tracking-[0.62px] leading-[13.5px]", isDark ? "text-white/40" : "text-[#00171F]/45")}>{kpi.label}</p>
              <p className={cn("text-[14px] font-bold mt-0.5 leading-5 tracking-[-0.15px]", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{kpi.value}</p>
              <p className={cn("text-[10px] font-medium mt-0.5 tracking-[0.12px] leading-[15px]", kpi.down ? "text-[#fb2c36]" : "text-[#00e96c]")}>{kpi.change}</p>
            </div>
          ))}
        </div>
      );

    case "underperform-table":
      return (
        <div className="overflow-x-auto max-h-52 overflow-y-auto">
          <table className="w-full text-left text-[10px] text-[#00171F]/60">
            <thead className="text-[#00171F]/70 sticky top-0 bg-white">
              <tr>
                <th className="px-2 py-1.5 font-medium">Well</th>
                <th className="px-2 py-1.5 font-medium">Actual (bbl)</th>
                <th className="px-2 py-1.5 font-medium">Expected</th>
                <th className="px-2 py-1.5 font-medium">Efficiency</th>
                <th className="px-2 py-1.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF3F5]">
              {underperformingWells.map((row, i) => (
                <tr key={i} className="hover:bg-[#EDF3F5]/50">
                  <td className="px-2 py-1.5 font-medium">{row.well}</td>
                  <td className="px-2 py-1.5">{row.actual.toLocaleString()}</td>
                  <td className="px-2 py-1.5">{row.expected.toLocaleString()}</td>
                  <td className="px-2 py-1.5">
                    <span className={cn("font-medium", row.efficiency < 70 ? "text-[#ef4444]" : row.efficiency < 85 ? "text-[#f59e0b]" : "text-[#00e96c]")}>
                      {row.efficiency}%
                    </span>
                  </td>
                  <td className="px-2 py-1.5">
                    <span className={cn("px-1.5 py-0.5 rounded-full text-[8px] font-semibold", row.status === "Critical" ? "bg-[#ef4444]/10 text-[#ef4444]" : "bg-[#f59e0b]/10 text-[#f59e0b]")}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "underperform-bar":
      return (
        <div className="h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={underperformingWells} layout="vertical">
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#EDF3F5" />
              <XAxis key="xaxis" type="number" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <YAxis key="yaxis" type="category" dataKey="well" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} width={40} />
              <Tooltip key="tooltip" contentStyle={{ backgroundColor: "#fff", borderColor: "#d1d9de", fontSize: "11px", borderRadius: "8px" }} />
              <Legend key="legend" wrapperStyle={{ fontSize: "10px" }} />
              <Bar key="actual" dataKey="actual" name="Actual" fill="#ef4444" radius={[0, 3, 3, 0]} />
              <Bar key="expected" dataKey="expected" name="Expected" fill="#00E96C" radius={[0, 3, 3, 0]} opacity={0.4} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      );

    case "reservoir-forecast":
      return (
        <div className="h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={reservoirForecast}>
              <defs key="defs-rf">
                <linearGradient id={`rfP50${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00A1E1" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#00A1E1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#EDF3F5" />
              <XAxis key="xaxis" dataKey="year" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <YAxis key="yaxis" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <Tooltip key="tooltip" contentStyle={{ backgroundColor: "#fff", borderColor: "#d1d9de", fontSize: "11px", borderRadius: "8px" }} />
              <Legend key="legend" wrapperStyle={{ fontSize: "10px" }} />
              <Area key="p10" type="monotone" dataKey="p10" name="P10 (Optimistic)" stroke="#00E96C" strokeWidth={1.5} fill="none" strokeDasharray="4 4" />
              <Area key="p50" type="monotone" dataKey="p50" name="P50 (Base)" stroke="#00A1E1" strokeWidth={2} fillOpacity={1} fill={`url(#rfP50${gradientId})`} />
              <Area key="p90" type="monotone" dataKey="p90" name="P90 (Conservative)" stroke="#ef4444" strokeWidth={1.5} fill="none" strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      );

    case "reservoir-kpi":
      return (
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "P50 2030 Rate", value: "1,600 bbl/d", change: "-50% from today", down: true },
            { label: "EUR Remaining", value: "2.8 MMbbl", change: "P50 estimate", down: false },
            { label: "Decline Rate", value: "15.2%/yr", change: "Exponential", down: true },
            { label: "Reserve Life", value: "4.8 years", change: "At current rate", down: false },
          ].map((kpi) => (
            <div key={kpi.label} className={cn("rounded-[10px] pt-[10px] px-[10px] pb-3", isDark ? "bg-[#0f1a20] border border-white/[0.06]" : "bg-[#EDF3F5]")}>
              <p className={cn("text-[9px] font-medium uppercase tracking-[0.62px] leading-[13.5px]", isDark ? "text-white/40" : "text-[#00171F]/45")}>{kpi.label}</p>
              <p className={cn("text-[14px] font-bold mt-0.5 leading-5 tracking-[-0.15px]", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{kpi.value}</p>
              <p className={cn("text-[10px] font-medium mt-0.5 tracking-[0.12px] leading-[15px]", kpi.down ? "text-[#fb2c36]" : isDark ? "text-white/35" : "text-[#00171F]/40")}>{kpi.change}</p>
            </div>
          ))}
        </div>
      );

    case "vessel-route-table":
      return (
        <div className="overflow-x-auto max-h-52 overflow-y-auto">
          <table className={cn("w-full text-left text-[10px]", isDark ? "text-white/60" : "text-[#00171F]/60")}>
            <thead className={cn("sticky top-0", isDark ? "text-white/70 bg-[#131f26]" : "text-[#00171F]/70 bg-white")}>
              <tr>
                <th className="px-2 py-1.5 font-medium">Time</th>
                <th className="px-2 py-1.5 font-medium">Lat</th>
                <th className="px-2 py-1.5 font-medium">Lon</th>
                <th className="px-2 py-1.5 font-medium">Speed</th>
                <th className="px-2 py-1.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className={cn("divide-y", isDark ? "divide-white/5" : "divide-[#EDF3F5]")}>
              {vesselRouteHistory.map((row, i) => (
                <tr key={i} className={cn(isDark ? "hover:bg-white/5" : "hover:bg-[#EDF3F5]/50")}>
                  <td className="px-2 py-1.5">{row.timestamp}</td>
                  <td className="px-2 py-1.5">{row.lat}</td>
                  <td className="px-2 py-1.5">{row.lon}</td>
                  <td className="px-2 py-1.5">{row.speed}</td>
                  <td className="px-2 py-1.5">
                    <span className={cn("px-1.5 py-0.5 rounded-full text-[8px] font-semibold",
                      row.status === "Dark" ? "bg-[#ef4444]/10 text-[#ef4444]" :
                      row.status === "Anchored" ? "bg-[#f59e0b]/10 text-[#f59e0b]" :
                      "bg-[#00e96c]/10 text-[#00e96c]"
                    )}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "vessel-route-kpi":
      return (
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Total Waypoints", value: "6", change: "3 days tracked", down: false },
            { label: "Avg Speed", value: "10.0 kn", change: "Excl. anchored", down: false },
            { label: "Dark Events", value: "1", change: "6.8h duration", down: true },
            { label: "Distance", value: "387 nm", change: "Total sailed", down: false },
          ].map((kpi) => (
            <div key={kpi.label} className={cn("rounded-[10px] pt-[10px] px-[10px] pb-3", isDark ? "bg-[#0f1a20] border border-white/[0.06]" : "bg-[#EDF3F5]")}>
              <p className={cn("text-[9px] font-medium uppercase tracking-[0.62px] leading-[13.5px]", isDark ? "text-white/40" : "text-[#00171F]/45")}>{kpi.label}</p>
              <p className={cn("text-[14px] font-bold mt-0.5 leading-5 tracking-[-0.15px]", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{kpi.value}</p>
              <p className={cn("text-[10px] font-medium mt-0.5 tracking-[0.12px] leading-[15px]", kpi.down ? "text-[#fb2c36]" : isDark ? "text-white/35" : "text-[#00171F]/40")}>{kpi.change}</p>
            </div>
          ))}
        </div>
      );

    case "ais-gap-table":
      return (
        <div className="overflow-x-auto max-h-52 overflow-y-auto">
          <table className="w-full text-left text-[10px] text-[#00171F]/60">
            <thead className="text-[#00171F]/70 sticky top-0 bg-white">
              <tr>
                <th className="px-2 py-1.5 font-medium">Zone</th>
                <th className="px-2 py-1.5 font-medium">Gaps</th>
                <th className="px-2 py-1.5 font-medium">Avg Duration</th>
                <th className="px-2 py-1.5 font-medium">Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF3F5]">
              {aisGapData.map((row, i) => (
                <tr key={i} className="hover:bg-[#EDF3F5]/50">
                  <td className="px-2 py-1.5 font-medium">{row.zone}</td>
                  <td className="px-2 py-1.5">{row.gaps}</td>
                  <td className="px-2 py-1.5">{row.avgDuration}</td>
                  <td className="px-2 py-1.5">
                    <span className={cn("px-1.5 py-0.5 rounded-full text-[8px] font-semibold",
                      row.riskLevel === "Critical" ? "bg-[#ef4444]/10 text-[#ef4444]" :
                      row.riskLevel === "High" ? "bg-[#f59e0b]/10 text-[#f59e0b]" :
                      row.riskLevel === "Medium" ? "bg-[#00A1E1]/10 text-[#00A1E1]" :
                      "bg-[#00e96c]/10 text-[#00e96c]"
                    )}>
                      {row.riskLevel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "ais-gap-bar":
      return (
        <div className="h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={aisGapData}>
              <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#EDF3F5" />
              <XAxis key="xaxis" dataKey="zone" stroke="#00171F50" fontSize={8} tickLine={false} axisLine={false} />
              <YAxis key="yaxis" stroke="#00171F50" fontSize={9} tickLine={false} axisLine={false} />
              <Tooltip key="tooltip" contentStyle={{ backgroundColor: "#fff", borderColor: "#d1d9de", fontSize: "11px", borderRadius: "8px" }} />
              <Bar key="gaps" dataKey="gaps" name="AIS Gaps" fill="#f59e0b" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      );

    case "sanction-table":
      return (
        <div className="overflow-x-auto max-h-52 overflow-y-auto">
          <table className="w-full text-left text-[10px] text-[#00171F]/60">
            <thead className="text-[#00171F]/70 sticky top-0 bg-white">
              <tr>
                <th className="px-2 py-1.5 font-medium">Vessel</th>
                <th className="px-2 py-1.5 font-medium">Flag</th>
                <th className="px-2 py-1.5 font-medium">Encounter</th>
                <th className="px-2 py-1.5 font-medium">Risk</th>
                <th className="px-2 py-1.5 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF3F5]">
              {sanctionEncounters.map((row, i) => (
                <tr key={i} className="hover:bg-[#EDF3F5]/50">
                  <td className="px-2 py-1.5 font-medium">{row.vessel}</td>
                  <td className="px-2 py-1.5">{row.flag}</td>
                  <td className="px-2 py-1.5">{row.encounter}</td>
                  <td className="px-2 py-1.5">
                    <span className={cn("px-1.5 py-0.5 rounded-full text-[8px] font-semibold",
                      row.risk === "Critical" ? "bg-[#ef4444]/10 text-[#ef4444]" :
                      row.risk === "High" ? "bg-[#f59e0b]/10 text-[#f59e0b]" :
                      "bg-[#00A1E1]/10 text-[#00A1E1]"
                    )}>
                      {row.risk}
                    </span>
                  </td>
                  <td className="px-2 py-1.5">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "sanction-kpi":
      return (
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Total Encounters", value: "4", change: "Last 7 days", down: true },
            { label: "Critical Risk", value: "1", change: "Dark Rendezvous", down: true },
            { label: "STS Transfers", value: "1", change: "Under review", down: true },
            { label: "Flag Changes", value: "1", change: "Comoros registry", down: true },
          ].map((kpi) => (
            <div key={kpi.label} className={cn("rounded-[10px] pt-[10px] px-[10px] pb-3", isDark ? "bg-[#0f1a20] border border-white/[0.06]" : "bg-[#EDF3F5]")}>
              <p className={cn("text-[9px] font-medium uppercase tracking-[0.62px] leading-[13.5px]", isDark ? "text-white/40" : "text-[#00171F]/45")}>{kpi.label}</p>
              <p className={cn("text-[14px] font-bold mt-0.5 leading-5 tracking-[-0.15px]", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{kpi.value}</p>
              <p className={cn("text-[10px] font-medium mt-0.5 tracking-[0.12px] leading-[15px]", kpi.down ? "text-[#fb2c36]" : isDark ? "text-white/35" : "text-[#00171F]/40")}>{kpi.change}</p>
            </div>
          ))}
        </div>
      );

    case "vessel-rig-table":
      return (
        <div className="overflow-x-auto max-h-52 overflow-y-auto">
          <table className="w-full text-left text-[10px] text-[#00171F]/60">
            <thead className="text-[#00171F]/70 sticky top-0 bg-white">
              <tr>
                <th className="px-2 py-1.5 font-medium">Rig</th>
                <th className="px-2 py-1.5 font-medium">Vessels</th>
                <th className="px-2 py-1.5 font-medium">Closest</th>
                <th className="px-2 py-1.5 font-medium">Alerts</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF3F5]">
              {vesselNearRigs.map((row, i) => (
                <tr key={i} className="hover:bg-[#EDF3F5]/50">
                  <td className="px-2 py-1.5 font-medium">{row.rig}</td>
                  <td className="px-2 py-1.5">{row.vessels}</td>
                  <td className="px-2 py-1.5">{row.closest}</td>
                  <td className="px-2 py-1.5">
                    {row.alerts > 0 ? (
                      <span className="px-1.5 py-0.5 rounded-full text-[8px] font-semibold bg-[#ef4444]/10 text-[#ef4444]">{row.alerts}</span>
                    ) : (
                      <span className="px-1.5 py-0.5 rounded-full text-[8px] font-semibold bg-[#00e96c]/10 text-[#00e96c]">0</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "vessel-rig-kpi":
      return (
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Rigs Monitored", value: "4", change: "Active platforms", down: false },
            { label: "Total Vessels", value: "28", change: "Within 5nm", down: false },
            { label: "Proximity Alerts", value: "6", change: "+2 from yesterday", down: true },
            { label: "Closest Approach", value: "0.2 nm", change: "DW Horizon II", down: true },
          ].map((kpi) => (
            <div key={kpi.label} className={cn("rounded-[10px] pt-[10px] px-[10px] pb-3", isDark ? "bg-[#0f1a20] border border-white/[0.06]" : "bg-[#EDF3F5]")}>
              <p className={cn("text-[9px] font-medium uppercase tracking-[0.62px] leading-[13.5px]", isDark ? "text-white/40" : "text-[#00171F]/45")}>{kpi.label}</p>
              <p className={cn("text-[14px] font-bold mt-0.5 leading-5 tracking-[-0.15px]", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{kpi.value}</p>
              <p className={cn("text-[10px] font-medium mt-0.5 tracking-[0.12px] leading-[15px]", kpi.down ? "text-[#fb2c36]" : isDark ? "text-white/35" : "text-[#00171F]/40")}>{kpi.change}</p>
            </div>
          ))}
        </div>
      );

    case "insights-summary":
      return (
        <div className="space-y-2">
          {keyInsights.map((item, i) => (
            <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#EDF3F5]">
              <div className={cn("w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                item.impact === "negative" ? "bg-[#ef4444]/10" : "bg-[#00e96c]/10"
              )}>
                {item.impact === "negative" ? (
                  <AlertTriangle size={10} className="text-[#ef4444]" />
                ) : (
                  <TrendingUp size={10} className="text-[#00e96c]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[9px] font-semibold text-[#00171F]/40 uppercase tracking-[0.5px]">{item.category}</p>
                <p className="text-[11px] text-[#00171F]/80 leading-[16px] mt-0.5">{item.insight}</p>
              </div>
            </div>
          ))}
        </div>
      );

    // ── AIS Transit Density heatmap widgets ──

    case "density-map-feb27":
    case "density-map-mar02":
      return <DensityHeatmap type={type as "density-map-feb27" | "density-map-mar02"} isDark={isDark} />;

    case "density-change-map":
      return <DensityChangeMap isDark={isDark} />;

    // ── VMAS SUZHOU vessel investigation widgets ──

    case "suzhou-exec-summary": {
      const riskScores = suzhouRiskIndicators.map(r => r.score);
      const compositeRisk = Math.round(riskScores.reduce((a, b) => a + b, 0) / riskScores.length);
      const totalDarkHours = 93;
      const flagChanges = suzhouVesselProfile.flagHistory.length;
      return (
        <div className="space-y-3">
          {/* Vessel identity header */}
          <div className={cn("flex items-start gap-3 p-3 rounded-lg border", isDark ? "bg-[#0f1a20] border-white/[0.06]" : "bg-[#EDF3F5] border-[#d1d9de]/50")}>
            <div className="shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-[#00E96C] to-[#00A1E1] flex items-center justify-center">
              <Ship size={18} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className={cn("text-[14px] font-bold tracking-[-0.2px]", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{suzhouVesselProfile.name}</h3>
                <span className="px-1.5 py-0.5 rounded text-[8px] font-semibold bg-[#ef4444]/10 text-[#ef4444]">HIGH RISK</span>
              </div>
              <p className={cn("text-[10px] mt-0.5 font-mono", isDark ? "text-white/40" : "text-[#00171F]/40")}>
                IMO {suzhouVesselProfile.imo} · MMSI {suzhouVesselProfile.mmsi} · {suzhouVesselProfile.callSign}
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className={cn("text-[28px] font-black leading-none tracking-[-1px]", compositeRisk >= 70 ? "text-[#ef4444]" : compositeRisk >= 50 ? "text-[#f59e0b]" : "text-[#00E96C]")}>{compositeRisk}</div>
              <p className={cn("text-[8px] font-semibold uppercase tracking-[0.5px] mt-0.5", isDark ? "text-white/30" : "text-[#00171F]/30")}>Risk Score</p>
            </div>
          </div>
          {/* Key stats row */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Vessel Type", value: suzhouVesselProfile.type, sub: `${suzhouVesselProfile.class} · ${suzhouVesselProfile.deadweight.toLocaleString()} DWT` },
              { label: "Dimensions (L × B)", value: `${suzhouVesselProfile.length}m × ${suzhouVesselProfile.beam}m`, sub: `Built ${suzhouVesselProfile.built} · ${suzhouVesselProfile.builder}` },
              { label: "Flag State", value: suzhouVesselProfile.flag, sub: `${flagChanges} flag changes since build` },
              { label: "Registered Owner", value: suzhouOwnership.registeredOwner, sub: suzhouOwnership.registeredOwnerCountry },
              { label: "Operator (ISM)", value: suzhouOwnership.operator, sub: suzhouOwnership.operatorCountry },
              { label: "AIS Dark Time (90d)", value: `${totalDarkHours}h`, sub: "2 gap events · 2 detentions" },
            ].map((s) => (
              <div key={s.label} className={cn("rounded-lg p-2.5", isDark ? "bg-[#0f1a20] border border-white/[0.06]" : "bg-[#EDF3F5]")}>
                <p className={cn("text-[8px] font-medium uppercase tracking-[0.5px]", isDark ? "text-white/35" : "text-[#00171F]/35")}>{s.label}</p>
                <p className={cn("text-[13px] font-bold mt-0.5 leading-4", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{s.value}</p>
                <p className={cn("text-[9px] mt-0.5", isDark ? "text-white/25" : "text-[#00171F]/25")}>{s.sub}</p>
              </div>
            ))}
          </div>
          {/* Summary paragraph */}
          <div className={cn("rounded-lg p-3 text-[11px] leading-[17px]", isDark ? "bg-[#0f1a20] border border-white/[0.06] text-white/60" : "bg-[#EDF3F5] text-[#00171F]/60")}>
            <p><strong className={cn(isDark ? "text-white/80" : "text-[#00171F]/80")}>VMAS SUZHOU</strong> is a 2006-built Handymax bulk carrier operating between Vietnamese coal ports and Chinese discharge terminals.
            The vessel exhibits <strong className="text-[#ef4444]">multiple high-risk indicators</strong>: the beneficial owner (Suzhou Maritime Holdings Group) is linked to OFAC-listed Hailong Energy Trading;
            the vessel has accumulated <strong className={cn(isDark ? "text-white/80" : "text-[#00171F]/80")}>93 hours of AIS dark time</strong> over 90 days with 2 distinct gap events;
            an <strong className={cn(isDark ? "text-white/80" : "text-[#00171F]/80")}>STS transfer</strong> was detected in unmonitored South China Sea waters on Feb 10;
            and <strong className={cn(isDark ? "text-white/80" : "text-[#00171F]/80")}>no verifiable P&I coverage</strong> is on record.
            The vessel has undergone {flagChanges} flag changes since construction, including high-risk registries (Cambodia, Mongolia).</p>
          </div>
        </div>
      );
    }

    case "suzhou-ais-map": {
      const mapMinLat = 15.0, mapMaxLat = 40.0, mapMinLon = 100.0, mapMaxLon = 135.0;
      const svgW = 900, svgH = 560;
      const toMX = (lon: number) => ((lon - mapMinLon) / (mapMaxLon - mapMinLon)) * svgW;
      const toMY = (lat: number) => ((mapMaxLat - lat) / (mapMaxLat - mapMinLat)) * svgH;
      const landFillM = isDark ? "#1a2a32" : "#c2d2d9";
      const landStrokeM = isDark ? "#243a44" : "#a8bcc5";
      const waterFillM = isDark ? "#0b1a24" : "#d0e4ed";
      const labelFillM = isDark ? "#ffffff" : "#00171F";
      const trackColor = isDark ? "#00A1E1" : "#0088bb";

      return (
        <div className="space-y-0">
          <div className={cn("rounded-lg overflow-hidden relative", isDark ? "bg-[#0b1a24]" : "bg-[#d0e4ed]")}>
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto" style={{ minHeight: 320, display: "block" }}>
              <rect x="0" y="0" width={svgW} height={svgH} fill={waterFillM} />

              {/* China mainland */}
              <path d={`M${toMX(100)},${toMY(40)} L${toMX(135)},${toMY(40)} L${toMX(135)},${toMY(35.5)}
                Q${toMX(131)},${toMY(36.5)} ${toMX(127)},${toMY(37)}
                L${toMX(124)},${toMY(36.8)} Q${toMX(122)},${toMY(36.2)} ${toMX(121)},${toMY(35.5)}
                L${toMX(121.5)},${toMY(34)} Q${toMX(121)},${toMY(32.5)} ${toMX(121.5)},${toMY(31.5)}
                L${toMX(122)},${toMY(30.5)} Q${toMX(121)},${toMY(29)} ${toMX(120)},${toMY(28)}
                L${toMX(119)},${toMY(27)} Q${toMX(118)},${toMY(25.5)} ${toMX(117)},${toMY(24.5)}
                L${toMX(115.5)},${toMY(23)} Q${toMX(114)},${toMY(22.2)} ${toMX(112.5)},${toMY(21.8)}
                L${toMX(111)},${toMY(21.5)} Q${toMX(110)},${toMY(21)} ${toMX(109)},${toMY(21.2)}
                L${toMX(108.5)},${toMY(21.6)} Q${toMX(108)},${toMY(22)} ${toMX(107.5)},${toMY(21.8)}
                L${toMX(106.5)},${toMY(21)} Q${toMX(106)},${toMY(20.8)} ${toMX(105.5)},${toMY(21.5)}
                L${toMX(105)},${toMY(22.5)} Q${toMX(104)},${toMY(23)} ${toMX(103)},${toMY(22)}
                L${toMX(102)},${toMY(21)} Q${toMX(101)},${toMY(20.5)} ${toMX(100)},${toMY(21)}
                L${toMX(100)},${toMY(40)} Z`}
                fill={landFillM} stroke={landStrokeM} strokeWidth="0.8" />

              {/* Vietnam */}
              <path d={`M${toMX(105.5)},${toMY(21.5)} Q${toMX(106)},${toMY(20.5)} ${toMX(106.5)},${toMY(19.5)}
                L${toMX(107)},${toMY(18.5)} Q${toMX(107.5)},${toMY(17)} ${toMX(108)},${toMY(16)}
                L${toMX(108.5)},${toMY(15)} L${toMX(106)},${toMY(15)}
                Q${toMX(105)},${toMY(16)} ${toMX(104.5)},${toMY(17)}
                L${toMX(104)},${toMY(18.5)} Q${toMX(103.5)},${toMY(19.5)} ${toMX(103)},${toMY(20)}
                L${toMX(102)},${toMY(21)} Q${toMX(103)},${toMY(22)} ${toMX(104)},${toMY(22)}
                L${toMX(105)},${toMY(22)} Z`}
                fill={landFillM} stroke={landStrokeM} strokeWidth="0.8" />

              {/* Taiwan */}
              <ellipse cx={toMX(121)} cy={toMY(23.8)} rx="12" ry="22" transform={`rotate(-20 ${toMX(121)} ${toMY(23.8)})`} fill={landFillM} stroke={landStrokeM} strokeWidth="0.6" />

              {/* Hainan */}
              <ellipse cx={toMX(110)} cy={toMY(19.2)} rx="14" ry="12" fill={landFillM} stroke={landStrokeM} strokeWidth="0.6" />

              {/* Philippines (simplified) */}
              <path d={`M${toMX(121)},${toMY(18.5)} Q${toMX(122)},${toMY(19)} ${toMX(122.5)},${toMY(18)}
                L${toMX(123)},${toMY(16.5)} Q${toMX(122)},${toMY(15.5)} ${toMX(121)},${toMY(15)}
                L${toMX(120)},${toMY(15.5)} Q${toMX(120.5)},${toMY(17)} ${toMX(121)},${toMY(18.5)} Z`}
                fill={landFillM} stroke={landStrokeM} strokeWidth="0.6" />

              {/* Japan (southern) */}
              <path d={`M${toMX(130)},${toMY(35.5)} Q${toMX(131)},${toMY(35)} ${toMX(132)},${toMY(34.5)}
                L${toMX(133)},${toMY(34)} Q${toMX(134.5)},${toMY(34.5)} ${toMX(135)},${toMY(34.8)}
                L${toMX(135)},${toMY(35.5)} Z`}
                fill={landFillM} stroke={landStrokeM} strokeWidth="0.6" />
              {/* Korea */}
              <path d={`M${toMX(126)},${toMY(37.8)} Q${toMX(127)},${toMY(37)} ${toMX(127.5)},${toMY(36)}
                L${toMX(129)},${toMY(35)} Q${toMX(128.5)},${toMY(34.5)} ${toMX(127.5)},${toMY(35)}
                L${toMX(126.5)},${toMY(36)} Q${toMX(126)},${toMY(37)} ${toMX(126)},${toMY(37.8)} Z`}
                fill={landFillM} stroke={landStrokeM} strokeWidth="0.6" />

              {/* Country labels */}
              <text x={toMX(110)} y={toMY(32)} textAnchor="middle" fontSize="16" fontWeight="700" fill={labelFillM} opacity="0.08" fontFamily="Inter, sans-serif" letterSpacing="10">CHINA</text>
              <text x={toMX(106)} y={toMY(17.5)} textAnchor="middle" fontSize="9" fontWeight="600" fill={labelFillM} opacity="0.08" fontFamily="Inter, sans-serif" letterSpacing="3">VIETNAM</text>
              <text x={toMX(116)} y={toMY(25)} textAnchor="middle" fontSize="8" fontWeight="500" fill={isDark ? "#3d7a90" : "#4a7a90"} opacity="0.25" fontFamily="Inter, sans-serif" fontStyle="italic" letterSpacing="5">SOUTH CHINA SEA</text>
              <text x={toMX(125)} y={toMY(32)} textAnchor="middle" fontSize="7" fontWeight="500" fill={isDark ? "#3d7a90" : "#4a7a90"} opacity="0.2" fontFamily="Inter, sans-serif" fontStyle="italic" letterSpacing="3">EAST CHINA SEA</text>
              <text x={toMX(115)} y={toMY(19)} textAnchor="middle" fontSize="5.5" fontWeight="500" fill={labelFillM} opacity="0.1" fontFamily="Inter, sans-serif">Hainan</text>

              {/* Port labels */}
              {[
                { name: "Rizhao", lat: 35.38, lon: 119.53 },
                { name: "Cam Pha", lat: 20.97, lon: 107.33 },
                { name: "Qinzhou", lat: 21.60, lon: 108.60 },
              ].map((port) => (
                <g key={port.name}>
                  <circle cx={toMX(port.lon)} cy={toMY(port.lat)} r="3" fill={labelFillM} opacity="0.15" />
                  <text x={toMX(port.lon)} y={toMY(port.lat) - 6} textAnchor="middle" fontSize="7" fontWeight="600" fill={labelFillM} opacity="0.3" fontFamily="Inter, sans-serif">{port.name}</text>
                </g>
              ))}

              {/* Track line connecting waypoints */}
              <polyline
                points={suzhouAISTrack.map(t => `${toMX(t.lon)},${toMY(t.lat)}`).join(" ")}
                fill="none"
                stroke={trackColor}
                strokeWidth="1.5"
                strokeDasharray="6 3"
                opacity="0.5"
              />

              {/* Waypoint markers */}
              {suzhouAISTrack.map((t, i) => {
                const cx = toMX(t.lon);
                const cy = toMY(t.lat);
                const isAlert = t.status === "dark" || t.status === "critical";
                const isWarning = t.status === "warning";
                const isCurrent = i === suzhouAISTrack.length - 1;
                const markerColor = isCurrent ? "#00A1E1" : isAlert ? "#ef4444" : isWarning ? "#f59e0b" : "#00E96C";
                const markerSize = isCurrent ? 6 : isAlert ? 5 : 3.5;
                return (
                  <g key={t.id}>
                    {(isAlert || isCurrent) && (
                      <circle cx={cx} cy={cy} r={markerSize + 6} fill={markerColor} opacity="0.12">
                        <animate attributeName="opacity" values="0.12;0.04;0.12" dur="3s" repeatCount="indefinite" />
                      </circle>
                    )}
                    <circle cx={cx} cy={cy} r={markerSize} fill={markerColor} opacity="0.9" />
                    <circle cx={cx} cy={cy} r={markerSize} fill="none" stroke="#fff" strokeWidth="0.4" opacity="0.3" />
                    {isCurrent && (
                      <g transform={`translate(${cx},${cy}) rotate(45)`}>
                        <path d="M0,-8 L5,4 L-5,4 Z" fill="#00A1E1" opacity="0.9" />
                        <path d="M0,-8 L5,4 L-5,4 Z" fill="none" stroke="#fff" strokeWidth="0.4" opacity="0.3" />
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Floating legend */}
            <div className={cn(
              "absolute top-3 right-3 rounded-lg px-3.5 py-3 space-y-[7px] backdrop-blur-md border",
              isDark ? "bg-[#0d1820]/92 border-white/[0.07]" : "bg-[#162530]/92 border-white/[0.08]"
            )} style={{ minWidth: 180 }}>
              <p className="text-[9px] font-bold text-white/50 uppercase tracking-[0.5px] mb-1.5">Track Legend</p>
              {[
                { label: "Normal Transit", color: "#00E96C" },
                { label: "AIS Gap Event", color: "#ef4444" },
                { label: "AIS Resumed", color: "#f59e0b" },
                { label: "STS Transfer", color: "#ef4444", icon: "◆" },
                { label: "Current Position", color: "#00A1E1", icon: "▲" },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-2.5">
                  {l.icon ? (
                    <span className="text-[9px] w-[11px] text-center shrink-0" style={{ color: l.color }}>{l.icon}</span>
                  ) : (
                    <div className="w-[11px] flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: l.color }} />
                    </div>
                  )}
                  <span className="text-[9.5px] text-white/65 font-medium leading-tight">{l.label}</span>
                </div>
              ))}
            </div>

            {/* Timestamp */}
            <div className="absolute bottom-2.5 left-3 text-[7.5px] font-medium text-white/20" style={{ fontFamily: "Inter, sans-serif" }}>
              AIS track: Jan 18 – Mar 14, 2026 · {suzhouAISTrack.length} waypoints · VMAS SUZHOU (IMO {suzhouVesselProfile.imo})
            </div>
          </div>
        </div>
      );
    }

    case "suzhou-timeline":
      return (
        <div className="space-y-0">
          <div className="relative pl-6">
            {/* Vertical line */}
            <div className={cn("absolute left-[9px] top-1 bottom-1 w-[1.5px]", isDark ? "bg-white/[0.08]" : "bg-[#00171F]/[0.08]")} />
            {suzhouAISTrack.map((event, i) => {
              const isAlert = event.status === "dark" || event.status === "critical";
              const isWarning = event.status === "warning";
              const dotColor = isAlert ? "#ef4444" : isWarning ? "#f59e0b" : "#00E96C";
              const isCurrent = i === suzhouAISTrack.length - 1;
              return (
                <div key={event.id} className="relative pb-3 last:pb-0">
                  {/* Timeline dot */}
                  <div className="absolute left-[-15px] top-[5px]">
                    {(isAlert || isCurrent) && (
                      <div className="absolute -inset-1.5 rounded-full" style={{ backgroundColor: dotColor, opacity: 0.15 }} />
                    )}
                    <div className="w-[9px] h-[9px] rounded-full border-2" style={{ backgroundColor: dotColor, borderColor: isDark ? "#1a2830" : "#fff" }} />
                  </div>
                  <div className={cn(
                    "rounded-lg px-3 py-2 transition-colors",
                    isAlert ? (isDark ? "bg-[#ef4444]/[0.06] border border-[#ef4444]/10" : "bg-[#ef4444]/[0.04] border border-[#ef4444]/10") :
                    isWarning ? (isDark ? "bg-[#f59e0b]/[0.04] border border-[#f59e0b]/8" : "bg-[#f59e0b]/[0.03] border border-[#f59e0b]/8") :
                    isCurrent ? (isDark ? "bg-[#00A1E1]/[0.06] border border-[#00A1E1]/10" : "bg-[#00A1E1]/[0.04] border border-[#00A1E1]/10") :
                    isDark ? "bg-white/[0.02]" : "bg-transparent"
                  )}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={cn("text-[10px] font-bold font-mono tabular-nums", isDark ? "text-white/50" : "text-[#00171F]/50")}>{event.date}</span>
                        <span className={cn("px-1.5 py-0.5 rounded text-[8px] font-semibold",
                          isAlert ? "bg-[#ef4444]/10 text-[#ef4444]" :
                          isWarning ? "bg-[#f59e0b]/10 text-[#f59e0b]" :
                          isCurrent ? "bg-[#00A1E1]/10 text-[#00A1E1]" :
                          "bg-[#00E96C]/10 text-[#00E96C]"
                        )}>{event.event}</span>
                      </div>
                      <span className={cn("text-[9px] font-mono", isDark ? "text-white/30" : "text-[#00171F]/30")}>{event.speed}</span>
                    </div>
                    <p className={cn("text-[10px] mt-0.5", isDark ? "text-white/40" : "text-[#00171F]/40")}>{event.port}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );

    case "suzhou-ownership":
      return (
        <div className="space-y-3">
          {/* Ownership summary cards */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Registered Owner", value: suzhouOwnership.registeredOwner, sub: suzhouOwnership.registeredOwnerCountry },
              { label: "Beneficial Owner", value: suzhouOwnership.beneficialOwner, sub: suzhouOwnership.beneficialOwnerCountry },
              { label: "ISM Operator", value: suzhouOwnership.operator, sub: suzhouOwnership.operatorCountry },
              { label: "Technical Manager", value: suzhouOwnership.technicalManager, sub: suzhouOwnership.technicalManagerCountry },
            ].map((o) => (
              <div key={o.label} className={cn("rounded-lg p-2.5", isDark ? "bg-[#0f1a20] border border-white/[0.06]" : "bg-[#EDF3F5]")}>
                <p className={cn("text-[8px] font-medium uppercase tracking-[0.5px]", isDark ? "text-white/35" : "text-[#00171F]/35")}>{o.label}</p>
                <p className={cn("text-[11px] font-bold mt-0.5 leading-4", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{o.value}</p>
                <p className={cn("text-[9px] mt-0.5", isDark ? "text-white/25" : "text-[#00171F]/25")}>{o.sub}</p>
              </div>
            ))}
          </div>
          {/* Corporate links table */}
          <div className="overflow-x-auto">
            <table className={cn("w-full text-left text-[10px]", isDark ? "text-white/60" : "text-[#00171F]/60")}>
              <thead className={cn("sticky top-0", isDark ? "text-white/70 bg-[#1a2830]" : "text-[#00171F]/70 bg-white")}>
                <tr>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px]">Entity</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px]">Role</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px]">Jurisdiction</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px]">Risk</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px]">Note</th>
                </tr>
              </thead>
              <tbody className={cn("divide-y", isDark ? "divide-white/[0.06]" : "divide-[#EDF3F5]")}>
                {suzhouOwnership.corporateLinks.map((link) => (
                  <tr key={link.entity} className={cn("transition-colors", isDark ? "hover:bg-white/[0.03]" : "hover:bg-[#EDF3F5]/50")}>
                    <td className={cn("px-2 py-2 font-semibold whitespace-nowrap", isDark ? "text-[#e0e8ec]" : "text-[#00171F]/80")}>{link.entity}</td>
                    <td className="px-2 py-2">{link.role}</td>
                    <td className="px-2 py-2">{link.jurisdiction}</td>
                    <td className="px-2 py-2">
                      <span className={cn("px-1.5 py-0.5 rounded-full text-[8px] font-semibold",
                        link.risk === "High" ? "bg-[#ef4444]/10 text-[#ef4444]" :
                        link.risk === "Medium" ? "bg-[#f59e0b]/10 text-[#f59e0b]" :
                        "bg-[#00E96C]/10 text-[#00E96C]"
                      )}>{link.risk}</span>
                    </td>
                    <td className={cn("px-2 py-2 max-w-[200px] text-[9px]", isDark ? "text-white/40" : "text-[#00171F]/40")}>{link.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Flag history */}
          <div className={cn("rounded-lg p-2.5", isDark ? "bg-[#0f1a20] border border-white/[0.06]" : "bg-[#EDF3F5]")}>
            <p className={cn("text-[8px] font-semibold uppercase tracking-[0.5px] mb-1.5", isDark ? "text-white/35" : "text-[#00171F]/35")}>Flag History</p>
            <div className="flex flex-wrap gap-1.5">
              {suzhouVesselProfile.flagHistory.map((flag, i) => (
                <span key={i} className={cn("px-2 py-1 rounded text-[9px] font-medium",
                  i === 0 ? (isDark ? "bg-[#00A1E1]/10 text-[#00A1E1]" : "bg-[#00A1E1]/10 text-[#00A1E1]") :
                  isDark ? "bg-white/[0.06] text-white/50" : "bg-[#00171F]/[0.06] text-[#00171F]/50"
                )}>{flag}</span>
              ))}
            </div>
          </div>
        </div>
      );

    case "suzhou-sanctions":
      return (
        <div className="space-y-3">
          {/* Overall status banner */}
          <div className={cn("flex items-center gap-3 p-3 rounded-lg border",
            isDark ? "bg-[#ef4444]/[0.04] border-[#ef4444]/15" : "bg-[#ef4444]/[0.03] border-[#ef4444]/10"
          )}>
            <div className="w-8 h-8 rounded-lg bg-[#ef4444]/10 flex items-center justify-center shrink-0">
              <ShieldAlert size={16} className="text-[#ef4444]" />
            </div>
            <div className="flex-1">
              <p className={cn("text-[12px] font-bold", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{suzhouSanctionsReview.overallStatus}</p>
              <p className={cn("text-[9.5px] mt-0.5", isDark ? "text-white/40" : "text-[#00171F]/40")}>
                Direct sanctions: <strong className="text-[#00E96C]">None</strong> · Indirect exposure: <strong className="text-[#ef4444]">Confirmed</strong>
              </p>
            </div>
          </div>
          {/* Findings table */}
          <div className="overflow-x-auto">
            <table className={cn("w-full text-left text-[10px]", isDark ? "text-white/60" : "text-[#00171F]/60")}>
              <thead className={cn("sticky top-0", isDark ? "text-white/70 bg-[#1a2830]" : "text-[#00171F]/70 bg-white")}>
                <tr>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px]">Source</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px]">Status</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px]">Detail</th>
                </tr>
              </thead>
              <tbody className={cn("divide-y", isDark ? "divide-white/[0.06]" : "divide-[#EDF3F5]")}>
                {suzhouSanctionsReview.findings.map((f) => (
                  <tr key={f.source} className={cn("transition-colors", isDark ? "hover:bg-white/[0.03]" : "hover:bg-[#EDF3F5]/50")}>
                    <td className={cn("px-2 py-2 font-semibold whitespace-nowrap", isDark ? "text-[#e0e8ec]" : "text-[#00171F]/80")}>{f.source}</td>
                    <td className="px-2 py-2">
                      <span className={cn("px-1.5 py-0.5 rounded-full text-[8px] font-semibold",
                        f.severity === "high" ? "bg-[#ef4444]/10 text-[#ef4444]" :
                        f.severity === "medium" ? "bg-[#f59e0b]/10 text-[#f59e0b]" :
                        "bg-[#00E96C]/10 text-[#00E96C]"
                      )}>{f.status}</span>
                    </td>
                    <td className={cn("px-2 py-2", isDark ? "text-white/50" : "text-[#00171F]/50")}>{f.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case "suzhou-risk-score": {
      const riskScores2 = suzhouRiskIndicators.map(r => r.score);
      const compositeRisk2 = Math.round(riskScores2.reduce((a, b) => a + b, 0) / riskScores2.length);
      const riskLabel = compositeRisk2 >= 75 ? "Critical" : compositeRisk2 >= 60 ? "High" : compositeRisk2 >= 40 ? "Medium" : "Low";
      const riskColor = compositeRisk2 >= 75 ? "#ef4444" : compositeRisk2 >= 60 ? "#f59e0b" : compositeRisk2 >= 40 ? "#00A1E1" : "#00E96C";
      return (
        <div className="space-y-3">
          {/* Composite score header */}
          <div className="flex items-center gap-4">
            <div className="relative w-[90px] h-[90px] shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke={isDark ? "#ffffff08" : "#00171F08"} strokeWidth="8" />
                <circle cx="50" cy="50" r="42" fill="none" stroke={riskColor} strokeWidth="8"
                  strokeDasharray={`${(compositeRisk2 / 100) * 264} 264`}
                  strokeLinecap="round" opacity="0.85" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[22px] font-black tracking-[-1px] leading-none" style={{ color: riskColor }}>{compositeRisk2}</span>
                <span className={cn("text-[8px] font-bold uppercase tracking-[0.5px] mt-0.5", isDark ? "text-white/30" : "text-[#00171F]/30")}>{riskLabel}</span>
              </div>
            </div>
            <div className="flex-1 space-y-1.5">
              <p className={cn("text-[12px] font-bold", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>Composite Risk Assessment</p>
              <p className={cn("text-[10px] leading-[15px]", isDark ? "text-white/45" : "text-[#00171F]/45")}>
                Weighted average across {suzhouRiskIndicators.length} indicators. The vessel scores <strong style={{ color: riskColor }}>{riskLabel}</strong> risk
                due to sanctions proximity, AIS manipulation patterns, and ownership opacity.
              </p>
              <div className="flex items-center gap-3 mt-1">
                {[
                  { label: "High Risk", count: suzhouRiskIndicators.filter(r => r.score >= 70).length, color: "#ef4444" },
                  { label: "Medium", count: suzhouRiskIndicators.filter(r => r.score >= 50 && r.score < 70).length, color: "#f59e0b" },
                  { label: "Low", count: suzhouRiskIndicators.filter(r => r.score < 50).length, color: "#00A1E1" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
                    <span className={cn("text-[9px] font-medium", isDark ? "text-white/40" : "text-[#00171F]/40")}>{s.count} {s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Indicator bars */}
          <div className="space-y-2">
            {suzhouRiskIndicators.map((ind) => (
              <div key={ind.indicator}>
                <div className="flex items-center justify-between mb-0.5">
                  <div className="flex items-center gap-2">
                    <span className={cn("text-[10px] font-semibold", isDark ? "text-[#e0e8ec]" : "text-[#00171F]/80")}>{ind.indicator}</span>
                    <span className={cn("px-1 py-0 rounded text-[7.5px] font-bold uppercase tracking-[0.3px]",
                      ind.weight === "High" ? "bg-[#ef4444]/8 text-[#ef4444]" :
                      ind.weight === "Medium" ? "bg-[#f59e0b]/8 text-[#f59e0b]" :
                      "bg-[#00A1E1]/8 text-[#00A1E1]"
                    )}>{ind.weight}</span>
                  </div>
                  <span className="text-[11px] font-bold tabular-nums" style={{ color: ind.color }}>{ind.score}</span>
                </div>
                <div className={cn("h-[5px] rounded-full overflow-hidden", isDark ? "bg-white/[0.06]" : "bg-[#00171F]/[0.05]")}>
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${ind.score}%`, backgroundColor: ind.color, opacity: 0.8 }} />
                </div>
                <p className={cn("text-[8.5px] mt-0.5", isDark ? "text-white/25" : "text-[#00171F]/25")}>{ind.detail}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // ── AIS Activity — Strait of Hormuz widgets ──

    case "hormuz-ais-kpi": {
      const totalTankers = hormuzVesselPositions.length;
      const pgSide = hormuzVesselPositions.filter(v => v.side === "PG").length;
      const goSide = hormuzVesselPositions.filter(v => v.side === "GO").length;
      const inTransit = hormuzVesselPositions.filter(v => v.status === "In Transit").length;
      const atAnchor = hormuzVesselPositions.filter(v => v.status === "At Anchor").length;
      const pct = (n: number) => ((n / totalTankers) * 100).toFixed(1);
      return (
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Total Oil Tankers in AOI", value: String(totalTankers), sub: "Strait of Hormuz", accent: true },
            { label: "Persian Gulf Side", value: String(pgSide), sub: `${pct(pgSide)}% of fleet · Inbound`, accent: false },
            { label: "Gulf of Oman Side", value: String(goSide), sub: `${pct(goSide)}% of fleet · Outbound`, accent: false },
            { label: "In Transit", value: String(inTransit), sub: `${pct(inTransit)}% of fleet`, status: "transit" as const },
            { label: "Waiting / At Anchor", value: String(atAnchor), sub: `${pct(atAnchor)}% of fleet`, status: "anchor" as const },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className={cn(
                "rounded-[10px] pt-[10px] px-[10px] pb-3 relative overflow-hidden",
                isDark ? "bg-[#0f1a20] border border-white/[0.06]" : "bg-[#EDF3F5]",
                kpi.accent && "ring-1 ring-[#00A1E1]/30"
              )}
            >
              {kpi.accent && (
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00E96C] to-[#00A1E1]" />
              )}
              <p className={cn("text-[8.5px] font-medium uppercase tracking-[0.5px] leading-[13px]", isDark ? "text-white/40" : "text-[#00171F]/45")}>{kpi.label}</p>
              <p className={cn(
                "text-[16px] font-bold mt-0.5 leading-5 tracking-[-0.2px]",
                kpi.accent ? "text-[#00A1E1]"
                  : kpi.status === "transit" ? "text-[#00E96C]"
                  : kpi.status === "anchor" ? "text-[#f59e0b]"
                  : kpi.status === "maneuver" ? "text-[#8b5cf6]"
                  : isDark ? "text-[#e0e8ec]" : "text-[#00171F]"
              )}>{kpi.value}</p>
              <p className={cn("text-[9.5px] font-medium mt-0.5 tracking-[0.1px] leading-[14px]", isDark ? "text-white/30" : "text-[#00171F]/35")}>{kpi.sub}</p>
            </div>
          ))}
        </div>
      );
    }

    case "hormuz-strait-table":
      return (
        <div className="space-y-3">
          <div className="overflow-x-auto">
            <table className={cn("w-full text-left text-[10px]", isDark ? "text-white/60" : "text-[#00171F]/60")}>
              <thead className={cn("sticky top-0", isDark ? "text-white/70 bg-[#1a2830]" : "text-[#00171F]/70 bg-white")}>
                <tr>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px]">Side</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px] text-center">Tankers</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px] text-center">Transit</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px] text-center">Anchor</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px] text-center">Maneuv.</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px] text-center">VLCC</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px] text-center">Suez.</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px] text-center">Afra.</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px] text-center">Crude</th>
                  <th className="px-2 py-1.5 font-semibold text-[9px] uppercase tracking-[0.4px] text-center">Product</th>
                </tr>
              </thead>
              <tbody className={cn("divide-y", isDark ? "divide-white/[0.06]" : "divide-[#EDF3F5]")}>
                {hormuzStraitBreakdown.map((row) => (
                  <tr key={row.side} className={cn("transition-colors", isDark ? "hover:bg-white/[0.03]" : "hover:bg-[#EDF3F5]/50")}>
                    <td className="px-2 py-2 font-semibold whitespace-nowrap">{row.side}</td>
                    <td className="px-2 py-2 text-center font-bold text-[#00A1E1]">{row.tankers}</td>
                    <td className="px-2 py-2 text-center"><span className="text-[#00E96C] font-medium">{row.transit}</span></td>
                    <td className="px-2 py-2 text-center"><span className="text-[#f59e0b] font-medium">{row.anchor}</span></td>
                    <td className="px-2 py-2 text-center"><span className="text-[#8b5cf6] font-medium">{row.maneuvering}</span></td>
                    <td className="px-2 py-2 text-center">{row.vlcc}</td>
                    <td className="px-2 py-2 text-center">{row.suezmax}</td>
                    <td className="px-2 py-2 text-center">{row.aframax}</td>
                    <td className="px-2 py-2 text-center">{row.crude}</td>
                    <td className="px-2 py-2 text-center">{row.product}</td>
                  </tr>
                ))}
                {/* Totals row */}
                <tr className={cn("font-bold text-[10.5px]", isDark ? "bg-white/[0.04] text-[#e0e8ec]" : "bg-[#EDF3F5]/70 text-[#00171F]")}>
                  <td className="px-2 py-2">Total</td>
                  <td className="px-2 py-2 text-center text-[#00A1E1]">47</td>
                  <td className="px-2 py-2 text-center text-[#00E96C]">27</td>
                  <td className="px-2 py-2 text-center text-[#f59e0b]">12</td>
                  <td className="px-2 py-2 text-center text-[#8b5cf6]">8</td>
                  <td className="px-2 py-2 text-center">14</td>
                  <td className="px-2 py-2 text-center">11</td>
                  <td className="px-2 py-2 text-center">9</td>
                  <td className="px-2 py-2 text-center">31</td>
                  <td className="px-2 py-2 text-center">16</td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* Status legend */}
          <div className="flex items-center gap-4 px-2">
            {[
              { label: "In Transit", color: "#00E96C" },
              { label: "At Anchor", color: "#f59e0b" },
              { label: "Maneuvering", color: "#8b5cf6" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                <span className={cn("text-[9px] font-medium", isDark ? "text-white/45" : "text-[#00171F]/45")}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case "hormuz-ais-map": {
      // 6-category color: side × status
      const vesselColor = (side: string, status: string) => {
        if (side === "PG") {
          if (status === "At Anchor") return "#ef4444";
          if (status === "Maneuvering") return "#f59e0b";
          return "#00E96C";
        }
        if (status === "At Anchor") return "#22d3ee";
        if (status === "Maneuvering") return "#3b82f6";
        return "#a78bfa";
      };
      // Zoomed Strait of Hormuz view
      const mapMinLat = 24.8, mapMaxLat = 27.8, mapMinLon = 54.0, mapMaxLon = 58.0;
      const svgW = 900, svgH = 480;
      const toX = (lon: number) => ((lon - mapMinLon) / (mapMaxLon - mapMinLon)) * svgW;
      const toY = (lat: number) => ((mapMaxLat - lat) / (mapMaxLat - mapMinLat)) * svgH;
      const legendItems = [
        { key: "pg-anchor", label: "Persian Gulf – Waiting/At Anchor", color: "#ef4444", count: hormuzVesselPositions.filter(v => v.side === "PG" && v.status === "At Anchor").length },
        { key: "pg-maneuver", label: "Persian Gulf – Maneuvering", color: "#f59e0b", count: hormuzVesselPositions.filter(v => v.side === "PG" && v.status === "Maneuvering").length },
        { key: "pg-transit", label: "Persian Gulf – In Transit", color: "#00E96C", count: hormuzVesselPositions.filter(v => v.side === "PG" && v.status === "In Transit").length },
        { key: "go-anchor", label: "Gulf of Oman – Waiting/At Anchor", color: "#22d3ee", count: hormuzVesselPositions.filter(v => v.side === "GO" && v.status === "At Anchor").length },
        { key: "go-maneuver", label: "Gulf of Oman – Maneuvering", color: "#3b82f6", count: hormuzVesselPositions.filter(v => v.side === "GO" && v.status === "Maneuvering").length },
        { key: "go-transit", label: "Gulf of Oman – In Transit", color: "#a78bfa", count: hormuzVesselPositions.filter(v => v.side === "GO" && v.status === "In Transit").length },
      ];
      const landFill = isDark ? "#1a2a32" : "#c2d2d9";
      const landStroke = isDark ? "#243a44" : "#a8bcc5";
      const waterFill = isDark ? "#0b1a24" : "#d0e4ed";
      const labelFill = isDark ? "#ffffff" : "#00171F";
      return (
        <div className="space-y-0">
          {/* Map area */}
          <div className={cn("rounded-lg overflow-hidden relative", isDark ? "bg-[#0b1a24]" : "bg-[#d0e4ed]")}>
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto" style={{ minHeight: 320, display: "block" }}>
              <rect x="0" y="0" width={svgW} height={svgH} fill={waterFill} />

              {/* ── Land masses (zoomed Strait of Hormuz) ── */}
              {/* Iran coastline (top — sweeps across the strait) */}
              <path d={`M0,0 L${svgW},0 L${svgW},${toY(26.0)}
                Q${toX(57.8)},${toY(26.1)} ${toX(57.5)},${toY(26.25)}
                L${toX(57.2)},${toY(26.45)} Q${toX(57.0)},${toY(26.6)} ${toX(56.8)},${toY(26.7)}
                L${toX(56.55)},${toY(26.85)} Q${toX(56.3)},${toY(26.95)} ${toX(56.1)},${toY(27.0)}
                L${toX(55.8)},${toY(27.05)} Q${toX(55.5)},${toY(27.1)} ${toX(55.2)},${toY(27.05)}
                L${toX(54.9)},${toY(26.95)} Q${toX(54.6)},${toY(26.85)} ${toX(54.4)},${toY(26.7)}
                L${toX(54.2)},${toY(26.55)} Q${toX(54.05)},${toY(26.4)} ${toX(54.0)},${toY(26.2)}
                L0,${toY(27.6)} Z`}
                fill={landFill} stroke={landStroke} strokeWidth="0.8" />
              {/* Qeshm Island */}
              <path d={`M${toX(55.8)},${toY(26.85)} Q${toX(56.0)},${toY(26.78)} ${toX(56.2)},${toY(26.72)}
                L${toX(56.5)},${toY(26.58)} Q${toX(56.7)},${toY(26.48)} ${toX(56.8)},${toY(26.42)}
                L${toX(56.85)},${toY(26.50)} Q${toX(56.75)},${toY(26.60)} ${toX(56.55)},${toY(26.70)}
                L${toX(56.3)},${toY(26.80)} Q${toX(56.0)},${toY(26.90)} ${toX(55.8)},${toY(26.85)} Z`}
                fill={landFill} stroke={landStroke} strokeWidth="0.6" />
              {/* Larak Island */}
              <ellipse cx={toX(56.35)} cy={toY(26.88)} rx="6" ry="5" fill={landFill} stroke={landStroke} strokeWidth="0.5" />
              {/* UAE coast (bottom-left) */}
              <path d={`M0,${svgH} L0,${toY(25.5)}
                L${toX(54.2)},${toY(25.5)} Q${toX(54.5)},${toY(25.45)} ${toX(54.8)},${toY(25.35)}
                L${toX(55.1)},${toY(25.22)} Q${toX(55.3)},${toY(25.15)} ${toX(55.5)},${toY(25.1)}
                L${toX(55.7)},${toY(25.05)} Q${toX(55.9)},${toY(25.02)} ${toX(56.1)},${toY(25.05)}
                L${toX(56.25)},${toY(25.12)} Q${toX(56.35)},${toY(25.22)} ${toX(56.3)},${toY(25.35)}
                L${toX(56.25)},${toY(25.48)} Q${toX(56.2)},${toY(25.62)} ${toX(56.1)},${toY(25.72)}
                L${toX(56.0)},${toY(25.85)} Q${toX(55.9)},${toY(25.92)} ${toX(55.85)},${toY(25.98)}
                L${toX(56.0)},${toY(26.05)} Q${toX(56.15)},${toY(26.1)} ${toX(56.3)},${toY(26.08)}
                L${toX(56.45)},${toY(25.98)} Q${toX(56.55)},${toY(25.88)} ${toX(56.6)},${toY(25.78)}
                L${toX(56.7)},${toY(25.65)} Q${toX(56.8)},${toY(25.5)} ${toX(57.0)},${toY(25.42)}
                L${toX(57.2)},${toY(25.35)} Q${toX(57.5)},${toY(25.28)} ${toX(57.8)},${toY(25.18)}
                L${toX(58.0)},${toY(25.1)} L${svgW},${toY(25.1)} L${svgW},${svgH} Z`}
                fill={landFill} stroke={landStroke} strokeWidth="0.8" />
              {/* Musandam Peninsula (Oman exclave — juts into strait) */}
              <path d={`M${toX(56.1)},${toY(25.72)}
                Q${toX(56.15)},${toY(25.85)} ${toX(56.2)},${toY(25.95)}
                L${toX(56.28)},${toY(26.15)} Q${toX(56.32)},${toY(26.25)} ${toX(56.35)},${toY(26.35)}
                L${toX(56.33)},${toY(26.42)} Q${toX(56.28)},${toY(26.38)} ${toX(56.2)},${toY(26.3)}
                L${toX(56.1)},${toY(26.18)} Q${toX(56.0)},${toY(26.05)} ${toX(55.95)},${toY(25.95)}
                L${toX(55.9)},${toY(25.82)} Q${toX(55.92)},${toY(25.75)} ${toX(56.0)},${toY(25.72)} Z`}
                fill={isDark ? "#1e2f38" : "#b8cad2"} stroke={landStroke} strokeWidth="0.6" />

              {/* ── Shipping lane indicators ── */}
              <line x1={toX(55.5)} y1={toY(26.55)} x2={toX(57.2)} y2={toY(26.1)} stroke={isDark ? "#00A1E1" : "#0088bb"} strokeWidth="1" opacity="0.12" strokeDasharray="8 5" />
              <line x1={toX(55.5)} y1={toY(26.35)} x2={toX(57.2)} y2={toY(25.85)} stroke={isDark ? "#00A1E1" : "#0088bb"} strokeWidth="1" opacity="0.12" strokeDasharray="8 5" />
              <text x={toX(55.8)} y={toY(26.62)} fontSize="7" fill={isDark ? "#00A1E1" : "#0077a8"} opacity="0.3" fontFamily="Inter, sans-serif" letterSpacing="0.5">Inbound TSS →</text>
              <text x={toX(56.6)} y={toY(25.72)} fontSize="7" fill={isDark ? "#00A1E1" : "#0077a8"} opacity="0.3" fontFamily="Inter, sans-serif" letterSpacing="0.5">← Outbound TSS</text>

              {/* ── Country & water labels ── */}
              <text x={toX(55.5)} y={toY(27.4)} textAnchor="middle" fontSize="16" fontWeight="700" fill={labelFill} opacity="0.12" fontFamily="Inter, sans-serif" letterSpacing="8">IRAN</text>
              <text x={toX(54.8)} y={toY(25.0)} textAnchor="middle" fontSize="11" fontWeight="600" fill={labelFill} opacity="0.12" fontFamily="Inter, sans-serif" letterSpacing="5">UNITED ARAB EMIRATES</text>
              <text x={toX(57.5)} y={toY(24.95)} textAnchor="middle" fontSize="11" fontWeight="600" fill={labelFill} opacity="0.14" fontFamily="Inter, sans-serif" letterSpacing="3">OMAN</text>
              <text x={toX(56.25)} y={toY(26.0)} textAnchor="middle" fontSize="7" fontWeight="600" fill={labelFill} opacity="0.18" fontFamily="Inter, sans-serif" letterSpacing="1">Musandam</text>
              <text x={toX(56.35)} y={toY(26.78)} textAnchor="middle" fontSize="5.5" fontWeight="500" fill={labelFill} opacity="0.15" fontFamily="Inter, sans-serif" fontStyle="italic">Qeshm I.</text>
              {/* City dots */}
              <circle cx={toX(55.3)} cy={toY(25.27)} r="2.5" fill={labelFill} opacity="0.12" />
              <text x={toX(55.3)} y={toY(25.17)} textAnchor="middle" fontSize="6.5" fontWeight="500" fill={labelFill} opacity="0.2" fontFamily="Inter, sans-serif">Dubai</text>
              <circle cx={toX(54.37)} cy={toY(25.42)} r="2.5" fill={labelFill} opacity="0.12" />
              <text x={toX(54.37)} y={toY(25.32)} textAnchor="middle" fontSize="6.5" fontWeight="500" fill={labelFill} opacity="0.2" fontFamily="Inter, sans-serif">Abu Dhabi</text>
              <circle cx={toX(56.34)} cy={toY(25.42)} r="2" fill={labelFill} opacity="0.12" />
              <text x={toX(56.34)} y={toY(25.32)} textAnchor="middle" fontSize="5.5" fontWeight="500" fill={labelFill} opacity="0.18" fontFamily="Inter, sans-serif">Fujairah</text>
              <circle cx={toX(56.95)} cy={toY(26.2)} r="2" fill={labelFill} opacity="0.12" />
              <text x={toX(56.95)} y={toY(26.1)} textAnchor="middle" fontSize="5.5" fontWeight="500" fill={labelFill} opacity="0.18" fontFamily="Inter, sans-serif">Bandar Abbas</text>

              {/* Water body labels */}
              <text x={toX(54.8)} y={toY(26.3)} textAnchor="middle" fontSize="10" fontWeight="500" fill={isDark ? "#3d7a90" : "#4a7a90"} opacity="0.3" fontFamily="Inter, sans-serif" fontStyle="italic" letterSpacing="6">PERSIAN GULF</text>
              <text x={toX(57.6)} y={toY(25.55)} textAnchor="middle" fontSize="9" fontWeight="500" fill={isDark ? "#3d7a90" : "#4a7a90"} opacity="0.3" fontFamily="Inter, sans-serif" fontStyle="italic" letterSpacing="4">GULF OF OMAN</text>
              <text x={toX(56.4)} y={toY(26.48)} textAnchor="middle" fontSize="8" fontWeight="600" fill={isDark ? "#4a8fa8" : "#4a7a90"} opacity="0.25" fontFamily="Inter, sans-serif" fontStyle="italic" letterSpacing="2">Strait of Hormuz</text>

              {/* ── Vessel triangles ── */}
              {hormuzVesselPositions.map((v) => {
                const cx = toX(v.lon);
                const cy = toY(v.lat);
                const col = vesselColor(v.side, v.status);
                const sz = v.class === "VLCC" ? 11 : v.class === "Suezmax" ? 9.5 : v.class === "Aframax" ? 8 : v.class === "Panamax" ? 7 : 6;
                const triPath = `M0,${-sz} L${sz * 0.65},${sz * 0.55} L${-sz * 0.65},${sz * 0.55} Z`;
                return (
                  <g key={v.id} transform={`translate(${cx},${cy})`}>
                    <circle cx="0" cy="0" r={sz + 4} fill={col} opacity="0.1">
                      <animate attributeName="opacity" values="0.1;0.03;0.1" dur={`${3 + Math.random() * 2}s`} repeatCount="indefinite" />
                    </circle>
                    <g transform={`rotate(${v.heading})`}>
                      <path d={triPath} fill={col} opacity="0.85" />
                      <path d={triPath} fill="none" stroke="#fff" strokeWidth="0.3" opacity="0.2" />
                    </g>
                  </g>
                );
              })}
            </svg>

            {/* ── Floating legend panel ── */}
            <div className={cn(
              "absolute top-3 right-3 rounded-lg px-3.5 py-3 space-y-[7px] backdrop-blur-md border",
              isDark ? "bg-[#0d1820]/92 border-white/[0.07]" : "bg-[#162530]/92 border-white/[0.08]"
            )} style={{ minWidth: 220 }}>
              {legendItems.map((l) => (
                <div key={l.key} className="flex items-center gap-2.5">
                  <svg width="11" height="11" viewBox="0 0 11 11" className="shrink-0">
                    <path d="M5.5,1 L9.5,9 L1.5,9 Z" fill={l.color} opacity="0.9" />
                  </svg>
                  <span className="text-[9.5px] text-white/65 font-medium flex-1 leading-tight" style={{ fontFamily: "Inter, sans-serif" }}>
                    {l.label}
                  </span>
                  <span className="text-[9.5px] text-white/45 font-bold tabular-nums" style={{ fontFamily: "Inter, sans-serif" }}>
                    ({l.count})
                  </span>
                </div>
              ))}
            </div>

            {/* Timestamp badge */}
            <div className="absolute bottom-2.5 left-3 text-[7.5px] font-medium text-white/20" style={{ fontFamily: "Inter, sans-serif" }}>
              AIS data as of {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} UTC · {hormuzVesselPositions.length} of 47 tankers shown
            </div>
          </div>
        </div>
      );
    }

    case "hormuz-cargo-pie":
      return (
        <div className="flex items-center gap-4">
          <div className="h-[150px] w-[150px] shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  key="pie-hormuz"
                  data={hormuzCargoDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={38}
                  outerRadius={62}
                  paddingAngle={4}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {hormuzCargoDistribution.map((entry, i) => (
                    <Cell key={`hc-${i}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  key="tooltip-hormuz"
                  contentStyle={{
                    backgroundColor: isDark ? "#1a2830" : "#fff",
                    borderColor: isDark ? "#ffffff15" : "#d1d9de",
                    color: isDark ? "#e0e8ec" : "#00171F",
                    fontSize: "11px",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 space-y-3">
            {hormuzCargoDistribution.map((item) => {
              const pct = ((item.value / 47) * 100).toFixed(1);
              return (
                <div key={item.name}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: item.color }} />
                      <span className={cn("text-[11px] font-medium", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{item.name}</span>
                    </div>
                    <span className={cn("text-[11px] font-bold", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{item.value}</span>
                  </div>
                  <div className={cn("h-1.5 rounded-full overflow-hidden", isDark ? "bg-white/[0.06]" : "bg-[#00171F]/[0.06]")}>
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: item.color }} />
                  </div>
                  <p className={cn("text-[9px] mt-0.5 font-medium", isDark ? "text-white/30" : "text-[#00171F]/30")}>{pct}% of total fleet</p>
                </div>
              );
            })}
          </div>
        </div>
      );

    case "hormuz-tanker-list":
      return (
        <div className="space-y-2">
          {/* Header bar */}
          <div className={cn("flex items-center justify-between px-2 py-1.5 rounded-lg", isDark ? "bg-white/[0.03]" : "bg-[#EDF3F5]/60")}>
            <div className="flex items-center gap-2">
              <Ship size={11} className="text-[#00A1E1]" />
              <span className={cn("text-[10px] font-semibold", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>
                Showing {hormuzVesselPositions.length} of 47 tankers
              </span>
            </div>
            <div className="flex items-center gap-3">
              {[
                { label: "In Transit", count: hormuzVesselPositions.filter(v => v.status === "In Transit").length, color: "#00E96C" },
                { label: "Anchor", count: hormuzVesselPositions.filter(v => v.status === "At Anchor").length, color: "#f59e0b" },
                { label: "Maneuv.", count: hormuzVesselPositions.filter(v => v.status === "Maneuvering").length, color: "#8b5cf6" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className={cn("text-[9px] font-medium", isDark ? "text-white/40" : "text-[#00171F]/40")}>{s.count} {s.label}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Table */}
          <div className="overflow-x-auto max-h-[320px] overflow-y-auto scrollbar-thin">
            <table className={cn("w-full text-left text-[10px]", isDark ? "text-white/60" : "text-[#00171F]/60")}>
              <thead className={cn("sticky top-0 z-10", isDark ? "text-white/70 bg-[#1a2830]" : "text-[#00171F]/70 bg-white")}>
                <tr>
                  <th className="px-2 py-2 font-semibold text-[9px] uppercase tracking-[0.4px]">#</th>
                  <th className="px-2 py-2 font-semibold text-[9px] uppercase tracking-[0.4px]">Vessel Name</th>
                  <th className="px-2 py-2 font-semibold text-[9px] uppercase tracking-[0.4px]">IMO</th>
                  <th className="px-2 py-2 font-semibold text-[9px] uppercase tracking-[0.4px]">Class</th>
                  <th className="px-2 py-2 font-semibold text-[9px] uppercase tracking-[0.4px]">Cargo</th>
                  <th className="px-2 py-2 font-semibold text-[9px] uppercase tracking-[0.4px]">Status</th>
                  <th className="px-2 py-2 font-semibold text-[9px] uppercase tracking-[0.4px]">Speed</th>
                  <th className="px-2 py-2 font-semibold text-[9px] uppercase tracking-[0.4px]">Lat</th>
                  <th className="px-2 py-2 font-semibold text-[9px] uppercase tracking-[0.4px]">Lon</th>
                  <th className="px-2 py-2 font-semibold text-[9px] uppercase tracking-[0.4px]">Side</th>
                </tr>
              </thead>
              <tbody className={cn("divide-y", isDark ? "divide-white/[0.05]" : "divide-[#EDF3F5]")}>
                {hormuzVesselPositions.map((v, i) => (
                  <tr key={v.id} className={cn("transition-colors", isDark ? "hover:bg-white/[0.03]" : "hover:bg-[#EDF3F5]/50")}>
                    <td className={cn("px-2 py-[7px] font-medium tabular-nums", isDark ? "text-white/25" : "text-[#00171F]/25")}>{i + 1}</td>
                    <td className={cn("px-2 py-[7px] font-semibold whitespace-nowrap", isDark ? "text-[#e0e8ec]" : "text-[#00171F]/80")}>{v.name}</td>
                    <td className={cn("px-2 py-[7px] font-mono text-[9px] tabular-nums", isDark ? "text-white/45" : "text-[#00171F]/45")}>{v.imo}</td>
                    <td className="px-2 py-[7px]">
                      <span className={cn("px-1.5 py-0.5 rounded text-[8px] font-semibold",
                        v.class === "VLCC" ? "bg-[#00A1E1]/10 text-[#00A1E1]" :
                        v.class === "Suezmax" ? "bg-[#00E96C]/10 text-[#00E96C]" :
                        v.class === "Aframax" ? "bg-[#f59e0b]/10 text-[#f59e0b]" :
                        v.class === "Panamax" ? "bg-[#8b5cf6]/10 text-[#8b5cf6]" :
                        "bg-[#ef4444]/10 text-[#ef4444]"
                      )}>
                        {v.class}
                      </span>
                    </td>
                    <td className="px-2 py-[7px]">
                      <span className={cn("text-[9px] font-medium", v.cargo === "Crude" ? "text-[#00A1E1]" : "text-[#00E96C]")}>{v.cargo}</span>
                    </td>
                    <td className="px-2 py-[7px]">
                      <span className={cn("inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[8px] font-semibold",
                        v.status === "In Transit" ? "bg-[#00E96C]/10 text-[#00E96C]" :
                        v.status === "At Anchor" ? "bg-[#f59e0b]/10 text-[#f59e0b]" :
                        "bg-[#8b5cf6]/10 text-[#8b5cf6]"
                      )}>
                        <span className="w-1 h-1 rounded-full" style={{ backgroundColor: v.status === "In Transit" ? "#00E96C" : v.status === "At Anchor" ? "#f59e0b" : "#8b5cf6" }} />
                        {v.status}
                      </span>
                    </td>
                    <td className={cn("px-2 py-[7px] tabular-nums font-mono text-[9px]", parseFloat(v.speed) === 0 ? (isDark ? "text-white/20" : "text-[#00171F]/20") : "")}>{v.speed}</td>
                    <td className={cn("px-2 py-[7px] tabular-nums font-mono text-[9px]", isDark ? "text-white/45" : "text-[#00171F]/45")}>{v.lat.toFixed(2)}°N</td>
                    <td className={cn("px-2 py-[7px] tabular-nums font-mono text-[9px]", isDark ? "text-white/45" : "text-[#00171F]/45")}>{v.lon.toFixed(2)}°E</td>
                    <td className="px-2 py-[7px]">
                      <span className={cn("text-[9px] font-medium", isDark ? "text-white/50" : "text-[#00171F]/50")}>{v.side === "PG" ? "Persian Gulf" : "Gulf of Oman"}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case "port-traffic-yoy-chart": {
      const portTrafficData = [
        { month: "Jan", "2025": 1820, "2026": 2040 },
        { month: "Feb", "2025": 1750, "2026": 1980 },
        { month: "Mar", "2025": 1900, "2026": 2210 },
        { month: "Apr", "2025": 2010, "2026": 2150 },
        { month: "May", "2025": 1870, "2026": 2090 },
        { month: "Jun", "2025": 1960, "2026": 2280 },
        { month: "Jul", "2025": 2100, "2026": 2350 },
        { month: "Aug", "2025": 2050, "2026": 2410 },
        { month: "Sep", "2025": 1930, "2026": 2190 },
        { month: "Oct", "2025": 1880, "2026": 2120 },
        { month: "Nov", "2025": 1790, "2026": 2060 },
        { month: "Dec", "2025": 1850, "2026": 2140 },
      ];
      return (
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={portTrafficData} barGap={2}>
              <CartesianGrid key="pt-grid" strokeDasharray="3 3" stroke={isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"} />
              <XAxis key="pt-xaxis" dataKey="month" tick={{ fontSize: 10, fill: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,23,31,0.5)" }} axisLine={false} tickLine={false} />
              <YAxis key="pt-yaxis" tick={{ fontSize: 10, fill: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,23,31,0.5)" }} axisLine={false} tickLine={false} width={40} />
              <Tooltip key="pt-tooltip" contentStyle={{ fontSize: 11, borderRadius: 8, border: "none", background: isDark ? "#1a2830" : "#fff", color: isDark ? "#e0e8ec" : "#00171F", boxShadow: "0 4px 20px rgba(0,0,0,0.12)" }} />
              <Bar key="pt-2025" dataKey="2025" fill={isDark ? "rgba(255,255,255,0.15)" : "rgba(0,23,31,0.15)"} radius={[3, 3, 0, 0]} name="2025" />
              <Bar key="pt-2026" dataKey="2026" fill="#0DC0D4" radius={[3, 3, 0, 0]} name="2026" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      );
    }

    case "port-traffic-kpi":
      return (
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Total Calls (2026 YTD)", value: "24,020", change: "+12.3%", down: false },
            { label: "Avg Monthly Calls", value: "2,168", change: "+9.8%", down: false },
            { label: "Busiest Port", value: "Fujairah", change: "+18.2%", down: false },
            { label: "Largest Decline", value: "Basra", change: "-4.1%", down: true },
          ].map((kpi) => (
            <div key={kpi.label} className={cn("rounded-lg p-2.5", isDark ? "bg-white/5" : "bg-[#edf3f5]")}>
              <p className={cn("text-[10px] font-medium tracking-[0.12px]", isDark ? "text-white/45" : "text-[#00171F]/45")}>{kpi.label}</p>
              <p className={cn("text-[14px] font-bold mt-0.5 leading-5 tracking-[-0.15px]", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{kpi.value}</p>
              <p className={cn("text-[10px] font-medium mt-0.5 tracking-[0.12px] leading-[15px]", kpi.down ? "text-[#fb2c36]" : "text-[#00e96c]")}>{kpi.change}</p>
            </div>
          ))}
        </div>
      );

    case "port-traffic-table":
      return (
        <div className={cn("rounded-lg overflow-hidden border", isDark ? "border-white/8" : "border-[#d1d9de]")}>
          <div className="overflow-x-auto">
            <table className="w-full text-[11px]">
              <thead>
                <tr className={isDark ? "bg-white/5" : "bg-[#edf3f5]"}>
                  {["Port", "2025 Calls", "2026 Calls", "YoY Change"].map(h => (
                    <th key={h} className={cn("text-left px-3 py-2 font-semibold", isDark ? "text-white/60" : "text-[#00171F]/60")}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { port: "Fujairah", y2025: "4,120", y2026: "4,870", change: "+18.2%" },
                  { port: "Jebel Ali", y2025: "3,850", y2026: "4,390", change: "+14.0%" },
                  { port: "Muscat", y2025: "2,210", y2026: "2,580", change: "+16.7%" },
                  { port: "Bandar Abbas", y2025: "3,470", y2026: "3,780", change: "+8.9%" },
                  { port: "Ras Tanura", y2025: "2,890", y2026: "3,150", change: "+9.0%" },
                  { port: "Basra", y2025: "1,950", y2026: "1,870", change: "-4.1%" },
                  { port: "Kharg Island", y2025: "1,680", y2026: "1,740", change: "+3.6%" },
                  { port: "Sohar", y2025: "1,320", y2026: "1,640", change: "+24.2%" },
                ].map((row, i) => (
                  <tr key={row.port} className={cn("border-t", isDark ? "border-white/5" : "border-[#edf3f5]", i % 2 === 0 ? "" : isDark ? "bg-white/[0.02]" : "bg-[#f8fafb]")}>
                    <td className={cn("px-3 py-2 font-medium", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{row.port}</td>
                    <td className={cn("px-3 py-2", isDark ? "text-white/60" : "text-[#00171F]/60")}>{row.y2025}</td>
                    <td className={cn("px-3 py-2", isDark ? "text-white/60" : "text-[#00171F]/60")}>{row.y2026}</td>
                    <td className={cn("px-3 py-2 font-medium", row.change.startsWith("-") ? "text-[#fb2c36]" : "text-[#00e96c]")}>{row.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    // ══ E&P Development Activity Widgets ══
    case "dev-property-map":
      return (
        <div>
          {/* Stylized map */}
          <div className={cn("h-[220px] rounded-lg overflow-hidden relative", isDark ? "bg-[#0c2233]" : "bg-[#e8f4f8]")}>
          <div className="absolute inset-0" style={{
            background: isDark
              ? "linear-gradient(135deg, #0a1e2e 0%, #0f2a3d 30%, #132f42 60%, #0a1e2e 100%)"
              : "linear-gradient(135deg, #dbeef5 0%, #c4e2ee 30%, #b8dce8 60%, #dbeef5 100%)",
          }}>
            {/* Grid lines */}
            <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
              {[...Array(8)].map((_, i) => <line key={`h${i}`} x1="0" y1={i * 28} x2="100%" y2={i * 28} stroke={isDark ? "white" : "#4a90a4"} strokeWidth="0.5" />)}
              {[...Array(12)].map((_, i) => <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="100%" stroke={isDark ? "white" : "#4a90a4"} strokeWidth="0.5" />)}
            </svg>
            {/* Section/Township labels */}
            <span className={cn("absolute top-2 left-3 text-[9px] font-mono", isDark ? "text-white/25" : "text-[#4a90a4]/50")}>T21N R36E</span>
            <span className={cn("absolute top-2 right-3 text-[9px] font-mono", isDark ? "text-white/25" : "text-[#4a90a4]/50")}>Lea County, NM</span>
            {/* Property boundary — centered */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[90px] border-2 border-[#00E96C] rounded-sm bg-[#00E96C]/10" />
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-[-41px] ml-[-56px] text-[8px] font-bold text-[#00E96C]">SUBJECT PROPERTY</span>
            {/* Well markers — nearby, distributed around center */}
            {[
              { x: '38%', y: 65, active: true }, { x: '48%', y: 95, active: true }, { x: '58%', y: 60, active: false },
              { x: '22%', y: 80, active: true }, { x: '15%', y: 130, active: false }, { x: '70%', y: 85, active: true },
              { x: '78%', y: 55, active: false }, { x: '65%', y: 145, active: true }, { x: '82%', y: 110, active: true },
              { x: '88%', y: 70, active: false }, { x: '45%', y: 165, active: true }, { x: '25%', y: 160, active: false },
            ].map((w, i) => (
              <div key={i} className="absolute" style={{ left: w.x as any, top: w.y }}>
                <div className={cn("w-2.5 h-2.5 rounded-full border", w.active ? "bg-[#00E96C] border-[#00E96C]/50" : "bg-[#ef4444]/70 border-[#ef4444]/30")} />
              </div>
            ))}
            {/* Legend */}
            <div className={cn("absolute bottom-2 left-3 flex items-center gap-3 text-[9px]", isDark ? "text-white/40" : "text-[#00171F]/40")}>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#00E96C] inline-block" /> Active</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#ef4444]/70 inline-block" /> Plugged/Inactive</span>
            </div>
            <div className={cn("absolute bottom-2 right-3 text-[9px]", isDark ? "text-white/30" : "text-[#00171F]/30")}>5-mile radius · 12 wells</div>
          </div>
          </div>
          {/* Property Details — inline below map */}
          <div className={cn("mt-3 pt-3 border-t space-y-1", isDark ? "border-white/8" : "border-[#00171F]/8")}>
            <p className={cn("text-[10px] font-semibold uppercase tracking-wider mb-2", isDark ? "text-white/35" : "text-[#00171F]/35")}>Property Details</p>
            {[
              { label: "Property Name", value: "ConocoPhillips — Permian NM Unit 7H" },
              { label: "Location", value: "Section 8, Block 26, T-21-N, R-36-E" },
              { label: "County / Basin", value: "Lea County, NM — Permian Basin (Delaware)" },
              { label: "Target Formation", value: "Bone Spring — 2nd & 3rd" },
              { label: "Lease Size", value: "640 acres (full section)" },
              { label: "Current Operator", value: "ConocoPhillips Company" },
              { label: "API Number", value: "30-025-43891" },
              { label: "Spud Date", value: "2025-09-02" },
              { label: "Lateral Length", value: "9,850 ft" },
              { label: "Total Depth (TVD)", value: "11,200 ft" },
            ].map((row, i) => (
              <div key={i} className={cn("flex items-start justify-between py-1 border-b last:border-b-0", isDark ? "border-white/5" : "border-[#00171F]/5")}>
                <span className={cn("text-[11px] shrink-0 w-[140px]", isDark ? "text-white/40" : "text-[#00171F]/40")}>{row.label}</span>
                <span className={cn("text-[11px] font-medium text-right", isDark ? "text-white/80" : "text-[#00171F]/80")}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case "dev-property-details":
      return <div className="hidden" />;

    case "dev-activity-kpi": {
      const devKpis = [
        { label: "ACTIVE RIGS (5-MI)", value: "4", change: "+1", positive: true, sub: "vs. 3 last quarter" },
        { label: "PERMITS FILED (6-MO)", value: "17", change: "+6", positive: true, sub: "Section 12 & adjacent" },
        { label: "WELLS SPUDDED (12-MO)", value: "9", change: "+3", positive: true, sub: "within 5-mile radius" },
        { label: "AVG IP-30 (NEARBY)", value: "1,842", change: "+12%", positive: true, sub: "bbl/d · 30-day avg" },
        { label: "DUC INVENTORY", value: "6", change: "-2", positive: false, sub: "drilled uncompleted" },
        { label: "AVG LATERAL LENGTH", value: "10,180", change: "+8%", positive: true, sub: "ft · area average" },
      ];
      return (
        <div className="grid grid-cols-2 gap-2">
          {devKpis.map((kpi, i) => (
            <div key={i} className={cn("p-3 rounded-lg border", isDark ? "bg-[#1a2830]/50 border-white/5" : "bg-[#f5f8fa] border-[#d1d9de]")}>
              <p className={cn("text-[9px] font-semibold uppercase tracking-wider mb-1.5", isDark ? "text-white/35" : "text-[#00171F]/35")}>{kpi.label}</p>
              <div className="flex items-baseline gap-2">
                <span className={cn("text-[20px] font-bold leading-none", isDark ? "text-white" : "text-[#00171F]")}>{kpi.value}</span>
                <span className={cn("text-[11px] font-semibold", kpi.positive ? "text-[#00E96C]" : "text-[#ef4444]")}>{kpi.change}</span>
              </div>
              <p className={cn("text-[9px] mt-1", isDark ? "text-white/30" : "text-[#00171F]/30")}>{kpi.sub}</p>
            </div>
          ))}
        </div>
      );
    }

    case "dev-drilling-chart": {
      const drillingData = [
        { month: "Apr", spudded: 1, completed: 0, permits: 2 },
        { month: "May", spudded: 0, completed: 1, permits: 1 },
        { month: "Jun", spudded: 2, completed: 1, permits: 3 },
        { month: "Jul", spudded: 1, completed: 2, permits: 1 },
        { month: "Aug", spudded: 1, completed: 0, permits: 2 },
        { month: "Sep", spudded: 0, completed: 1, permits: 2 },
        { month: "Oct", spudded: 2, completed: 1, permits: 3 },
        { month: "Nov", spudded: 1, completed: 2, permits: 1 },
        { month: "Dec", spudded: 0, completed: 1, permits: 2 },
        { month: "Jan", spudded: 1, completed: 0, permits: 3 },
        { month: "Feb", spudded: 2, completed: 1, permits: 2 },
        { month: "Mar", spudded: 1, completed: 2, permits: 1 },
      ];
      return (
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={drillingData} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#1a2830" : "#EDF3F5"} />
              <XAxis dataKey="month" stroke={isDark ? "#ffffff30" : "#00171F50"} fontSize={9} tickLine={false} axisLine={false} />
              <YAxis stroke={isDark ? "#ffffff30" : "#00171F50"} fontSize={9} tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ backgroundColor: isDark ? "#1a2830" : "#fff", borderColor: isDark ? "#ffffff15" : "#d1d9de", fontSize: "11px", borderRadius: "8px", color: isDark ? "#e0e8ec" : "#00171F" }} />
              <Legend wrapperStyle={{ fontSize: "10px" }} />
              <Bar dataKey="spudded" name="Wells Spudded" fill="#00E96C" radius={[2, 2, 0, 0]} />
              <Bar dataKey="completed" name="Completed" fill="#00A1E1" radius={[2, 2, 0, 0]} />
              <Bar dataKey="permits" name="Permits" fill="#f59e0b" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      );
    }

    case "dev-nearby-wells":
      return (
        <div className="overflow-x-auto">
          <table className={cn("w-full text-[11px]", isDark ? "text-white/70" : "text-[#00171F]/70")}>
            <thead>
              <tr className={cn("border-b", isDark ? "border-white/10" : "border-[#d1d9de]")}>
                {["Well Name", "Operator", "Formation", "IP-30 (bbl/d)", "Lateral (ft)", "Status"].map(h => (
                  <th key={h} className={cn("text-left py-2 px-2 font-semibold text-[10px] uppercase tracking-wider", isDark ? "text-white/40" : "text-[#00171F]/40")}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Mustang 14H-1", op: "Diamondback", fm: "Wolfcamp A", ip: "2,105", lat: "10,540", status: "Producing" },
                { name: "Stallion 12H-2", op: "Pioneer", fm: "Wolfcamp A", ip: "1,890", lat: "9,800", status: "Producing" },
                { name: "Bronco 41-3H", op: "Conoco", fm: "Wolfcamp B", ip: "1,650", lat: "10,200", status: "Producing" },
                { name: "Ranger 12-4H", op: "Diamondback", fm: "Spraberry", ip: "1,420", lat: "9,600", status: "Producing" },
                { name: "Colt 41-5H", op: "EOG", fm: "Wolfcamp A", ip: "2,340", lat: "10,800", status: "Producing" },
                { name: "Maverick 14-6H", op: "Pioneer", fm: "Wolfcamp B", ip: "1,280", lat: "8,400", status: "Shut-in" },
                { name: "Outlaw 12-7H", op: "Oxy", fm: "Wolfcamp A", ip: "1,950", lat: "10,100", status: "Producing" },
                { name: "Thunder 41-8H", op: "Diamondback", fm: "Spraberry", ip: "1,100", lat: "7,200", status: "Plugged" },
              ].map((w, i) => (
                <tr key={i} className={cn("border-b", isDark ? "border-white/5" : "border-[#00171F]/5")}>
                  <td className="py-2 px-2 font-medium">{w.name}</td>
                  <td className="py-2 px-2">{w.op}</td>
                  <td className="py-2 px-2">{w.fm}</td>
                  <td className={cn("py-2 px-2 font-semibold", Number(w.ip.replace(",", "")) > 1800 ? "text-[#00E96C]" : isDark ? "text-white" : "text-[#00171F]")}>{w.ip}</td>
                  <td className="py-2 px-2">{w.lat}</td>
                  <td className="py-2 px-2">
                    <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-medium",
                      w.status === "Producing" ? "bg-[#00E96C]/15 text-[#00E96C]" :
                      w.status === "Shut-in" ? "bg-[#f59e0b]/15 text-[#f59e0b]" :
                      "bg-[#ef4444]/15 text-[#ef4444]"
                    )}>{w.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "prod-well-inventory":
      return (
        <div className="overflow-x-auto">
          <table className={cn("w-full text-[11px]", isDark ? "text-white/70" : "text-[#00171F]/70")}>
            <thead>
              <tr className={cn("border-b", isDark ? "border-white/10" : "border-[#d1d9de]")}>
                {["Well Name", "API #", "Operator", "Formation", "Spud Date", "Lateral (ft)", "IP-30 (bbl/d)", "Cum Oil (Mbbl)", "Status"].map(h => (
                  <th key={h} className={cn("text-left py-2 px-2 font-semibold text-[10px] uppercase tracking-wider whitespace-nowrap", isDark ? "text-white/40" : "text-[#00171F]/40")}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Mustang 14H-1", api: "42-329-41205", op: "Diamondback", fm: "Wolfcamp A", spud: "2025-08-14", lat: "10,540", ip: "2,105", cum: "186.4", status: "Producing" },
                { name: "Colt 41-5H", api: "42-329-41198", op: "EOG", fm: "Wolfcamp A", spud: "2025-06-02", lat: "10,800", ip: "2,340", cum: "224.1", status: "Producing" },
                { name: "Stallion 12H-2", api: "42-329-41187", op: "Pioneer", fm: "Wolfcamp A", spud: "2025-03-18", lat: "9,800", ip: "1,890", cum: "198.7", status: "Producing" },
                { name: "Outlaw 12-7H", api: "42-329-41176", op: "Oxy", fm: "Wolfcamp A", spud: "2025-01-10", lat: "10,100", ip: "1,950", cum: "210.3", status: "Producing" },
                { name: "Bronco 41-3H", api: "42-329-41165", op: "Conoco", fm: "Wolfcamp B", spud: "2024-11-22", lat: "10,200", ip: "1,650", cum: "172.8", status: "Producing" },
                { name: "Ranger 12-4H", api: "42-329-41154", op: "Diamondback", fm: "Spraberry", spud: "2024-09-05", lat: "9,600", ip: "1,420", cum: "156.2", status: "Producing" },
                { name: "Maverick 14-6H", api: "42-329-41143", op: "Pioneer", fm: "Wolfcamp B", spud: "2024-06-12", lat: "8,400", ip: "1,280", cum: "138.5", status: "Shut-in" },
                { name: "Thunder 41-8H", api: "42-329-41132", op: "Diamondback", fm: "Spraberry", spud: "2023-12-01", lat: "7,200", ip: "1,100", cum: "142.1", status: "Plugged" },
              ].map((w, i) => (
                <tr key={i} className={cn("border-b", isDark ? "border-white/5" : "border-[#00171F]/5")}>
                  <td className="py-2 px-2 font-medium whitespace-nowrap">{w.name}</td>
                  <td className={cn("py-2 px-2 font-mono text-[10px] whitespace-nowrap", isDark ? "text-white/40" : "text-[#00171F]/40")}>{w.api}</td>
                  <td className="py-2 px-2 whitespace-nowrap">{w.op}</td>
                  <td className="py-2 px-2 whitespace-nowrap">{w.fm}</td>
                  <td className="py-2 px-2 whitespace-nowrap">{w.spud}</td>
                  <td className="py-2 px-2 text-right">{w.lat}</td>
                  <td className={cn("py-2 px-2 text-right font-semibold", Number(w.ip.replace(",", "")) > 1800 ? "text-[#00E96C]" : isDark ? "text-white" : "text-[#00171F]")}>{w.ip}</td>
                  <td className="py-2 px-2 text-right">{w.cum}</td>
                  <td className="py-2 px-2">
                    <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full font-medium",
                      w.status === "Producing" ? "bg-[#00E96C]/15 text-[#00E96C]" :
                      w.status === "Shut-in" ? "bg-[#f59e0b]/15 text-[#f59e0b]" :
                      "bg-[#ef4444]/15 text-[#ef4444]"
                    )}>{w.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "prod-lease-production": {
      const leaseData = [
        { date: "Oct 21", oil: 1200, gas: 4200 }, { date: "Jan 22", oil: 1800, gas: 4500 },
        { date: "Apr 22", oil: 2600, gas: 5800 }, { date: "Jul 22", oil: 3400, gas: 6200 },
        { date: "Oct 22", oil: 4200, gas: 7100 }, { date: "Jan 23", oil: 4800, gas: 7800 },
        { date: "Apr 23", oil: 5000, gas: 8200 }, { date: "Jul 23", oil: 4600, gas: 7500 },
        { date: "Oct 23", oil: 3800, gas: 6800 }, { date: "Jan 24", oil: 2400, gas: 5200 },
        { date: "Apr 24", oil: 1500, gas: 4000 }, { date: "Jul 24", oil: 1800, gas: 4500 },
        { date: "Oct 24", oil: 2800, gas: 5500 }, { date: "Jan 25", oil: 3200, gas: 5800 },
        { date: "Apr 25", oil: 3000, gas: 5200 }, { date: "Jul 25", oil: 2800, gas: 4800 },
        { date: "Oct 25", oil: 2600, gas: 4500 }, { date: "Dec 25", oil: 2500, gas: 4200 },
      ];
      return (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className={cn("text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border", isDark ? "text-[#00E96C] border-[#00E96C]/30 bg-[#00E96C]/8" : "text-[#00E96C] border-[#00E96C]/30 bg-[#00E96C]/5")}>Daily Rates</span>
          </div>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={leaseData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#1a2830" : "#EDF3F5"} />
                <XAxis dataKey="date" stroke={isDark ? "#ffffff30" : "#00171F50"} fontSize={9} tickLine={false} axisLine={false} />
                <YAxis yAxisId="oil" stroke={isDark ? "#ef4444" : "#ef4444"} fontSize={9} tickLine={false} axisLine={false} label={{ value: "oil_bbl_day", angle: -90, position: "insideLeft", style: { fontSize: 8, fill: isDark ? "#ffffff40" : "#ef4444" } }} />
                <YAxis yAxisId="gas" orientation="right" stroke={isDark ? "#6366f1" : "#4f46e5"} fontSize={9} tickLine={false} axisLine={false} label={{ value: "gas_mcf_day", angle: 90, position: "insideRight", style: { fontSize: 8, fill: isDark ? "#ffffff40" : "#4f46e5" } }} />
                <Tooltip contentStyle={{ backgroundColor: isDark ? "#1a2830" : "#fff", borderColor: isDark ? "#ffffff15" : "#d1d9de", fontSize: "11px", borderRadius: "8px", color: isDark ? "#e0e8ec" : "#00171F" }} />
                <Legend wrapperStyle={{ fontSize: "10px" }} />
                <Line yAxisId="oil" type="monotone" dataKey="oil" name="oil_bbl_day" stroke="#ef4444" strokeWidth={1.5} dot={false} />
                <Line yAxisId="gas" type="monotone" dataKey="gas" name="gas_mcf_day" stroke={isDark ? "#818cf8" : "#4f46e5"} strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      );
    }

    case "prod-decline-curve": {
      const declineData = Array.from({ length: 121 }, (_, i) => {
        const month = i;
        const actualOil = month <= 60 ? Math.round(1200 * Math.pow(1 + 0.8 * 1.2, -0.8) * Math.pow(1 + 0.8 * 1.2 * month / 12, -1 / 0.8) * (1 + (Math.random() - 0.5) * 0.15) * 10) / 10 : undefined;
        const actualGas = month <= 60 ? Math.round(400 * Math.pow(1 + 0.6 * 1.0, -0.6) * Math.pow(1 + 0.6 * 1.0 * month / 12, -1 / 0.6) * (1 + (Math.random() - 0.5) * 0.18) * 10) / 10 : undefined;
        const forecastOil = Math.round(1200 * Math.pow(1 + 0.8 * 1.2, -0.8) * Math.pow(1 + 0.8 * 1.2 * month / 12, -1 / 0.8) * 10) / 10;
        const forecastGas = Math.round(400 * Math.pow(1 + 0.6 * 1.0, -0.6) * Math.pow(1 + 0.6 * 1.0 * month / 12, -1 / 0.6) * 10) / 10;
        return { month, actualOil, actualGas, forecastOil, forecastGas };
      });
      return (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className={cn("text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border", isDark ? "text-[#0DC0D4] border-[#0DC0D4]/30 bg-[#0DC0D4]/8" : "text-[#0DC0D4] border-[#0DC0D4]/30 bg-[#0DC0D4]/5")}>Decline Curve</span>
          </div>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={declineData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#1a2830" : "#EDF3F5"} />
                <XAxis dataKey="month" stroke={isDark ? "#ffffff30" : "#00171F50"} fontSize={9} tickLine={false} axisLine={false} label={{ value: "Production Month", position: "insideBottom", offset: -2, style: { fontSize: 9, fill: isDark ? "#ffffff40" : "#00171F50" } }} />
                <YAxis stroke={isDark ? "#ffffff30" : "#00171F50"} fontSize={9} tickLine={false} axisLine={false} label={{ value: "Rate (bbl/d or mcf/d)", angle: -90, position: "insideLeft", style: { fontSize: 8, fill: isDark ? "#ffffff40" : "#00171F50" } }} />
                <Tooltip contentStyle={{ backgroundColor: isDark ? "#1a2830" : "#fff", borderColor: isDark ? "#ffffff15" : "#d1d9de", fontSize: "11px", borderRadius: "8px", color: isDark ? "#e0e8ec" : "#00171F" }} />
                <Legend wrapperStyle={{ fontSize: "9px" }} />
                <Line type="monotone" dataKey="actualOil" name="Actual Oil" stroke="#00A1E1" strokeWidth={2} dot={false} connectNulls={false} />
                <Line type="monotone" dataKey="actualGas" name="Actual Gas" stroke="#ef4444" strokeWidth={2} dot={false} connectNulls={false} />
                <Line type="monotone" dataKey="forecastOil" name="Forecast Oil" stroke="#00A1E1" strokeWidth={1.5} dot={false} strokeDasharray="4 3" />
                <Line type="monotone" dataKey="forecastGas" name="Forecast Gas" stroke="#ef4444" strokeWidth={1.5} dot={false} strokeDasharray="4 3" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      );
    }

    default:
      return <div className={cn("h-32 flex items-center justify-center text-xs", isDark ? "text-white/30" : "text-[#00171F]/30")}>Widget unavailable</div>;
  }
}

// ── Palette item ──

function PaletteCheckboxItem({
  widget,
  checked,
  onToggle,
  isNew,
}: {
  widget: DashboardWidget;
  checked: boolean;
  onToggle: (id: string) => void;
  isNew?: boolean;
}) {
  const { isDark } = useTheme();
  return (
    <div
      onClick={() => onToggle(widget.id)}
      className={cn(
        "flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs transition-all cursor-pointer",
        isDark
          ? "hover:bg-white/[0.04]"
          : "hover:bg-[#00A1E1]/[0.03]"
      )}
    >
      <span className="text-[#00A1E1]">{iconMap[widget.icon]}</span>
      <span className={cn("flex-1 font-medium truncate text-[12px]", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{widget.title}</span>
      {isNew && (
        <span className={cn(
          "flex items-center justify-center px-[7px] py-px rounded-full font-semibold text-[9px] text-center tracking-[0.17px] leading-[13.5px] whitespace-nowrap shrink-0",
          isDark ? "bg-[#00A1E1]/15 text-[#0DC0D4]" : "bg-[#daf5fe] text-[#24a1c0]"
        )}>
          New
        </span>
      )}
      {/* Toggle switch */}
      <div className={cn(
        "shrink-0 w-[34px] h-[20px] rounded-full relative transition-colors duration-200",
        checked
          ? "bg-[#0DC0D4]"
          : isDark ? "bg-white/15" : "bg-[#d1d9de]"
      )}>
        <div className={cn(
          "absolute top-[2px] w-[16px] h-[16px] rounded-full bg-white shadow-sm transition-transform duration-200",
          checked ? "translate-x-[16px]" : "translate-x-[2px]"
        )} />
      </div>
    </div>
  );
}

// ── Palette Modal with checkboxes ──

function PaletteModal({
  modalPosition,
  isDragging: isDraggingModal,
  handleModalMouseDown,
  generatedWidgets,
  dashboardWidgets,
  setDashboardWidgets,
  newlyGeneratedIds,
  onClose,
}: {
  modalPosition: { x: number; y: number };
  isDragging: boolean;
  handleModalMouseDown: (e: React.MouseEvent) => void;
  generatedWidgets: DashboardWidget[];
  dashboardWidgets: DashboardWidget[];
  setDashboardWidgets: React.Dispatch<React.SetStateAction<DashboardWidget[]>>;
  newlyGeneratedIds: Set<string>;
  onClose: () => void;
}) {
  const { isDark } = useTheme();
  const activeIds = new Set(dashboardWidgets.map((w) => w.id));

  // Local selection state initialized from current dashboard widgets
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => {
    const ids = new Set<string>();
    generatedWidgets.forEach((w) => {
      if (activeIds.has(w.id)) ids.add(w.id);
    });
    return ids;
  });

  // Sync selection when new follow-up widgets arrive while modal is open
  useEffect(() => {
    const currentActiveIds = new Set(dashboardWidgets.map((w) => w.id));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      let changed = false;
      generatedWidgets.forEach((w) => {
        if (currentActiveIds.has(w.id) && !next.has(w.id)) {
          next.add(w.id);
          changed = true;
        }
      });
      return changed ? next : prev;
    });
  }, [generatedWidgets, dashboardWidgets]);

  const toggleItem = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);

      // Apply immediately to dashboard
      const widget = generatedWidgets.find((w) => w.id === id);
      if (widget) {
        if (next.has(id)) {
          // Add to dashboard
          setDashboardWidgets((prevDash) => {
            if (prevDash.find((w) => w.id === id)) return prevDash;
            return [...prevDash, widget];
          });
        } else {
          // Remove from dashboard
          setDashboardWidgets((prevDash) => prevDash.filter((w) => w.id !== id));
        }
      }

      return next;
    });
  }, [generatedWidgets, setDashboardWidgets]);

  const visWidgets = generatedWidgets.filter((w) => w.category === "visualization");
  const dataWidgets = generatedWidgets.filter((w) => w.category === "dataset" || w.category === "kpi");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "fixed z-[9999] rounded-xl shadow-2xl border w-[380px] max-h-[520px] flex flex-col",
        isDark
          ? "bg-[#131f26] border-white/10"
          : "bg-white border-[#d1d9de]"
      )}
      style={{
        left: `${modalPosition.x}px`,
        top: `${modalPosition.y}px`,
        cursor: isDraggingModal ? 'grabbing' : 'default',
      }}
      onMouseDown={handleModalMouseDown}
    >
      {/* Header */}
      <div className={cn(
        "modal-header px-4 py-3 border-b flex items-center justify-between cursor-grab active:cursor-grabbing select-none",
        isDark ? "border-white/8" : "border-[#d1d9de]"
      )}>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-[#0DC0D4] flex items-center justify-center">
            <Database size={11} className="text-white" />
          </div>
          <h3 className={cn("font-semibold text-[14px]", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>Sources</h3>
        </div>
        <button
          onClick={onClose}
          className={cn("p-1 rounded transition-colors", isDark ? "hover:bg-white/8" : "hover:bg-[#EDF3F5]")}
        >
          <X size={14} className={isDark ? "text-white/40" : "text-[#00171F]/40"} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1.5">
        {generatedWidgets.length === 0 ? (
          <p className={cn("text-[11px] px-1 pt-1 italic", isDark ? "text-white/30" : "text-[#00171F]/35")}>
            Send a prompt to generate widgets
          </p>
        ) : (
          <>
            {visWidgets.length > 0 && (
              <>
                <p className={cn("text-[9px] font-semibold uppercase tracking-[0.45px] px-1 pt-1", isDark ? "text-white/30" : "text-[#00171F]/35")}>
                  Visualizations
                </p>
                {visWidgets.map((w) => (
                  <PaletteCheckboxItem
                    key={w.id}
                    widget={w}
                    checked={selectedIds.has(w.id)}
                    onToggle={toggleItem}
                    isNew={newlyGeneratedIds.has(w.id)}
                  />
                ))}
              </>
            )}
            {dataWidgets.length > 0 && (
              <>
                <p className={cn("text-[9px] font-semibold uppercase tracking-[0.45px] px-1 pt-2.5", isDark ? "text-white/30" : "text-[#00171F]/35")}>
                  Data & KPIs
                </p>
                {dataWidgets.map((w) => (
                  <PaletteCheckboxItem
                    key={w.id}
                    widget={w}
                    checked={selectedIds.has(w.id)}
                    onToggle={toggleItem}
                    isNew={newlyGeneratedIds.has(w.id)}
                  />
                ))}
              </>
            )}
          </>
        )}
      </div>

      {/* Footer info */}
      {generatedWidgets.length > 0 && (
        <div className={cn("px-4 py-2.5 border-t", isDark ? "border-white/8" : "border-[#edf3f5]")}>
          <p className={cn("text-[11px] text-center", isDark ? "text-white/25" : "text-[#00171F]/30")}>
            {selectedIds.size} of {generatedWidgets.length} active
          </p>
        </div>
      )}
    </motion.div>
  );
}

// ── Drop zone ──

function DashboardDropZone({ onDrop, children, isEmpty, scrollRef }: { onDrop: (widget: DashboardWidget) => void; children: React.ReactNode; isEmpty: boolean; scrollRef?: React.RefObject<HTMLDivElement | null> }) {
  const { isDark } = useTheme();
  const [{ isOver, canDrop }, drop] = useDrop({
    accept: PALETTE_ITEM_TYPE,
    drop: (item: { widget: DashboardWidget }) => {
      onDrop(item.widget);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  });

  return (
    <div
      ref={(node) => {
        drop(node);
        if (scrollRef && node) {
          (scrollRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }
      }}
      className={cn(
        "flex-1 overflow-y-auto p-3 space-y-3 transition-colors duration-200",
        isOver && canDrop ? "bg-[#00A1E1]/5" : isDark ? "bg-[#0f1a20]" : "bg-[#EDF3F5]",
        canDrop && !isOver && (isDark ? "bg-[#0f1a20]" : "bg-[#EDF3F5]")
      )}
    >
      {isEmpty && !isOver && (
        <div className="h-full flex flex-col items-center justify-center text-center p-6">
          <div className="w-14 h-14 rounded-2xl bg-[#00A1E1]/10 flex items-center justify-center mb-3">
            <Plus size={24} className="text-[#00A1E1]/40" />
          </div>
          <p className={cn("text-sm font-medium mb-1", isDark ? "text-white/40" : "text-[#00171F]/40")}>Empty Dashboard</p>
          <p className={cn("text-xs max-w-[200px]", isDark ? "text-white/30" : "text-[#00171F]/30")}>
            Drag widgets from the panel above, or click the + button to add them
          </p>
        </div>
      )}
      {isOver && canDrop && isEmpty && (
        <div className="h-32 rounded-xl border-2 border-dashed border-[#00A1E1]/40 bg-[#00A1E1]/5 flex items-center justify-center">
          <p className="text-xs font-medium text-[#00A1E1]/60">Drop here to add</p>
        </div>
      )}
      {children}
      {isOver && canDrop && !isEmpty && (
        <div className="h-20 rounded-xl border-2 border-dashed border-[#00A1E1]/40 bg-[#00A1E1]/5 flex items-center justify-center">
          <p className="text-xs font-medium text-[#00A1E1]/60">Drop here to add</p>
        </div>
      )}
    </div>
  );
}

// ── Skeleton shimmer for loading state ──

function SkeletonCard({ delay = 0 }: { delay?: number }) {
  const { isDark } = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay }}
      className={cn("rounded-[14px] border overflow-hidden", isDark ? "bg-[#1a2830] border-white/10" : "bg-white border-[#d1d9de]")}
    >
      {/* Header skeleton */}
      <div className={cn("flex items-center gap-2 px-3 h-[43px] border-b", isDark ? "border-white/8" : "border-[#edf3f5]")}>
        <div className="w-4 h-4 rounded bg-[#00A1E1]/10 skeleton-shimmer" />
        <div className={cn("h-3 w-28 rounded-full skeleton-shimmer", isDark ? "bg-white/8" : "bg-[#00171F]/6")} />
      </div>
      {/* Body skeleton */}
      <div className="p-4 space-y-3">
        <div className="flex items-end gap-1.5 h-[140px] pb-2">
          {[65, 80, 55, 90, 70, 85, 60, 75, 95, 50, 88, 72].map((h, i) => (
            <div
              key={i}
              className={cn("flex-1 rounded-t-sm skeleton-shimmer", isDark ? "bg-gradient-to-t from-[#00A1E1]/12 to-[#00A1E1]/5" : "bg-gradient-to-t from-[#00A1E1]/8 to-[#00A1E1]/3")}
              style={{ height: `${h}%`, animationDelay: `${i * 80}ms` }}
            />
          ))}
        </div>
        <div className="flex gap-6">
          <div className={cn("h-2 w-12 rounded-full skeleton-shimmer", isDark ? "bg-white/6" : "bg-[#00171F]/5")} />
          <div className={cn("h-2 w-16 rounded-full skeleton-shimmer", isDark ? "bg-white/6" : "bg-[#00171F]/5")} />
          <div className={cn("h-2 w-10 rounded-full skeleton-shimmer", isDark ? "bg-white/6" : "bg-[#00171F]/5")} />
        </div>
      </div>
    </motion.div>
  );
}

function SkeletonKPI({ delay = 0 }: { delay?: number }) {
  const { isDark } = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay }}
      className={cn("rounded-[14px] border overflow-hidden", isDark ? "bg-[#1a2830] border-white/10" : "bg-white border-[#d1d9de]")}
    >
      <div className={cn("flex items-center gap-2 px-3 h-[43px] border-b", isDark ? "border-white/8" : "border-[#edf3f5]")}>
        <div className="w-4 h-4 rounded bg-[#00E96C]/10 skeleton-shimmer" />
        <div className={cn("h-3 w-20 rounded-full skeleton-shimmer", isDark ? "bg-white/8" : "bg-[#00171F]/6")} />
      </div>
      <div className="p-4 grid grid-cols-2 gap-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={cn("rounded-[10px] p-3 space-y-2", isDark ? "bg-white/5" : "bg-[#EDF3F5]")}>
            <div className={cn("h-2 w-14 rounded-full skeleton-shimmer", isDark ? "bg-white/8" : "bg-[#00171F]/6")} style={{ animationDelay: `${i * 100}ms` }} />
            <div className={cn("h-4 w-16 rounded-full skeleton-shimmer", isDark ? "bg-white/12" : "bg-[#00171F]/8")} style={{ animationDelay: `${i * 100 + 50}ms` }} />
            <div className={cn("h-2 w-10 rounded-full skeleton-shimmer", isDark ? "bg-white/6" : "bg-[#00171F]/5")} style={{ animationDelay: `${i * 100 + 100}ms` }} />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function SkeletonTable({ delay = 0 }: { delay?: number }) {
  const { isDark } = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay }}
      className={cn("rounded-[14px] border overflow-hidden", isDark ? "bg-[#1a2830] border-white/10" : "bg-white border-[#d1d9de]")}
    >
      <div className={cn("flex items-center gap-2 px-3 h-[43px] border-b", isDark ? "border-white/8" : "border-[#edf3f5]")}>
        <div className={cn("w-4 h-4 rounded skeleton-shimmer", isDark ? "bg-white/10" : "bg-[#00171F]/8")} />
        <div className={cn("h-3 w-24 rounded-full skeleton-shimmer", isDark ? "bg-white/8" : "bg-[#00171F]/6")} />
      </div>
      <div className="p-4 space-y-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex gap-3" style={{ animationDelay: `${i * 60}ms` }}>
            <div className={cn("h-2.5 flex-[2] rounded-full skeleton-shimmer", isDark ? "bg-white/6" : "bg-[#00171F]/5")} />
            <div className={cn("h-2.5 flex-1 rounded-full skeleton-shimmer", isDark ? "bg-white/5" : "bg-[#00171F]/4")} />
            <div className={cn("h-2.5 flex-1 rounded-full skeleton-shimmer", isDark ? "bg-white/5" : "bg-[#00171F]/4")} />
            <div className={cn("h-2.5 w-12 rounded-full skeleton-shimmer", isDark ? "bg-white/8" : "bg-[#00171F]/6")} />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ── Status indicator component ──

type GenerationStatus = "idle" | "generating" | "generated";

function StatusIndicator({ status }: { status: GenerationStatus }) {
  return (
    <AnimatePresence mode="wait">
      {status === "generating" && (
        <motion.div
          key="generating"
          initial={{ opacity: 0, x: -8, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 8, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#00A1E1]/10"
        >
          <Loader2 size={11} className="text-[#00A1E1] animate-spin" />
          <span className="text-[10px] font-semibold text-[#00A1E1] tracking-[0.2px]">Generating</span>
          <span className="flex gap-[2px]">
            <span className="w-[3px] h-[3px] rounded-full bg-[#00A1E1] animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="w-[3px] h-[3px] rounded-full bg-[#00A1E1] animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="w-[3px] h-[3px] rounded-full bg-[#00A1E1] animate-bounce" style={{ animationDelay: "300ms" }} />
          </span>
        </motion.div>
      )}
      {status === "generated" && (
        <motion.div
          key="generated"
          initial={{ opacity: 0, x: -8, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.25 }}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#00E96C]/10"
        >
          <Check size={11} className="text-[#00E96C]" />
          <span className="text-[10px] font-semibold text-[#00E96C] tracking-[0.2px]">Updated</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Main Dashboard Component ──

interface OutputDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  activePrompt?: string;
  onSendFollowUp?: (text: string) => void;
  externalDataOverrides?: Record<string, Record<string, string | number>[]>;
  onInjectChatMessage?: (userText: string, assistantText: string) => void;
}

// ── Drill-down data mapping ──

function getDrillDownData(widgetType: string): { columns: string[]; rows: Record<string, string | number>[] } {
  switch (widgetType) {
    case "production-area":
    case "decline-line":
    case "data-table":
      return {
        columns: ["Date", "Oil (bbl/d)", "Gas (mcf/d)", "Water (bbl/d)", "Pressure (psi)"],
        rows: productionData.map(d => ({ Date: d.date, "Oil (bbl/d)": d.oil, "Gas (mcf/d)": d.gas, "Water (bbl/d)": d.water, "Pressure (psi)": d.pressure })),
      };
    case "pressure-bar":
      return {
        columns: ["Date", "Pressure (psi)", "Water (bbl/d)"],
        rows: productionData.map(d => ({ Date: d.date, "Pressure (psi)": d.pressure, "Water (bbl/d)": d.water })),
      };
    case "output-pie":
      return {
        columns: ["Category", "Value"],
        rows: outputBreakdown.map(d => ({ Category: d.name, Value: d.value })),
      };
    case "kpi-cards":
      return {
        columns: ["Metric", "Value", "Change"],
        rows: [
          { Metric: "Avg Oil Rate", Value: "3,988 bbl/d", Change: "-2.1%" },
          { Metric: "Avg Gas Rate", Value: "1,432 mcf/d", Change: "+5.4%" },
          { Metric: "Water Cut", Value: "12.8%", Change: "+1.2%" },
          { Metric: "Avg Pressure", Value: "2,925 psi", Change: "-3.7%" },
        ],
      };
    case "vessel-bar":
      return {
        columns: ["Zone", "Active Vessels", "Dark", "Spoofing"],
        rows: vesselData.map(d => ({ Zone: d.zone, "Active Vessels": d.active, Dark: d.dark, Spoofing: d.spoofing })),
      };
    case "spoofing-line":
      return {
        columns: ["Day", "Detections"],
        rows: spoofingTrend.map(d => ({ Day: d.day, Detections: d.detections })),
      };
    case "prod-trend-6m":
      return {
        columns: ["Month", "Oil (bbl/d)", "Gas (mcf/d)", "Water (bbl/d)"],
        rows: productionTrend6M.map(d => ({ Month: d.month, "Oil (bbl/d)": d.oil, "Gas (mcf/d)": d.gas, "Water (bbl/d)": d.water })),
      };
    case "underperform-bar":
    case "underperform-table":
      return {
        columns: ["Well", "Actual (bbl/d)", "Expected (bbl/d)", "Efficiency %", "Status"],
        rows: underperformingWells.map(d => ({ Well: d.well, "Actual (bbl/d)": d.actual, "Expected (bbl/d)": d.expected, "Efficiency %": d.efficiency, Status: d.status })),
      };
    case "reservoir-forecast":
      return {
        columns: ["Year", "P10", "P50", "P90"],
        rows: reservoirForecast.map(d => ({ Year: d.year, P10: d.p10, P50: d.p50, P90: d.p90 })),
      };
    case "vessel-route-table":
      return {
        columns: ["Timestamp", "Latitude", "Longitude", "Speed", "Heading", "Status"],
        rows: vesselRouteHistory.map(d => ({ Timestamp: d.timestamp, Latitude: d.lat, Longitude: d.lon, Speed: d.speed, Heading: d.heading, Status: d.status })),
      };
    case "ais-gap-table":
      return {
        columns: ["Zone", "Gaps", "Avg Duration", "Risk Level"],
        rows: aisGapData.map(d => ({ Zone: d.zone, Gaps: d.gaps, "Avg Duration": d.avgDuration, "Risk Level": d.riskLevel })),
      };
    case "sanction-table":
      return {
        columns: ["Vessel", "IMO", "Flag", "Risk", "Encounter", "Date"],
        rows: sanctionEncounters.map(d => ({ Vessel: d.vessel, IMO: d.imo, Flag: d.flag, Risk: d.risk, Encounter: d.encounter, Date: d.date })),
      };
    case "vessel-rig-table":
      return {
        columns: ["Platform", "Vessels", "Closest Distance", "Alerts"],
        rows: vesselNearRigs.map(d => ({ Platform: d.rig, Vessels: d.vessels, "Closest Distance": d.closest, Alerts: d.alerts })),
      };
    default:
      return {
        columns: ["Date", "Oil (bbl/d)", "Gas (mcf/d)", "Water (bbl/d)", "Pressure (psi)"],
        rows: productionData.map(d => ({ Date: d.date, "Oil (bbl/d)": d.oil, "Gas (mcf/d)": d.gas, "Water (bbl/d)": d.water, "Pressure (psi)": d.pressure })),
      };
  }
}

// ── Drill-down modal ──

function DrillDownModal({ widget, onClose, onApply, onChatMessage }: { widget: DashboardWidget; onClose: () => void; onApply: (widgetId: string, rows: Record<string, string | number>[]) => void; onChatMessage?: (userText: string, assistantText: string, updatedRows: Record<string, string | number>[]) => void }) {
  const { isDark } = useTheme();
  const initialData = getDrillDownData(widget.type);
  const [columns] = useState(initialData.columns);
  const [tableRows, setTableRows] = useState(initialData.rows);
  const [editingCell, setEditingCell] = useState<{ row: number; col: string } | null>(null);
  const [editValue, setEditValue] = useState("");
  const [modifiedCells, setModifiedCells] = useState<Set<string>>(new Set());
  const editInputRef = useRef<HTMLInputElement>(null);
  const [pos, setPos] = useState({ x: Math.round(window.innerWidth / 2 - 350), y: 60 });
  const [dragging, setDragging] = useState(false);
  const [dragOff, setDragOff] = useState({ x: 0, y: 0 });
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chatMessages]);

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const text = chatInput;
    setChatInput("");
    setChatMessages(prev => [...prev, { role: 'user', text }]);

    // Parse data modification
    const lower = text.toLowerCase();
    const MONTH_NUMS: Record<string, string> = { jan:'01',january:'01',feb:'02',february:'02',mar:'03',march:'03',apr:'04',april:'04',may:'05',jun:'06',june:'06',jul:'07',july:'07',aug:'08',august:'08',sep:'09',september:'09',oct:'10',october:'10',nov:'11',november:'11',dec:'12',december:'12' };
    const FIELD_KEYWORDS: Record<string, string[]> = { oil:['oil'], gas:['gas'], water:['water'], pressure:['pressure'] };

    // Match field against actual column names (case-insensitive)
    let field = '';
    for (const [keyword, aliases] of Object.entries(FIELD_KEYWORDS)) {
      if (aliases.some(a => lower.includes(a))) {
        // Find matching column case-insensitively
        field = columns.find(c => c.toLowerCase().includes(keyword)) || '';
        break;
      }
    }
    let month: string | null = null;
    let allMonths = /\ball\b/.test(lower);
    if (!allMonths) {
      for (const [k,num] of Object.entries(MONTH_NUMS)) {
        if (lower.includes(k)) {
          // Match both "Jan" and "01" date patterns in the first column
          const firstCol = columns[0];
          const sampleVal = String(tableRows[0]?.[firstCol] ?? '');
          // If dates are like "2023-01", match by number. If like "Jan 2023", match by abbreviation
          month = sampleVal.includes('-') ? num : k.charAt(0).toUpperCase() + k.slice(1, 3);
          break;
        }
      }
    }

    if (field) {
      const pctMatch = lower.match(/(\d+)\s*%/);
      const valMatch = lower.match(/(?:to\s+)?(\d[\d,]*(?:\.\d+)?)/);
      let description = '';
      const firstCol = columns[0];
      const newRows = tableRows.map((row, idx) => {
        const rowDate = String(row[firstCol] ?? '');
        const matches = allMonths || (month && (rowDate.includes(month) || rowDate.includes(`-${month}`)));
        if (!matches) return row;
        const current = Number(row[field]) || 0;
        let newVal: number;
        if (pctMatch) {
          const pct = parseInt(pctMatch[1]);
          const isDecrease = /\b(decrease|lower|reduce|down)\b/.test(lower);
          newVal = Math.round(current * (1 + (isDecrease ? -pct : pct) / 100));
          description = `${field} ${isDecrease ? 'decreased' : 'increased'} by ${pct}%`;
        } else if (valMatch) {
          newVal = parseFloat(valMatch[1].replace(/,/g, ''));
          description = `${field} set to ${newVal.toLocaleString()}`;
        } else {
          return row;
        }
        setModifiedCells(prev => { const s = new Set(prev); s.add(`${idx}-${field}`); return s; });
        return { ...row, [field]: newVal };
      });

      if (description) {
        const target = allMonths ? 'all months' : month ?? 'the specified period';
        const fullDesc = `Done — ${description} for ${target}. The table has been updated.`;
        setTableRows(newRows);
        setTimeout(() => setChatMessages(prev => [...prev, { role: 'assistant', text: fullDesc }]), 400);
        // Sync with main chat
        if (onChatMessage) {
          onChatMessage(text, fullDesc, newRows);
        }
      } else {
        setTimeout(() => setChatMessages(prev => [...prev, { role: 'assistant', text: `I couldn't parse a specific change. Try something like "Set oil for Jan to 2500" or "Increase gas by 10%".` }]), 400);
      }
    } else {
      setTimeout(() => setChatMessages(prev => [...prev, { role: 'assistant', text: `I can modify data in this table. Try commands like:\n• "Set oil for Jan to 2500"\n• "Increase all gas values by 15%"\n• "Change pressure for Mar to 3200"` }]), 400);
    }
  };

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX - dragOff.x, y: e.clientY - dragOff.y });
    const onUp = () => setDragging(false);
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    return () => { document.removeEventListener("mousemove", onMove); document.removeEventListener("mouseup", onUp); };
  }, [dragging, dragOff]);

  useEffect(() => {
    if (editingCell && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingCell]);

  const handleHeaderMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    setDragging(true);
    setDragOff({ x: e.clientX - pos.x, y: e.clientY - pos.y });
  };

  const startEdit = (rowIdx: number, col: string) => {
    setEditingCell({ row: rowIdx, col });
    setEditValue(String(tableRows[rowIdx][col]));
  };

  const commitEdit = () => {
    if (!editingCell) return;
    const { row, col } = editingCell;
    const original = tableRows[row][col];
    const newVal = typeof original === "number" ? (Number(editValue) || 0) : editValue;
    if (newVal !== original) {
      setTableRows(prev => prev.map((r, i) => i === row ? { ...r, [col]: newVal } : r));
      setModifiedCells(prev => new Set(prev).add(`${row}-${col}`));
    }
    setEditingCell(null);
  };

  const riskColor = (val: string) => {
    const v = String(val).toLowerCase();
    if (v === "critical") return "text-[#ef4444]";
    if (v === "high" || v === "warning") return "text-[#f59e0b]";
    if (v === "medium") return "text-[#00A1E1]";
    if (v === "low" || v === "normal") return "text-[#00E96C]";
    return "";
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      style={{ left: pos.x, top: pos.y }}
      className={cn(
        "fixed z-[10000] w-[700px] max-h-[70vh] rounded-xl shadow-2xl border flex flex-col",
        isDark ? "bg-[#131f26] border-white/10" : "bg-white border-[#d1d9de]"
      )}
    >
      {/* Draggable header */}
      <div
        onMouseDown={handleHeaderMouseDown}
        className={cn("flex items-center justify-between px-5 py-3.5 border-b shrink-0 cursor-grab active:cursor-grabbing select-none", isDark ? "border-white/10" : "border-[#edf3f5]")}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#0DC0D4]/10 flex items-center justify-center">
            <Database size={16} className="text-[#0DC0D4]" />
          </div>
          <div>
            <h3 className={cn("text-[15px] font-semibold", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>{widget.title}</h3>
            <p className={cn("text-[11px]", isDark ? "text-white/40" : "text-[#00171F]/40")}>
              Raw dataset — {tableRows.length} records
              {modifiedCells.size > 0 && <span className="text-[#f59e0b] ml-1">· {modifiedCells.size} edited</span>}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className={cn("p-1.5 rounded-lg transition-colors", isDark ? "text-white/40 hover:text-white hover:bg-white/8" : "text-[#00171F]/40 hover:text-[#00171F] hover:bg-[#EDF3F5]")}
        >
          <X size={16} />
        </button>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto min-h-0">
        <table className="w-full text-left">
          <thead className={cn("sticky top-0 z-10", isDark ? "bg-[#1a2830]" : "bg-[#f8fafb]")}>
            <tr>
              {columns.map(col => (
                <th key={col} className={cn("px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap border-b", isDark ? "text-white/40 border-white/[0.06]" : "text-[#00171F]/40 border-[#edf3f5]")}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={cn("divide-y", isDark ? "divide-white/[0.04]" : "divide-[#edf3f5]")}>
            {tableRows.map((row, i) => (
              <tr key={i} className={cn("transition-colors", isDark ? "hover:bg-white/[0.03]" : "hover:bg-[#EDF3F5]/50")}>
                {columns.map(col => {
                  const val = row[col];
                  const cellKey = `${i}-${col}`;
                  const isEditing = editingCell?.row === i && editingCell?.col === col;
                  const isModified = modifiedCells.has(cellKey);
                  const colorClass = riskColor(String(val));
                  return (
                    <td
                      key={col}
                      className={cn(
                        "px-4 py-2 text-[12px] whitespace-nowrap cursor-pointer",
                        isModified && "bg-[#f59e0b]/8",
                        colorClass || (isDark ? "text-white/70" : "text-[#00171F]/70")
                      )}
                      onDoubleClick={() => startEdit(i, col)}
                    >
                      {isEditing ? (
                        <input
                          ref={editInputRef}
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onBlur={commitEdit}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") commitEdit();
                            if (e.key === "Escape") setEditingCell(null);
                          }}
                          className={cn(
                            "w-full bg-transparent outline-none border-b-2 border-[#0DC0D4] text-[12px] px-0",
                            isDark ? "text-[#e0e8ec]" : "text-[#00171F]"
                          )}
                        />
                      ) : (
                        typeof val === "number" ? val.toLocaleString() : val
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Inline Chat Section */}
      <div className={cn("border-t shrink-0", isDark ? "border-white/10" : "border-[#edf3f5]")}>
        {/* Toggle button */}
        <button
          onClick={() => setShowChat(!showChat)}
          className={cn("flex items-center gap-2 w-full px-5 py-2 text-[11px] font-medium transition-colors", isDark ? "text-[#0DC0D4] hover:bg-white/5" : "text-[#0DC0D4] hover:bg-[#0DC0D4]/5")}
        >
          <MessageSquare size={12} />
          {showChat ? 'Hide chat' : 'Modify data with chat'}
          <ChevronDown size={10} className={cn("ml-auto transition-transform", showChat && "rotate-180")} />
        </button>

        {showChat && (
          <div className={cn("px-4 pb-3", isDark ? "bg-[#0f1820]" : "bg-[#f7fafb]")}>
            {/* Chat messages */}
            {chatMessages.length > 0 && (
              <div className="max-h-[120px] overflow-y-auto mb-2 space-y-2 py-2">
                {chatMessages.map((m, i) => (
                  <div key={i} className={cn("text-[11px] leading-[16px] rounded-lg px-3 py-2 max-w-[85%] whitespace-pre-line", m.role === 'user'
                    ? cn("ml-auto", isDark ? "bg-[#0DC0D4]/15 text-[#0DC0D4]" : "bg-[#0DC0D4]/10 text-[#00171F]")
                    : cn(isDark ? "bg-white/5 text-white/70" : "bg-white text-[#00171F]/70 border border-[#edf3f5]")
                  )}>
                    {m.text}
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>
            )}
            {/* Chat input */}
            <form onSubmit={handleChatSubmit} className="flex items-center gap-2">
              <input
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder='e.g. "Set oil for Jan to 2500"'
                className={cn("flex-1 text-[12px] px-3 py-2 rounded-lg border outline-none transition-colors", isDark ? "bg-[#131f26] border-white/10 text-white placeholder:text-white/25 focus:border-[#0DC0D4]" : "bg-white border-[#d1d9de] text-[#00171F] placeholder:text-[#00171F]/30 focus:border-[#0DC0D4]")}
              />
              <button type="submit" className="flex items-center justify-center size-[30px] rounded-lg bg-[#0DC0D4] text-white hover:bg-[#0bb0c2] transition-colors shrink-0">
                <Send size={12} />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className={cn("flex items-center justify-between px-5 py-3 border-t shrink-0", isDark ? "border-white/10" : "border-[#edf3f5]")}>
        <div className="flex items-center gap-3">
          <span className={cn("text-[11px]", isDark ? "text-white/35" : "text-[#00171F]/35")}>
            {tableRows.length} rows × {columns.length} columns
          </span>
          {modifiedCells.size > 0 && (
            <button
              onClick={() => { setTableRows(initialData.rows); setModifiedCells(new Set()); }}
              className={cn("text-[11px] font-medium transition-colors", isDark ? "text-white/40 hover:text-white" : "text-[#00171F]/40 hover:text-[#00171F]")}
            >
              Reset changes
            </button>
          )}
        </div>
        <div className="flex items-center gap-2">
          {modifiedCells.size === 0 && (
            <span className={cn("text-[10px] italic", isDark ? "text-white/25" : "text-[#00171F]/25")}>Double-click to edit</span>
          )}
          {modifiedCells.size > 0 && (
            <button
              onClick={() => { onApply(widget.id, tableRows); onClose(); }}
              className={cn(
                "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border text-[12px] font-semibold transition-colors",
                isDark
                  ? "border-[#0DC0D4] text-[#0DC0D4] hover:bg-[#0DC0D4]/10"
                  : "border-[#0DC0D4] text-[#0DC0D4] hover:bg-[#0DC0D4]/5"
              )}
            >
              <Check size={12} />
              Apply
            </button>
          )}
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0DC0D4] text-white text-[12px] font-medium hover:bg-[#0bb0c2] transition-colors">
            <Download size={12} />
            Export CSV
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function OutputDashboard({ isOpen, onClose, isExpanded = false, onToggleExpand, activePrompt, onSendFollowUp, externalDataOverrides, onInjectChatMessage }: OutputDashboardProps) {
  const { isDark } = useTheme();
  const [dashboardWidgets, setDashboardWidgets] = useState<DashboardWidget[]>([]);
  const [generatedWidgets, setGeneratedWidgets] = useState<DashboardWidget[]>([]);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [drillDownWidget, setDrillDownWidget] = useState<DashboardWidget | null>(null);
  const [shareAccessDropdownOpen, setShareAccessDropdownOpen] = useState(false);
  const [shareAccess, setShareAccess] = useState<"anyone" | "restricted">("restricted");
  const [shareLinkCopied, setShareLinkCopied] = useState(false);
  const [modalPosition, setModalPosition] = useState({ x: 100, y: 100 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const exportMenuRef = useRef<HTMLDivElement>(null);
  const shareModalRef = useRef<HTMLDivElement>(null);
  const prevPromptRef = useRef<string | undefined>(undefined);
  const [generationStatus, setGenerationStatus] = useState<GenerationStatus>("idle");
  const [showUpdatedBadge, setShowUpdatedBadge] = useState(false);
  const [dataOverrides, setDataOverrides] = useState<Record<string, Record<string, string | number>[]>>({});
  const [newlyAddedIds, setNewlyAddedIds] = useState<Set<string>>(new Set());
  const [newlyGeneratedIds, setNewlyGeneratedIds] = useState<Set<string>>(new Set());
  const [activeDomain, setActiveDomain] = useState<WidgetDomain>("general");
  const [revealKey, setRevealKey] = useState(0);
  const isFirstPromptRef = useRef(true);
  const generationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const statusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Merge external data overrides from chat-driven modifications
  useEffect(() => {
    if (externalDataOverrides && Object.keys(externalDataOverrides).length > 0) {
      setDataOverrides(prev => ({ ...prev, ...externalDataOverrides }));
    }
  }, [externalDataOverrides]);

  // React to activePrompt changes — first prompt replaces, follow-ups append (deduped)
  useEffect(() => {
    if (activePrompt && activePrompt !== prevPromptRef.current) {
      prevPromptRef.current = activePrompt;
      const candidateWidgets = getWidgetsForPrompt(activePrompt).filter(Boolean);
      if (candidateWidgets.length === 0) return;

      const isFirst = isFirstPromptRef.current;

      // Clear any pending timers
      if (generationTimerRef.current) clearTimeout(generationTimerRef.current);
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);

      // Phase 1: Start generating — show skeleton (existing widgets stay visible for follow-ups)
      setGenerationStatus("generating");
      setNewlyAddedIds(new Set());
      setActiveDomain(detectDomain(activePrompt));

      // Phase 2: After delay, add widgets
      generationTimerRef.current = setTimeout(() => {
        // Compute novel widgets inside the updater so we read latest state
        // (React 18 batching safe — avoids stale closure on newlyGenerated)
        setGeneratedWidgets((prev) => {
          const existingIds = new Set(prev.map(w => w.id));
          const novel = candidateWidgets.filter(w => !existingIds.has(w.id));

          if (isFirst) {
            setNewlyGeneratedIds(new Set());
            isFirstPromptRef.current = false;
            setDashboardWidgets(candidateWidgets);
            setNewlyAddedIds(new Set(candidateWidgets.map(w => w.id)));
          } else {
            // Follow-up: mark novel widgets with "New" badge
            setNewlyGeneratedIds(new Set(novel.map(w => w.id)));
            setDashboardWidgets((prevDash) => {
              const dashIds = new Set(prevDash.map(w => w.id));
              const trulyNew = candidateWidgets.filter(w => !dashIds.has(w.id));
              if (trulyNew.length === 0) return prevDash;
              setNewlyAddedIds(new Set(trulyNew.map(w => w.id)));
              return [...prevDash, ...trulyNew];
            });
          }

          return novel.length > 0 ? [...prev, ...novel] : prev;
        });
        setRevealKey((k) => k + 1);
        setGenerationStatus("generated");
        setShowUpdatedBadge(true);

        // Scroll to bottom to reveal newly appended widgets (for follow-ups)
        if (!isFirst) {
          requestAnimationFrame(() => {
            scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
          });
        } else {
          scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
        }

        // Phase 3: Fade out success banner after a bit (badge stays until palette click)
        statusTimerRef.current = setTimeout(() => {
          setGenerationStatus("idle");
        }, 2500);
      }, 1800);
    }

    return () => {
      if (generationTimerRef.current) clearTimeout(generationTimerRef.current);
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    };
  }, [activePrompt]);

  // Reset dashboard when session changes (activePrompt becomes undefined)
  useEffect(() => {
    if (!activePrompt) {
      setDashboardWidgets([]);
      setGeneratedWidgets([]);
      setNewlyAddedIds(new Set());
      setNewlyGeneratedIds(new Set());
      setActiveDomain("general");
      setGenerationStatus("idle");
      setShowUpdatedBadge(false);
      isFirstPromptRef.current = true;
      prevPromptRef.current = undefined;
    }
  }, [activePrompt]);

  // Close export menu on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
        setIsExportMenuOpen(false);
      }
    }
    if (isExportMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isExportMenuOpen]);

  // Close share modal on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (shareModalRef.current && !shareModalRef.current.contains(e.target as Node)) {
        setIsShareModalOpen(false);
      }
    }
    if (isShareModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isShareModalOpen]);

  const handleExport = (format: string) => {
    setIsExportMenuOpen(false);
    // Placeholder — in production this would trigger actual export logic
    console.log(`Exporting dashboard as ${format}...`);
  };

  // Modal drag handlers
  const handleModalMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('.modal-header')) {
      setIsDragging(true);
      setDragOffset({
        x: e.clientX - modalPosition.x,
        y: e.clientY - modalPosition.y,
      });
    }
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        setModalPosition({
          x: e.clientX - dragOffset.x,
          y: e.clientY - dragOffset.y,
        });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  const activeIds = new Set(dashboardWidgets.map((w) => w.id));

  const addWidget = useCallback((widget: DashboardWidget) => {
    setDashboardWidgets((prev) => {
      if (prev.find((w) => w.id === widget.id)) return prev;
      return [...prev, widget];
    });
  }, []);

  const removeWidget = useCallback((id: string) => {
    setDashboardWidgets((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const renameWidget = useCallback((id: string, newTitle: string) => {
    setDashboardWidgets((prev) => prev.map((w) => w.id === id ? { ...w, title: newTitle } : w));
  }, []);

  const moveCard = useCallback((dragIndex: number, hoverIndex: number) => {
    setDashboardWidgets((prev) => {
      const updated = [...prev];
      const [removed] = updated.splice(dragIndex, 1);
      updated.splice(hoverIndex, 0, removed);
      return updated;
    });
  }, []);

  if (!isOpen) return null;

  const availableWidgets = WIDGET_CATALOG.filter((w) => !activeIds.has(w.id));

  return (
    <DndProvider backend={HTML5Backend}>
      <div className={cn("h-full flex flex-col w-full font-['Inter',sans-serif] transition-colors duration-300", isDark ? "bg-[#0f1a20]" : "bg-[#EDF3F5]")}>
        {/* Header — Figma: gradient icon + Dashboard title + action buttons */}
        <div className={cn("h-16 border-b flex items-center justify-between px-4 shrink-0 transition-colors duration-300", isDark ? "bg-[#131f26] border-white/10" : "bg-white border-[#d1d9de]")}>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-[4px] bg-[#0DC0D4] flex items-center justify-center">
              <BarChart2 size={12} className="text-white" />
            </div>
            <h3 className={cn("font-semibold leading-[27px] tracking-[-0.44px] text-[16px]", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>Dashboard</h3>
          </div>
          
          <div className="flex items-center gap-1">
            {/* Grid Layout Button */}
            <button
              className={cn("p-1.5 rounded transition-colors", isDark ? "text-white/40 hover:text-white" : "text-[#00171F]/40 hover:text-[#00171F]")}
              title="Layout"
            >
            </button>
            
            {/* Expand Button */}
            <button
              onClick={onToggleExpand}
              className={cn("p-1.5 rounded transition-colors", isDark ? "text-white/40 hover:text-white" : "text-[#00171F]/40 hover:text-[#00171F]")}
              title={isExpanded ? "Collapse dashboard" : "Expand dashboard"}
            >
              <Maximize size={14} />
            </button>
            
            {/* Download Button */}
            <div ref={exportMenuRef} className="relative">
              <button
                className={cn("p-1.5 rounded transition-colors", isDark ? "text-white/40 hover:text-white" : "text-[#00171F]/40 hover:text-[#00171F]")}
                title="Download Report"
                onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
              >
                <Download size={14} />
              </button>
              {isExportMenuOpen && (
                <div className={cn("absolute right-0 top-full mt-1 w-[180px] rounded-lg shadow-lg z-50 py-1 overflow-hidden border", isDark ? "bg-[#1a2830] border-white/10" : "bg-white border-[#d1d9de]")}>
                  <p className={cn("px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider", isDark ? "text-white/35" : "text-[#00171F]/35")}>Export as</p>
                  <button
                    className={cn("w-full flex items-center gap-2.5 px-3 py-2 text-[13px] transition-colors", isDark ? "text-white/70 hover:bg-white/8" : "text-[#00171F]/70 hover:bg-[#EDF3F5]")}
                    onClick={() => handleExport("CSV")}
                  >
                    <FileText size={14} className="text-[#00A1E1]" />
                    <span>CSV</span>
                    <span className={cn("ml-auto text-[10px]", isDark ? "text-white/30" : "text-[#00171F]/30")}>.csv</span>
                  </button>
                  <button
                    className={cn("w-full flex items-center gap-2.5 px-3 py-2 text-[13px] transition-colors", isDark ? "text-white/70 hover:bg-white/8" : "text-[#00171F]/70 hover:bg-[#EDF3F5]")}
                    onClick={() => handleExport("PDF")}
                  >
                    <File size={14} className="text-[#ef4444]" />
                    <span>PDF</span>
                    <span className={cn("ml-auto text-[10px]", isDark ? "text-white/30" : "text-[#00171F]/30")}>.pdf</span>
                  </button>
                  <button
                    className={cn("w-full flex items-center gap-2.5 px-3 py-2 text-[13px] transition-colors", isDark ? "text-white/70 hover:bg-white/8" : "text-[#00171F]/70 hover:bg-[#EDF3F5]")}
                    onClick={() => handleExport("Excel")}
                  >
                    <FileSpreadsheet size={14} className="text-[#00E96C]" />
                    <span>Excel</span>
                    <span className={cn("ml-auto text-[10px]", isDark ? "text-white/30" : "text-[#00171F]/30")}>.xlsx</span>
                  </button>
                  <div className={cn("border-t my-1", isDark ? "border-white/10" : "border-[#EDF3F5]")} />
                  <button
                    className={cn("w-full flex items-center gap-2.5 px-3 py-2 text-[13px] font-medium transition-colors", isDark ? "text-white/70 hover:bg-white/8" : "text-[#00171F]/70 hover:bg-[#EDF3F5]")}
                    onClick={() => handleExport("All")}
                  >
                    <PackageOpen size={14} className={isDark ? "text-white/50" : "text-[#00171F]/50"} />
                    <span>Export All</span>
                  </button>
                </div>
              )}
            </div>

            {/* Share Button + Modal */}
            <div ref={shareModalRef} className="relative">
              <button
                className={cn("p-1.5 rounded transition-colors", isDark ? "text-white/40 hover:text-white" : "text-[#00171F]/40 hover:text-[#00171F]")}
                title="Share session"
                onClick={() => { setIsShareModalOpen(!isShareModalOpen); setShareAccessDropdownOpen(false); }}
              >
                <Share2 size={14} />
              </button>
              {isShareModalOpen && (
                <div className={cn("absolute right-0 top-full mt-1 w-[340px] rounded-xl shadow-xl z-50 border", isDark ? "bg-[#1a2830] border-white/10" : "bg-white border-[#d1d9de]")}>
                  {/* Header */}
                  <div className="flex items-start justify-between px-5 pt-4 pb-3">
                    <div>
                      <h4 className={cn("text-[16px] font-semibold leading-tight", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>Share Session</h4>
                      <p className={cn("text-[12px] mt-0.5", isDark ? "text-white/40" : "text-[#00171F]/50")}>
                        {activePrompt ? activePrompt.substring(0, 40) + (activePrompt.length > 40 ? "..." : "") : "Current Session"}
                      </p>
                    </div>
                    <button
                      onClick={() => { setIsShareModalOpen(false); setShareAccessDropdownOpen(false); }}
                      className={cn("p-1 rounded-md transition-colors mt-0.5", isDark ? "text-white/40 hover:text-white hover:bg-white/8" : "text-[#00171F]/40 hover:text-[#00171F] hover:bg-[#EDF3F5]")}
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className={cn("border-t mx-5", isDark ? "border-white/[0.06]" : "border-[#edf3f5]")} />

                  {/* Access dropdown */}
                  <div className="px-5 pt-3 pb-2">
                    <p className={cn("text-[11px] font-medium mb-2", isDark ? "text-white/40" : "text-[#00171F]/50")}>Access</p>
                    <div className="relative">
                      <button
                        onClick={() => setShareAccessDropdownOpen(!shareAccessDropdownOpen)}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border transition-colors text-left",
                          isDark ? "border-white/10 hover:border-white/20 bg-white/[0.03]" : "border-[#d1d9de] hover:border-[#b0bec5] bg-[#f8fafb]"
                        )}
                      >
                        <div className={cn("w-8 h-8 rounded-md flex items-center justify-center shrink-0", shareAccess === "restricted" ? (isDark ? "bg-[#f59e0b]/15" : "bg-[#f59e0b]/10") : (isDark ? "bg-[#0DC0D4]/15" : "bg-[#0DC0D4]/10"))}>
                          {shareAccess === "restricted"
                            ? <Lock size={16} className="text-[#f59e0b]" />
                            : <Globe2 size={16} className="text-[#0DC0D4]" />
                          }
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className={cn("text-[13px] font-medium block", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>
                            {shareAccess === "restricted" ? "Restricted access" : "Anyone with the link"}
                          </span>
                          <span className={cn("text-[11px]", isDark ? "text-white/35" : "text-[#00171F]/40")}>
                            {shareAccess === "restricted" ? "Only people with access can open" : "Anyone can view this session"}
                          </span>
                        </div>
                        <ChevronDown size={16} className={cn("shrink-0 transition-transform", shareAccessDropdownOpen && "rotate-180", isDark ? "text-white/30" : "text-[#00171F]/30")} />
                      </button>

                      {/* Dropdown options */}
                      {shareAccessDropdownOpen && (
                        <div className={cn("absolute left-0 right-0 top-full mt-1 rounded-lg shadow-lg z-10 border overflow-hidden", isDark ? "bg-[#1e2d36] border-white/10" : "bg-white border-[#d1d9de]")}>
                          <button
                            onClick={() => { setShareAccess("anyone"); setShareAccessDropdownOpen(false); }}
                            className={cn("w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors", isDark ? "hover:bg-white/8" : "hover:bg-[#EDF3F5]", shareAccess === "anyone" && (isDark ? "bg-white/[0.05]" : "bg-[#EDF3F5]"))}
                          >
                            <div className={cn("w-8 h-8 rounded-md flex items-center justify-center shrink-0", isDark ? "bg-[#0DC0D4]/15" : "bg-[#0DC0D4]/10")}>
                              <Globe2 size={16} className="text-[#0DC0D4]" />
                            </div>
                            <div>
                              <span className={cn("text-[13px] font-medium block", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>Anyone with the link</span>
                              <span className={cn("text-[11px]", isDark ? "text-white/35" : "text-[#00171F]/40")}>Anyone can view this session</span>
                            </div>
                          </button>
                          <div className={cn("border-t", isDark ? "border-white/[0.06]" : "border-[#edf3f5]")} />
                          <button
                            onClick={() => { setShareAccess("restricted"); setShareAccessDropdownOpen(false); }}
                            className={cn("w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors", isDark ? "hover:bg-white/8" : "hover:bg-[#EDF3F5]", shareAccess === "restricted" && (isDark ? "bg-white/[0.05]" : "bg-[#EDF3F5]"))}
                          >
                            <div className={cn("w-8 h-8 rounded-md flex items-center justify-center shrink-0", isDark ? "bg-[#f59e0b]/15" : "bg-[#f59e0b]/10")}>
                              <Lock size={16} className="text-[#f59e0b]" />
                            </div>
                            <div>
                              <span className={cn("text-[13px] font-medium block", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>Restricted access</span>
                              <span className={cn("text-[11px]", isDark ? "text-white/35" : "text-[#00171F]/40")}>Only people with access can open</span>
                            </div>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* People with access */}
                  <div className="px-5 pt-2 pb-3">
                    <p className={cn("text-[11px] font-medium mb-2", isDark ? "text-white/40" : "text-[#00171F]/50")}>People with access</p>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#0DC0D4] flex items-center justify-center shrink-0">
                        <span className="text-white text-[14px] font-semibold">J</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className={cn("text-[13px] font-medium block", isDark ? "text-[#e0e8ec]" : "text-[#00171F]")}>You</span>
                        <span className={cn("text-[11px]", isDark ? "text-white/35" : "text-[#00171F]/40")}>jkim@synmax.com</span>
                      </div>
                      <span className={cn("text-[11px] px-2.5 py-1 rounded-md border font-medium", isDark ? "text-white/50 border-white/10 bg-white/[0.03]" : "text-[#00171F]/50 border-[#d1d9de] bg-[#f8fafb]")}>Owner</span>
                    </div>
                  </div>

                  <div className={cn("border-t mx-5", isDark ? "border-white/[0.06]" : "border-[#edf3f5]")} />

                  {/* Session Link */}
                  <div className="px-5 pt-3 pb-4">
                    <p className={cn("text-[11px] font-medium mb-2", isDark ? "text-white/40" : "text-[#00171F]/50")}>Session Link</p>
                    <div className="flex items-center gap-2">
                      <div className={cn("flex-1 flex items-center gap-2 px-3 py-2.5 rounded-lg border min-w-0", isDark ? "border-white/10 bg-white/[0.03]" : "border-[#d1d9de] bg-[#f8fafb]")}>
                        <Link2 size={14} className={cn("shrink-0", isDark ? "text-white/30" : "text-[#00171F]/30")} />
                        <span className={cn("text-[12px] truncate select-all", isDark ? "text-white/60" : "text-[#00171F]/60")}>
                          {window.location.href}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(window.location.href);
                          setShareLinkCopied(true);
                          setTimeout(() => setShareLinkCopied(false), 2000);
                        }}
                        className={cn(
                          "shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[13px] font-semibold transition-colors",
                          shareLinkCopied
                            ? "bg-[#00E96C] text-white"
                            : "bg-[#0DC0D4] text-white hover:bg-[#0bb0c2]"
                        )}
                      >
                        {shareLinkCopied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy</>}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Data Sets & Visualization Button */}
            <div className="relative">
              <button
                onClick={() => { 
                  setIsPaletteOpen(!isPaletteOpen); 
                  setShowUpdatedBadge(false);
                }}
                className="bg-[rgba(13,192,212,0.14)] border border-[#0DC0D4] rounded-[90px] px-[10px] py-1 flex items-center gap-1 hover:bg-[rgba(13,192,212,0.2)] transition-colors"
              >
                <svg className="size-[15px]" fill="none" viewBox="0 0 15 15">
                  <path d="M3.125 7.5H11.875" stroke="#0DC0D4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                  <path d="M7.5 3.125V11.875" stroke="#0DC0D4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
                </svg>
                <span className="font-medium leading-[16px] text-[12px] text-[#0DC0D4] whitespace-nowrap">Sources</span>
              </button>
              {showUpdatedBadge && (
                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#00E96C] border-2 border-white shadow-sm animate-in zoom-in-95 duration-200" />
              )}
            </div>
          </div>
        </div>

        {/* Dashboard area — drop zone */}
        <DashboardDropZone onDrop={addWidget} isEmpty={dashboardWidgets.length === 0 && generationStatus !== "generating"} scrollRef={scrollRef}>
          <div className="space-y-3">
            {/* "Updated" success banner — only shows briefly after generation */}
            <AnimatePresence>
              {generationStatus === "generated" && (
                <motion.div
                  initial={{ opacity: 0, y: -8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#00E96C]/5 border border-[#00E96C]/15">
                    <div className="w-5 h-5 rounded-full bg-[#00E96C]/15 flex items-center justify-center">
                      <Check size={10} className="text-[#00E96C]" />
                    </div>
                    <p className="text-[11px] font-medium text-[#00E96C]/80">Dashboard updated with new analysis</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Existing widgets — always visible */}
            <AnimatePresence>
              {dashboardWidgets.map((widget, index) => {
                const isNew = newlyAddedIds.has(widget.id);
                return (
                  <motion.div
                    key={widget.id}
                    initial={isNew ? { opacity: 0, y: 16, scale: 0.97 } : false}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: isNew ? (index - (dashboardWidgets.length - newlyAddedIds.size)) * 0.15 : 0,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                    layout
                  >
                    <DraggableDashboardCard
                      widget={widget}
                      index={index}
                      moveCard={moveCard}
                      onDelete={removeWidget}
                      onRename={renameWidget}
                      onDrillDown={setDrillDownWidget}
                      overrideData={dataOverrides[widget.id] || dataOverrides[widget.type]}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Generating skeleton — appears below existing widgets for follow-ups */}
            <AnimatePresence>
              {generationStatus === "generating" && (
                <motion.div
                  key="skeleton-set"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  className="space-y-3"
                >
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={cn("flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border", isDark ? "bg-[#1a2830] border-[#00A1E1]/20" : "bg-white border-[#00A1E1]/15")}
                  >
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#00A1E1]/15 to-[#00E96C]/15 flex items-center justify-center">
                      <Sparkles size={12} className="text-[#00A1E1] animate-pulse" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={cn("text-[11px] font-semibold", isDark ? "text-[#e0e8ec]/80" : "text-[#00171F]/70")}>
                        {dashboardWidgets.length > 0 ? "Generating new widgets…" : "Analyzing your request"}
                      </p>
                      <p className={cn("text-[10px] mt-0.5 truncate", isDark ? "text-white/35" : "text-[#00171F]/40")}>Building visualizations and computing metrics…</p>
                    </div>
                    <Loader2 size={14} className="text-[#00A1E1]/50 animate-spin shrink-0" />
                  </motion.div>
                  <SkeletonCard delay={0.1} />
                  <SkeletonKPI delay={0.25} />
                  <SkeletonTable delay={0.4} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tailored Follow-Up Suggestions */}
            {generationStatus === "generated" && activePrompt && dashboardWidgets.length > 0 && onSendFollowUp && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className={cn(
                  "mt-5 rounded-xl border p-4",
                  isDark
                    ? "bg-[#0f1a20]/60 border-white/8"
                    : "bg-white/60 border-black/[0.06]"
                )}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className={cn(
                    "w-6 h-6 rounded-lg flex items-center justify-center",
                    isDark ? "bg-[#00A1E1]/15" : "bg-gradient-to-br from-[#00A1E1]/10 to-[#00E96C]/10"
                  )}>
                    <MessageSquare size={12} className="text-[#00A1E1]" />
                  </div>
                  <p className={cn(
                    "text-[11px] font-semibold uppercase tracking-[0.5px]",
                    isDark ? "text-white/40" : "text-[#00171F]/40"
                  )}>
                    Suggested Follow-Ups
                  </p>
                </div>
                <div className="space-y-1.5">
                  {getFollowUpSuggestions(activePrompt).map((suggestion, idx) => {
                    const accentColor = suggestion.domain === "ep" ? "#07c881" : "#00A1E1";
                    return (
                      <motion.button
                        key={suggestion.text}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: 0.4 + idx * 0.06 }}
                        onClick={() => onSendFollowUp(suggestion.text)}
                        className={cn(
                          "group w-full flex items-center gap-2.5 text-left p-2.5 rounded-lg border transition-all cursor-pointer",
                          isDark
                            ? "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.07] hover:border-white/[0.12]"
                            : "bg-white/70 border-transparent hover:bg-white hover:border-[#00A1E1]/15 hover:shadow-sm"
                        )}
                      >
                        <div
                          className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${accentColor}15` }}
                        >
                          {suggestion.domain === "ep" ? (
                            <Droplets size={11} style={{ color: accentColor }} />
                          ) : (
                            <Ship size={11} style={{ color: accentColor }} />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className={cn(
                            "text-[12px] leading-[16px] tracking-[-0.1px] block",
                            isDark
                              ? "text-white/65 group-hover:text-white/90"
                              : "text-[#00171F]/70 group-hover:text-[#00171F]"
                          )}>
                            {suggestion.text}
                          </span>
                          <span className={cn(
                            "text-[10px] leading-[14px] mt-0.5 block",
                            isDark ? "text-white/30" : "text-[#00171F]/35"
                          )}>
                            {suggestion.description}
                          </span>
                        </div>
                        <ArrowRight
                          size={12}
                          className={cn(
                            "shrink-0 transition-all group-hover:translate-x-0.5",
                            isDark
                              ? "text-white/0 group-hover:text-[#00A1E1]"
                              : "text-[#00171F]/0 group-hover:text-[#00A1E1]"
                          )}
                        />
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>
        </DashboardDropZone>
      </div>

      {/* Widget Palette Modal - Portalled to body so it floats above everything */}
      {createPortal(
        <AnimatePresence>
          {isPaletteOpen && (
            <>
              <PaletteModal
                modalPosition={modalPosition}
                isDragging={isDragging}
                handleModalMouseDown={handleModalMouseDown}
                generatedWidgets={generatedWidgets}
                dashboardWidgets={dashboardWidgets}
                setDashboardWidgets={setDashboardWidgets}
                newlyGeneratedIds={newlyGeneratedIds}
                onClose={() => { setIsPaletteOpen(false); setNewlyGeneratedIds(new Set()); }}
              />
            </>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Drill-down data modal */}
      {createPortal(
        <AnimatePresence>
          {drillDownWidget && (
            <DrillDownModal
              widget={drillDownWidget}
              onClose={() => setDrillDownWidget(null)}
              onApply={(widgetId, rows) => setDataOverrides(prev => ({ ...prev, [widgetId]: rows }))}
              onChatMessage={(userText, assistantText, updatedRows) => {
                // Apply overrides keyed by both widget type and id for all production widgets
                const overrides: Record<string, Record<string, string | number>[]> = {};
                ['production-area', 'decline-line', 'pressure-bar', 'prod-trend-6m'].forEach(type => { overrides[type] = updatedRows; });
                // Also key by actual widget IDs in the dashboard
                dashboardWidgets.forEach(w => {
                  if (['production-area', 'decline-line', 'pressure-bar', 'prod-trend-6m'].includes(w.type)) {
                    overrides[w.id] = updatedRows;
                  }
                });
                overrides[drillDownWidget.id] = updatedRows;
                setDataOverrides(prev => ({ ...prev, ...overrides }));
                // Inject into main chat as messages (not as a new prompt)
                if (onInjectChatMessage) {
                  onInjectChatMessage(userText, assistantText);
                }
              }}
            />
          )}
        </AnimatePresence>,
        document.body
      )}
    </DndProvider>
  );
}