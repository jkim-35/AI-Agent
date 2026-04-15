// E&P Analysis & Maritime Tracking Mock Data

export interface ProductionData {
  date: string;
  oil: number; // bbl/d
  gas: number; // mcf/d
  water: number; // bbl/d
  pressure: number; // psi
}

export const productionData: ProductionData[] = [
  { date: '2023-01', oil: 4500, gas: 1200, water: 200, pressure: 3200 },
  { date: '2023-02', oil: 4400, gas: 1250, water: 220, pressure: 3150 },
  { date: '2023-03', oil: 4350, gas: 1300, water: 250, pressure: 3100 },
  { date: '2023-04', oil: 4200, gas: 1350, water: 280, pressure: 3050 },
  { date: '2023-05', oil: 4100, gas: 1400, water: 300, pressure: 3000 },
  { date: '2023-06', oil: 4050, gas: 1450, water: 350, pressure: 2950 },
  { date: '2023-07', oil: 3900, gas: 1500, water: 380, pressure: 2900 },
  { date: '2023-08', oil: 3850, gas: 1550, water: 420, pressure: 2850 },
  { date: '2023-09', oil: 3700, gas: 1600, water: 450, pressure: 2800 },
  { date: '2023-10', oil: 3650, gas: 1620, water: 480, pressure: 2750 },
  { date: '2023-11', oil: 3600, gas: 1650, water: 500, pressure: 2700 },
  { date: '2023-12', oil: 3550, gas: 1680, water: 520, pressure: 2650 },
];

export interface Session {
  id: string;
  title: string;
  date: string;
  preview: string;
}

export interface DataLink {
  id: string;
  name: string;
  type: 'ep' | 'maritime' | 'general';
  status: 'connected' | 'disconnected' | 'error';
  description: string;
  lastSync?: string;
}

export const dataLinks: DataLink[] = [
  { 
    id: '1', 
    name: 'IHS Markit', 
    type: 'ep', 
    status: 'connected', 
    description: 'Well production & reserves data',
    lastSync: '2 hours ago'
  },
  { 
    id: '2', 
    name: 'MarineTraffic', 
    type: 'maritime', 
    status: 'connected', 
    description: 'Real-time AIS vessel tracking',
    lastSync: '5 minutes ago'
  },
  { 
    id: '3', 
    name: 'Spire Maritime', 
    type: 'maritime', 
    status: 'connected', 
    description: 'Satellite AIS & dark vessel detection',
    lastSync: '1 hour ago'
  },
  { 
    id: '4', 
    name: 'Enverus DrillingInfo', 
    type: 'ep', 
    status: 'connected', 
    description: 'Drilling permits & completion data',
    lastSync: '30 minutes ago'
  },
  { 
    id: '5', 
    name: 'Commodity API', 
    type: 'general', 
    status: 'disconnected', 
    description: 'Oil & gas price feeds',
    lastSync: '2 days ago'
  },
];

export const sessionHistory: Session[] = [
  { id: '1', title: 'Permian Basin Analysis', date: 'Yesterday', preview: 'Analyzed well performance in...' },
  { id: '2', title: 'AIS Spoofing Report — Gulf', date: 'Yesterday', preview: 'Detected 47 spoofing events in...' },
  { id: '3', title: 'Well A-12 Production Forecast', date: '2 days ago', preview: 'Projected decline curves for...' },
  { id: '4', title: 'Vessel Dark Activity — Strait of Hormuz', date: '3 days ago', preview: 'Flagged 12 vessels going dark near...' },
  { id: '5', title: 'Reservoir Simulation Setup', date: 'Last week', preview: 'Initial parameters for...' },
  { id: '6', title: 'Fleet Emissions Compliance', date: 'Last week', preview: 'Screened 38 vessels against IMO 2025...' },
];

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export const initialChatMessages: ChatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: 'Hello! I can help with E&P analysis and maritime intelligence. What would you like to explore today?',
    timestamp: new Date().toISOString(),
  },
];

export const suggestedPrompts = [
  "Analyze decline curve for Well X-22",
  "What's the total number of spoofing detections yesterday?",
  "Compare production vs offset wells",
  "Show all vessels going dark in the Arabian Gulf",
];

export interface SuggestedPrompt {
  text: string;
  domain: 'ep' | 'maritime';
  category?: string;
  previewBadge?: 'Chart' | 'Table' | 'Map';
  featured?: boolean;
}

// Top 3 featured prompts for initial display
export const suggestedPromptsWithDomain: SuggestedPrompt[] = [
  // EP Featured (3)
  { text: "Show production trends for top 5 wells this quarter", domain: 'ep', category: 'Performance Analysis', previewBadge: 'Chart', featured: true },
  { text: "Compare decline rates across all formations", domain: 'ep', category: 'Performance Analysis', previewBadge: 'Chart', featured: true },
  { text: "Identify underperforming assets by ROI", domain: 'ep', category: 'Economic Insights', previewBadge: 'Table', featured: true },
  // Maritime Featured (3)
  { text: "Track vessel movements in Gulf of Mexico today", domain: 'maritime', category: 'Vessel Intelligence', previewBadge: 'Map', featured: true },
  { text: "Detect AIS spoofing anomalies this week", domain: 'maritime', category: 'Anomaly Detection', previewBadge: 'Table', featured: true },
  { text: "Map dark activity in restricted zones", domain: 'maritime', category: 'Anomaly Detection', previewBadge: 'Map', featured: true },
  // Other prompts (not featured)
  { text: "Calculate breakeven prices by field", domain: 'ep', category: 'Economic Insights', previewBadge: 'Table' },
  { text: "Compare port traffic year-over-year", domain: 'maritime', category: 'Vessel Intelligence', previewBadge: 'Chart' },
  { text: "Forecast reserves using type curves", domain: 'ep', category: 'Forecasting', previewBadge: 'Chart' },
  { text: "Show fishing vessel loitering patterns", domain: 'maritime', category: 'Anomaly Detection', previewBadge: 'Map' },
  { text: "Where is vessel IMO 9434567 right now?", domain: 'maritime', category: 'Vessel Intelligence', previewBadge: 'Map' },
  { text: "Show all vessel traffic in the Strait of Hormuz today", domain: 'maritime', category: 'Vessel Intelligence', previewBadge: 'Map' },
  { text: "Analyze traffic density in the Singapore Strait this week", domain: 'maritime', category: 'Vessel Intelligence', previewBadge: 'Chart' },
  { text: "Generate an AIS activity summary for oil tankers in the Strait of Hormuz", domain: 'maritime', category: 'Vessel Intelligence', previewBadge: 'Map' },
];

export const followUpPrompts: Record<string, SuggestedPrompt[]> = {
  ep: [
    { text: "Show production trends for top 5 wells this quarter", domain: 'ep', category: 'Performance Analysis', previewBadge: 'Chart', featured: true },
    { text: "Compare decline rates across all formations", domain: 'ep', category: 'Performance Analysis', previewBadge: 'Chart', featured: true },
    { text: "Identify underperforming assets by ROI", domain: 'ep', category: 'Economic Insights', previewBadge: 'Table', featured: true },
    { text: "Calculate breakeven prices by field", domain: 'ep', category: 'Economic Insights', previewBadge: 'Table' },
    { text: "Find wells with similar production profiles", domain: 'ep', category: 'Performance Analysis', previewBadge: 'Chart' },
    { text: "Forecast reserves using type curves", domain: 'ep', category: 'Forecasting', previewBadge: 'Chart' },
    { text: "Analyze reservoir pressure decline", domain: 'ep', category: 'Forecasting', previewBadge: 'Chart' },
    { text: "Flag HSE incidents by severity", domain: 'ep', category: 'Risk & Compliance', previewBadge: 'Table' },
    { text: "Check compliance status across operations", domain: 'ep', category: 'Risk & Compliance', previewBadge: 'Table' },
    { text: "Set oil production for Jan to 2,500 bbl/d", domain: 'ep', category: 'Data Modification', previewBadge: 'Edit' },
    { text: "Increase all gas values by 15%", domain: 'ep', category: 'Data Modification', previewBadge: 'Edit' },
    { text: "Adjust pressure for Mar to 3,200 psi", domain: 'ep', category: 'Data Modification', previewBadge: 'Edit' },
  ],
  maritime: [
    { text: "Track vessel movements in Gulf of Mexico today", domain: 'maritime', category: 'Vessel Intelligence', previewBadge: 'Map', featured: true },
    { text: "Detect AIS spoofing anomalies this week", domain: 'maritime', category: 'Anomaly Detection', previewBadge: 'Table', featured: true },
    { text: "Compare port traffic year-over-year", domain: 'maritime', category: 'Vessel Intelligence', previewBadge: 'Chart', featured: true },
    { text: "Show fishing vessel loitering patterns", domain: 'maritime', category: 'Anomaly Detection', previewBadge: 'Map' },
    { text: "Map dark activity in restricted zones", domain: 'maritime', category: 'Anomaly Detection', previewBadge: 'Map' },
    { text: "Analyze bunker fuel consumption trends", domain: 'maritime', category: 'Vessel Intelligence', previewBadge: 'Chart' },
    { text: "Identify vessels in sanctioned zones", domain: 'maritime', category: 'Risk & Compliance', previewBadge: 'Map' },
    { text: "Track vessel-to-vessel transfers", domain: 'maritime', category: 'Risk & Compliance', previewBadge: 'Map' },
    { text: "Where is vessel IMO 9434567 right now?", domain: 'maritime', category: 'Vessel Intelligence', previewBadge: 'Map' },
    { text: "Show all vessel traffic in the Strait of Hormuz today", domain: 'maritime', category: 'Vessel Intelligence', previewBadge: 'Map' },
    { text: "Analyze traffic density in the Singapore Strait this week", domain: 'maritime', category: 'Vessel Intelligence', previewBadge: 'Chart' },
    { text: "Generate an AIS activity summary for oil tankers in the Strait of Hormuz", domain: 'maritime', category: 'Vessel Intelligence', previewBadge: 'Map' },
  ],
  general: [
    { text: "Show production trends for top 5 wells this quarter", domain: 'ep', category: 'Performance Analysis', previewBadge: 'Chart', featured: true },
    { text: "Track vessel movements in Gulf of Mexico today", domain: 'maritime', category: 'Vessel Intelligence', previewBadge: 'Map', featured: true },
    { text: "Detect AIS spoofing anomalies this week", domain: 'maritime', category: 'Anomaly Detection', previewBadge: 'Table', featured: true },
    { text: "Flag HSE incidents by severity", domain: 'ep', category: 'Risk & Compliance', previewBadge: 'Table' },
    { text: "Check compliance status across operations", domain: 'ep', category: 'Risk & Compliance', previewBadge: 'Table' },
    { text: "Identify vessels in sanctioned zones", domain: 'maritime', category: 'Risk & Compliance', previewBadge: 'Map' },
  ],
};

export interface PromptCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  domain: 'ep' | 'maritime';
  prompts: string[];
}

export const promptCategories: PromptCategory[] = [
  // ── E&P Categories ──
  {
    id: 'production',
    title: 'Production Analysis',
    description: 'Analyze well output, decline curves, and operational efficiency',
    icon: 'TrendingUp',
    domain: 'ep',
    prompts: [
      'Analyze decline curve for Well X-22',
      'Show monthly production summary for Permian Basin assets',
      'Compare current vs forecasted production rates',
    ],
  },
  {
    id: 'reservoir',
    title: 'Reservoir Engineering',
    description: 'Simulate reservoir behavior and optimize recovery',
    icon: 'Layers',
    domain: 'ep',
    prompts: [
      'Forecast reservoir pressure trends for Block 7',
      'Run material balance analysis on Field A',
      'Estimate remaining recoverable reserves',
    ],
  },
  {
    id: 'drilling',
    title: 'Drilling & Completion',
    description: 'Plan wells, track drilling KPIs, and optimize completions',
    icon: 'Drill',
    domain: 'ep',
    prompts: [
      'Benchmark drilling days vs offset wells',
      'Summarize completion design for Well B-14',
      'Identify non-productive time in latest drilling report',
    ],
  },
  // ── Maritime Categories ──
  {
    id: 'spoofing',
    title: 'Spoofing & AIS Anomalies',
    description: 'Detect GPS spoofing, AIS manipulation, and identity fraud',
    icon: 'ShieldAlert',
    domain: 'maritime',
    prompts: [
      "What's the total number of spoofing detections yesterday?",
      'List vessels with manipulated AIS signals in the Persian Gulf',
      'Show spoofing hotspots for the last 30 days on a heatmap',
    ],
  },
  {
    id: 'dark-activity',
    title: 'Dark Vessel Tracking',
    description: 'Monitor vessels going dark, flag suspicious transponder gaps',
    icon: 'EyeOff',
    domain: 'maritime',
    prompts: [
      'Show all vessels that went dark in the Strait of Hormuz this week',
      'Flag tankers with transponder gaps longer than 6 hours',
      'Correlate dark activity with sanctioned port calls',
    ],
  },
  {
    id: 'vessel-tracking',
    title: 'Fleet & Voyage Analytics',
    description: 'Track vessels, port calls, route deviations, and ETA predictions',
    icon: 'Ship',
    domain: 'maritime',
    prompts: [
      'Track current position of VLCC fleet in the Arabian Gulf',
      'Show voyage history for vessel IMO 9434567',
      'Predict ETA for inbound tankers to Ras Tanura terminal',
      'Generate an AIS activity summary for oil tankers in the Strait of Hormuz',
    ],
  },
  // ── Cross-domain ──
  {
    id: 'economics',
    title: 'Economic Evaluation',
    description: 'Run cashflow models, freight rates, and investment screening',
    icon: 'DollarSign',
    domain: 'ep',
    prompts: [
      'Calculate NPV for proposed infill well program',
      'Run sensitivity analysis on oil price scenarios',
      'Compare ROI across active development areas',
    ],
  },
  {
    id: 'compliance',
    title: 'Compliance & Sanctions',
    description: 'Screen vessels and entities against sanctions, flag risk exposure',
    icon: 'Scale',
    domain: 'maritime',
    prompts: [
      'Screen fleet against latest OFAC sanctions list',
      'Flag vessels with port calls to sanctioned countries',
      'Generate compliance risk report for Q1 charter agreements',
    ],
  },
];