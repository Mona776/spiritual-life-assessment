import { getCorePortraits } from "./content";
import type { Portrait } from "./types";

export const PORTRAITS: Portrait[] = getCorePortraits();

export function getPortraitById(id: string): Portrait | undefined {
  return PORTRAITS.find((p) => p.id === id);
}
