/**
 * 从 data/csv/*.csv 构建 lib/generated/content.json
 * 运行: node scripts/build-content.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  parseBool,
  parseIntSafe,
  readCsv,
  splitPipe,
} from "./csv-utils.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const CSV_DIR = path.join(ROOT, "data", "csv");
const OUT_DIR = path.join(ROOT, "lib", "generated");
const OUT_FILE = path.join(OUT_DIR, "content.json");

function read(name) {
  return readCsv(path.join(CSV_DIR, name));
}

function groupBy(records, key) {
  const map = new Map();
  for (const r of records) {
    const k = r[key];
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(r);
  }
  return map;
}

function build() {
  const { records: brandRows } = read("brand.csv");
  const brand = brandRows[0] ?? {};

  const { records: layerRows } = read("layers.csv");
  const layers = layerRows.map((r) => ({
    layer: r.key,
    title: r.title,
    subtitle: r.subtitle,
    description: r.description,
    estimatedMinutes: parseIntSafe(r.estimated_minutes, 8),
    dimensions: splitPipe(r.dimensions),
    summary: r.summary,
    portraitSuffix: r.portrait_suffix,
  }));

  const { records: dimRows } = read("dimensions.csv");
  const dimensions = dimRows.map((r) => ({
    key: r.key,
    label: r.label,
    layer: r.layer,
    leftLabel: r.left_label,
    rightLabel: r.right_label,
    highTrait: r.high_trait,
    lowTrait: r.low_trait,
    interpretations: {
      strong: r.interp_strong,
      clear: r.interp_clear,
      moderate: r.interp_moderate,
      blocked: r.interp_blocked,
      severely_blocked: r.interp_severely_blocked,
    },
    unclearDescription: r.interp_unclear ?? "",
  }));

  const { records: questionRows } = read("questions.csv");
  const questions = questionRows
    .map((r) => ({
      id: r.id,
      index: parseIntSafe(r.index),
      layer: r.layer,
      dimension: r.dimension,
      text: r.text,
      reverse: parseBool(r.reverse),
      safetyFlag: parseBool(r.safety_flag),
    }))
    .sort((a, b) => a.index - b.index);

  const { records: lpRows } = read("layer_portraits.csv");
  const layerPortraits = lpRows.map((r) => ({
    id: r.id,
    layer: r.layer,
    title: r.title,
    shortSummary: r.short_summary,
    longSummary: r.long_summary,
    imageKey: r.image_key || r.id,
    imagePrompt: r.image_prompt,
    primaryTension: r.primary_tension,
    resourceDescription: r.resource_description,
    blockedDescription: r.blocked_description,
    philosophyLens: [r.philosophy_1, r.philosophy_2].filter(Boolean),
    practices: [r.practice_1, r.practice_2, r.practice_3].filter(Boolean),
  }));

  const { records: lprRows } = read("layer_portrait_rules.csv");
  const layerPortraitRules = lprRows.map((r) => ({
    portraitId: r.portrait_id,
    priority: parseIntSafe(r.priority),
    highDimensions: splitPipe(r.high_dimensions),
    lowDimensions: splitPipe(r.low_dimensions),
    highDimensionsAny: splitPipe(r.high_dimensions_any),
    excludeLowDimensions: splitPipe(r.exclude_low_dimensions),
    excludeHighDimensions: splitPipe(r.exclude_high_dimensions),
    minLowCount: r.min_low_count ? parseIntSafe(r.min_low_count) : undefined,
    requireNoHigh: parseBool(r.require_no_high),
  }));

  const { records: cpRows } = read("core_portraits.csv");
  const corePortraits = cpRows.map((r) => ({
    id: r.id,
    title: r.title,
    shortSummary: r.short_summary,
    longSummary: r.long_summary,
    imageKey: r.image_key || r.id,
    imagePrompt: r.image_prompt,
    primaryTension: r.primary_tension,
    resourceDescription: r.resource_description,
    blockedDescription: r.blocked_description,
    philosophyLens: [r.philosophy_1, r.philosophy_2].filter(Boolean),
    practices: [r.practice_1, r.practice_2, r.practice_3].filter(Boolean),
  }));

  const { records: pmrRows } = read("portrait_match_rules.csv");
  const portraitMatchRules = pmrRows.map((r) => ({
    id: r.rule_id,
    portraitId: r.portrait_id,
    priority: parseIntSafe(r.priority),
    requiredCompletedLayers: splitPipe(r.required_layers),
    highDimensions: splitPipe(r.high_dimensions),
    lowDimensions: splitPipe(r.low_dimensions),
    highLayers: splitPipe(r.high_layers),
    lowLayers: splitPipe(r.low_layers),
    tensionIds: splitPipe(r.tension_ids),
  }));

  const corePortraitsWithRules = corePortraits.map((p) => ({
    ...p,
    matchRules: portraitMatchRules
      .filter((r) => r.portraitId === p.id)
      .map(({ portraitId, ...rule }) => rule),
  }));

  const { records: trRows } = read("tension_rules.csv");
  const tensionRules = trRows.map((r) => ({
    id: r.id,
    scope: r.scope,
    layerScope: r.layer_scope || undefined,
    title: r.title,
    description: r.description,
    priority: parseIntSafe(r.priority),
    requiredLayers: splitPipe(r.required_layers),
    relatedDimensions: splitPipe(r.related_dimensions),
    relatedLayers: splitPipe(r.related_layers),
    highDimensions: splitPipe(r.high_dimensions),
    lowDimensions: splitPipe(r.low_dimensions),
    highLayers: splitPipe(r.high_layers),
    lowLayers: splitPipe(r.low_layers),
  }));

  const { records: philRows } = read("philosophy.csv");
  const philosophyByLayer = {};
  for (const r of philRows) {
    if (!philosophyByLayer[r.layer]) philosophyByLayer[r.layer] = [];
    philosophyByLayer[r.layer].push(r.text);
  }

  const { records: pracRows } = read("practices.csv");
  const practicesByLayer = {};
  for (const r of pracRows) {
    if (!practicesByLayer[r.layer]) practicesByLayer[r.layer] = [];
    practicesByLayer[r.layer].push(r.text);
  }

  const { records: imgRows } = read("portrait_images.csv");
  const portraitImages = Object.fromEntries(
    imgRows.map((r) => [r.image_key, r.path])
  );

  const { records: suffixRows } = read("full_title_suffixes.csv");
  const fullPortraitSuffixes = suffixRows.map((r) => r.suffix);

  const content = {
    version: "1.0.0",
    generatedAt: new Date().toISOString(),
    brand: {
      siteName: brand.site_name,
      assessmentName: brand.assessment_name,
      assessmentTagline: brand.assessment_tagline,
    },
    layerOrder: ["value", "cognition", "life", "social"],
    layers,
    dimensions,
    questions,
    layerPortraits,
    layerPortraitRules,
    corePortraits: corePortraitsWithRules,
    tensionRules,
    philosophyByLayer,
    practicesByLayer,
    portraitImages,
    fullPortraitSuffixes,
    profileSummary: brand.profile_summary,
  };

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(content, null, 2), "utf8");
  console.log(`✓ Built ${OUT_FILE}`);
  console.log(
    `  questions=${questions.length} layerPortraits=${layerPortraits.length} corePortraits=${corePortraits.length} tensions=${tensionRules.length}`
  );
}

build();
