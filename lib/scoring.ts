import { DIMENSION_META, LAYER_SUMMARIES, LEVEL_LABELS } from "./dimensionMeta";
import { LAYER_LABELS } from "./modules";
import { QUESTIONS } from "./questions";
import type {
  AnswerValue,
  DimensionKey,
  DimensionResult,
  LayerKey,
  LayerResult,
  Question,
  ResultLevel,
} from "./types";

export function scoreAnswer(answer: AnswerValue, reverse: boolean): number {
  return reverse ? 6 - answer : answer;
}

export function normalizeScore(rawScore: number): number {
  return ((rawScore - 1) / 4) * 100;
}

export function getLevel(rawScore: number): ResultLevel {
  if (rawScore >= 4.5) return "strong";
  if (rawScore >= 4.0) return "clear";
  if (rawScore >= 3.0) return "moderate";
  if (rawScore >= 2.0) return "blocked";
  return "severely_blocked";
}

export function isHigh(rawScore: number): boolean {
  return rawScore >= 4.0;
}

export function isLow(rawScore: number): boolean {
  return rawScore < 3.0;
}

export function calculateDimensionScore(
  dimension: DimensionKey,
  questions: Question[],
  answers: Record<string, AnswerValue>
): number {
  const dimensionQuestions = questions.filter((q) => q.dimension === dimension);
  const scores = dimensionQuestions.map((q) => {
    const answer = answers[q.id];
    if (!answer) return 0;
    return scoreAnswer(answer, q.reverse);
  });
  const valid = scores.filter((s) => s > 0);
  if (valid.length === 0) return 0;
  return valid.reduce((sum, score) => sum + score, 0) / valid.length;
}

export function buildDimensionResult(
  dimension: DimensionKey,
  rawScore: number
): DimensionResult {
  const meta = DIMENSION_META[dimension];
  const level = getLevel(rawScore);
  return {
    key: dimension,
    label: meta.label,
    layer: meta.layer,
    rawScore,
    normalizedScore: normalizeScore(rawScore),
    level,
    levelLabel: LEVEL_LABELS[level],
    leftLabel: meta.leftLabel,
    rightLabel: meta.rightLabel,
    interpretation: meta.interpretations[level],
  };
}

export function calculateLayerScore(
  layer: LayerKey,
  dimensionResults: DimensionResult[]
): number {
  const results = dimensionResults.filter((r) => r.layer === layer);
  if (results.length === 0) return 0;
  return results.reduce((sum, r) => sum + r.rawScore, 0) / results.length;
}

export function buildLayerResult(
  layer: LayerKey,
  dimensionResults: DimensionResult[],
  summary: string
): LayerResult {
  const rawScore = calculateLayerScore(layer, dimensionResults);
  const level = getLevel(rawScore);
  return {
    key: layer,
    label: LAYER_LABELS[layer] ?? layer,
    rawScore,
    normalizedScore: normalizeScore(rawScore),
    level,
    levelLabel: LEVEL_LABELS[level],
    summary,
  };
}

export function computeResults(
  layers: LayerKey[],
  answers: Record<string, AnswerValue>
): { dimensionResults: DimensionResult[]; layerResults: LayerResult[] } {
  const questions = QUESTIONS.filter((q) => layers.includes(q.layer));
  const dimensionKeys = [
    ...new Set(questions.map((q) => q.dimension)),
  ] as DimensionKey[];

  const dimensionResults = dimensionKeys.map((dim) => {
    const raw = calculateDimensionScore(dim, questions, answers);
    return buildDimensionResult(dim, raw);
  });

  const layerResults = layers.map((layer) =>
    buildLayerResult(
      layer,
      dimensionResults,
      LAYER_SUMMARIES[layer]
    )
  );

  return { dimensionResults, layerResults };
}
