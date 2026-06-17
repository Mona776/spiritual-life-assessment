/**
 * 开发环境专用：根据画像代码生成模拟答案
 * 仅在 process.env.NODE_ENV === 'development' 时使用
 */
import { QUESTIONS } from "./questions";
import { saveSession } from "./storage";
import type { AnswerValue, LayerKey, UserTestSession } from "./types";

/** 4层顺序：V C L S */
const LAYER_ORDER: LayerKey[] = ["value", "cognition", "life", "social"];

/**
 * 根据 4 字符画像代码（如 "HHHH" / "HLHH"）生成模拟答案。
 * H → 该层所有题答 5（reverse 题答 1，得分同为 5）
 * L → 该层所有题答 1（reverse 题答 5，得分同为 1）
 */
export function buildMockAnswers(
  code: string
): Record<string, AnswerValue> {
  const layerDir: Record<LayerKey, "H" | "L"> = {} as Record<
    LayerKey,
    "H" | "L"
  >;
  LAYER_ORDER.forEach((layer, i) => {
    layerDir[layer] = (code[i] ?? "H").toUpperCase() === "H" ? "H" : "L";
  });

  const answers: Record<string, AnswerValue> = {};
  for (const q of QUESTIONS) {
    const dir = layerDir[q.layer] ?? "H";
    if (dir === "H") {
      // 非反向题答5，反向题答1，都得分5
      answers[q.id] = q.reverse ? 1 : 5;
    } else {
      // 非反向题答1，反向题答5，都得分1
      answers[q.id] = q.reverse ? 5 : 1;
    }
  }
  return answers;
}

/** 一键写入 session 并跳转到报告页 */
export function fillMockSession(code: string): void {
  const answers = buildMockAnswers(code);
  const session: UserTestSession = {
    selectedLayers: [...LAYER_ORDER],
    completedLayers: [...LAYER_ORDER],
    answers,
    testMode: "full",
  };
  saveSession(session);
}

/** 16 种画像预设，方便面板展示 */
export const MOCK_PRESETS: { code: string; label: string }[] = [
  { code: "HHHH", label: "HHHH · 理性主义立法者" },
  { code: "HHHL", label: "HHHL · 理性主义诗人" },
  { code: "HHLH", label: "HHLH · 人格主义贤者" },
  { code: "HHLL", label: "HHLL · 人文主义智者" },
  { code: "HLHH", label: "HLHH · 存在主义英雄" },
  { code: "HLHL", label: "HLHL · 直觉主义探索者" },
  { code: "HLLH", label: "HLLH · 完善主义守护者" },
  { code: "HLLL", label: "HLLL · 良知纯真者" },
  { code: "LHHH", label: "LHHH · 实用主义魔法师" },
  { code: "LHHL", label: "LHHL · 现实主义探索者" },
  { code: "LHLH", label: "LHLH · 功利主义经世者" },
  { code: "LHLL", label: "LHLL · 社群主义通达者" },
  { code: "LLHH", label: "LLHH · 经验主义斗士" },
  { code: "LLHL", label: "LLHL · 自然主义浪人" },
  { code: "LLLH", label: "LLLH · 人道主义守望者" },
  { code: "LLLL", label: "LLLL · 中道者" },
];
