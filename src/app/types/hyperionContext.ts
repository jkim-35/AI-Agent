export interface HyperionContext {
  regionFilter: {
    region: "All" | "Gulf" | "West" | "NorthEast" | "MidWest" | "Canada";
    subRegions: string[];
  };
  activeLayers: {
    wells: boolean;
    rigs: boolean;
    fracCrews: boolean;
  };
  viewport: {
    center: { lat: number; lng: number };
    zoom: number;
  };
  searchQuery: string;
  selectedWellIds?: string[];
  layerCounts?: { wells: number; rigs: number; fracCrews: number };
  timestamp: number;
}

export const DEFAULT_HYPERION_CONTEXT: HyperionContext = {
  regionFilter: { region: "All", subRegions: [] },
  activeLayers: { wells: true, rigs: true, fracCrews: true },
  viewport: { center: { lat: 39.5, lng: -98.35 }, zoom: 4 },
  searchQuery: "",
  layerCounts: { wells: 23000, rigs: 23000, fracCrews: 23000 },
  timestamp: Date.now(),
};

export const REGION_SUB_REGIONS: Record<string, Record<string, string[]>> = {
  Gulf: {
    TX: ["Central", "South", "Haynesville", "West", "North"],
    LA: ["North", "South", "Haynesville"],
  },
  West: {
    NM: ["All", "Permian", "New Mexico", "San Juan", "Colorado", "Wyoming"],
  },
  NorthEast: {
    PA: ["All", "North East PA", "Ohio", "SouthWest PA", "West Virginia"],
  },
  MidWest: {
    ALL: ["All", "North Dakota", "Oklahoma"],
  },
};
