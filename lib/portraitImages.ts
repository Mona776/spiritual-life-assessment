import { getPortraitImages } from "./content";
import type { LayerKey, ReportScope } from "./types";
import { REPORT_HERO_URL } from "./layerIcons";

export const PORTRAIT_IMAGE_PATHS: Record<string, string> =
  getPortraitImages();

const LAYER_DEFAULT_IMAGES: Record<LayerKey, string> = {
  value: "/portraits/layer-default-value.svg",
  cognition: "/portraits/layer-default-cognition.svg",
  life: "/portraits/layer-default-life.svg",
  social: "/portraits/layer-default-social.svg",
};

export function getPortraitImage(imageKey: string): string {
  return PORTRAIT_IMAGE_PATHS[imageKey] ?? REPORT_HERO_URL;
}

export function getDefaultReportImage(
  scope: ReportScope,
  completedLayers: LayerKey[]
): string {
  if (scope === "single_layer" && completedLayers[0]) {
    return LAYER_DEFAULT_IMAGES[completedLayers[0]] ?? REPORT_HERO_URL;
  }
  return REPORT_HERO_URL;
}
