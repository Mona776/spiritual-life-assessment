import contentJson from "../generated/content.json";
import type { AppContent } from "./types";
import type {
  DimensionKey,
  LayerKey,
  Portrait,
  Question,
  TestModule,
} from "../types";
import type { ContentDimension } from "./types";

const content = contentJson as unknown as AppContent;

export function getContent(): AppContent {
  return content;
}

export function getBrand() {
  return content.brand;
}

export function getLayerOrder(): LayerKey[] {
  return content.layerOrder;
}

function layerKeyFromRow(row: {
  layer?: LayerKey;
  key?: string;
}): LayerKey {
  return (row.layer ?? row.key) as LayerKey;
}

export function getTestModules(): TestModule[] {
  return content.layers.map((l) => {
    const { summary: _s, portraitSuffix: _p, ...rest } = l;
    const layer = layerKeyFromRow(l);
    return {
      layer,
      title: rest.title,
      subtitle: rest.subtitle,
      description: rest.description,
      estimatedMinutes: rest.estimatedMinutes,
      dimensions: rest.dimensions,
    };
  });
}

export function getLayerLabels(): Record<LayerKey, string> {
  return Object.fromEntries(
    content.layers.map((l) => [layerKeyFromRow(l), l.title])
  ) as Record<LayerKey, string>;
}

export function getLayerSummaries(): Record<LayerKey, string> {
  return Object.fromEntries(
    content.layers.map((l) => [layerKeyFromRow(l), l.summary])
  ) as Record<LayerKey, string>;
}

export function getLayerPortraitSuffixes(): Record<LayerKey, string> {
  return Object.fromEntries(
    content.layers.map((l) => [layerKeyFromRow(l), l.portraitSuffix])
  ) as Record<LayerKey, string>;
}

export function getDimensionMeta(): Record<DimensionKey, ContentDimension> {
  return Object.fromEntries(
    content.dimensions.map((d) => [d.key, d])
  ) as Record<DimensionKey, ContentDimension>;
}

export function getQuestions(): Question[] {
  return content.questions;
}

export function getQuestionsForLayers(layers: string[]): Question[] {
  const set = new Set(layers);
  return content.questions
    .filter((q) => set.has(q.layer))
    .sort((a, b) => a.index - b.index);
}

export function getLayerPortraits() {
  return content.layerPortraits;
}

export function getLayerPortraitRules() {
  return content.layerPortraitRules;
}

export function getCorePortraits(): Portrait[] {
  return content.corePortraits;
}

export function getTensionRules() {
  return content.tensionRules;
}

export function getPhilosophyByLayer() {
  return content.philosophyByLayer;
}

export function getPracticesByLayer() {
  return content.practicesByLayer;
}

export function getPortraitImages(): Record<string, string> {
  return content.portraitImages;
}

export function getFullPortraitSuffixes(): string[] {
  return content.fullPortraitSuffixes;
}

export function getProfileSummary(): string {
  return content.profileSummary;
}

export type { AppContent, LayerPortraitRule, TensionRuleConfig } from "./types";
