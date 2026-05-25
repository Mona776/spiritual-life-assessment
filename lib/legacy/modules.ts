import type { TestModule } from "../types";

export const TEST_MODULES: TestModule[] = [
  {
    layer: "value",
    title: "价值层面",
    subtitle: "我如何判断什么值得、什么正确、什么是好生活？",
    description:
      "探索你在道德直觉、财富观念与审美价值上的当前倾向，看见什么在牵引你的选择。",
    dimensions: ["moral_intuition", "wealth_view", "aesthetic_value"],
    estimatedMinutes: 8,
  },
  {
    layer: "cognition",
    title: "认知层面",
    subtitle: "我如何理解世界、处理信息、做决定？",
    description:
      "探索你在认知整合、学习意愿与知识结构上的当前倾向，看见思考如何影响你的生活。",
    dimensions: [
      "cognitive_integration",
      "learning_willingness",
      "knowledge_structure",
    ],
    estimatedMinutes: 8,
  },
  {
    layer: "life",
    title: "生命层面",
    subtitle: "我是否感到自己真实地活着？",
    description:
      "探索你在创造力、意义感与自我认同上的当前倾向，看见生命感正在何处流动或受阻。",
    dimensions: ["creativity", "meaning", "self_identity"],
    estimatedMinutes: 8,
  },
  {
    layer: "social",
    title: "社会层面",
    subtitle: "我如何处理关系、责任、边界和爱？",
    description:
      "探索你在关系建构、责任意识与爱的能力上的当前倾向，看见连接与边界如何共存。",
    dimensions: [
      "relationship_building",
      "responsibility",
      "love_capacity",
    ],
    estimatedMinutes: 8,
  },
];

export const LAYER_ORDER = ["value", "cognition", "life", "social"] as const;

export const LAYER_LABELS: Record<string, string> = {
  value: "价值层面",
  cognition: "认知层面",
  life: "生命层面",
  social: "社会层面",
};
