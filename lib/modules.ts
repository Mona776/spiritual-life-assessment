import {
  getLayerLabels,
  getLayerOrder,
  getTestModules,
} from "./content";
import type { TestModule } from "./types";

export const TEST_MODULES: TestModule[] = getTestModules();
export const LAYER_ORDER = getLayerOrder();
export const LAYER_LABELS = getLayerLabels();
