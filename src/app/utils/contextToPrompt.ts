import type { HyperionContext } from "../types/hyperionContext";

export function contextToPrompt(ctx: HyperionContext): string {
  // If there's a search query, use it directly with region context
  if (ctx.searchQuery.trim()) {
    const regionSuffix = ctx.regionFilter.region !== "All"
      ? ` in ${ctx.regionFilter.subRegions.length > 0 ? ctx.regionFilter.subRegions.join(", ") : ctx.regionFilter.region}`
      : "";
    return `${ctx.searchQuery.trim()}${regionSuffix}`;
  }

  // Build from active layers + region
  const layers: string[] = [];
  if (ctx.activeLayers.wells) layers.push("well performance");
  if (ctx.activeLayers.rigs) layers.push("drilling activity");
  if (ctx.activeLayers.fracCrews) layers.push("frac crew deployment");

  const layerText = layers.length > 0
    ? layers.join(" and ")
    : "development activity";

  // Region context
  let regionText = "";
  if (ctx.regionFilter.region && ctx.regionFilter.region !== "All") {
    if (ctx.regionFilter.subRegions.length > 0) {
      regionText = ` in ${ctx.regionFilter.subRegions.join(", ")}`;
    } else {
      regionText = ` in the ${ctx.regionFilter.region} region`;
    }
  } else if (ctx.regionFilter.subRegions.length > 0) {
    regionText = ` in ${ctx.regionFilter.subRegions.join(", ")}`;
  }

  // Selected wells
  if (ctx.selectedWellIds && ctx.selectedWellIds.length > 0) {
    const wellCount = ctx.selectedWellIds.length;
    return `Analyze production data for ${wellCount} selected well${wellCount > 1 ? "s" : ""}${regionText}`;
  }

  return `Analyze ${layerText}${regionText}`;
}

export function contextToSummary(ctx: HyperionContext): string {
  const parts: string[] = [];

  if (ctx.regionFilter.region !== "All") {
    parts.push(ctx.regionFilter.region);
    if (ctx.regionFilter.subRegions.length > 0) {
      parts.push(ctx.regionFilter.subRegions.join(", "));
    }
  }

  const layers: string[] = [];
  if (ctx.activeLayers.wells) layers.push("Wells");
  if (ctx.activeLayers.rigs) layers.push("Rigs");
  if (ctx.activeLayers.fracCrews) layers.push("Frac Crews");
  if (layers.length > 0 && layers.length < 3) parts.push(layers.join(", "));

  return parts.length > 0 ? parts.join(" · ") : "All regions";
}
