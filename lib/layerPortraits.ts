import { getLayerPortraits } from "./content";
import type { LayerKey, Portrait } from "./types";

export type LayerPortrait = Portrait & { layer: LayerKey };

export const LAYER_PORTRAITS: LayerPortrait[] =
  getLayerPortraits() as LayerPortrait[];

export function getLayerPortraitsForLayer(layer: LayerKey): LayerPortrait[] {
  return LAYER_PORTRAITS.filter((p) => p.layer === layer);
}
