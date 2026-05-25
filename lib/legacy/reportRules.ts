import { DIMENSION_META } from "./dimensionMeta";
import { LAYER_LABELS } from "./modules";
import { isHigh, isLow } from "../scoring";
import type {
  CoreTension,
  DimensionKey,
  DimensionResult,
  LayerKey,
  LayerResult,
} from "../types";

type DimMap = Partial<Record<DimensionKey, DimensionResult>>;
type LayMap = Partial<Record<LayerKey, LayerResult>>;

type TensionRule = {
  id: string;
  title: string;
  description: string;
  relatedDimensions: DimensionKey[];
  relatedLayers: LayerKey[];
  priority: number;
  requiredLayers: LayerKey[];
  match: (dims: DimMap, layers: LayMap) => boolean;
};

function toDimMap(results: DimensionResult[]): DimMap {
  return Object.fromEntries(results.map((r) => [r.key, r]));
}

function toLayerMap(results: LayerResult[]): LayMap {
  return Object.fromEntries(results.map((r) => [r.key, r]));
}

function ruleToTension(rule: TensionRule): CoreTension {
  return {
    id: rule.id,
    title: rule.title,
    description: rule.description,
    relatedDimensions: rule.relatedDimensions,
    relatedLayers: rule.relatedLayers,
    priority: rule.priority,
  };
}

const SINGLE_LAYER_RULES: Record<LayerKey, TensionRule[]> = {
  value: [
    {
      id: "value_1",
      title: "价值标准强，但现实生存逻辑带来冲突",
      description:
        "你的原则感较为清晰，但财富观念仍较多被外部证明牵引，内在价值与现实生存逻辑之间存在张力。",
      relatedDimensions: ["moral_intuition", "wealth_view"],
      relatedLayers: ["value"],
      priority: 5,
      requiredLayers: ["value"],
      match: (d) =>
        !!d.moral_intuition &&
        !!d.wealth_view &&
        isHigh(d.moral_intuition.rawScore) &&
        isLow(d.wealth_view.rawScore),
    },
    {
      id: "value_2",
      title: "原则仍在，但生活质感被压缩",
      description:
        "你仍保有较强的原则感，但审美与生活质感感受相对稀薄，好生活的想象有时被现实挤到边缘。",
      relatedDimensions: ["moral_intuition", "aesthetic_value"],
      relatedLayers: ["value"],
      priority: 5,
      requiredLayers: ["value"],
      match: (d) =>
        !!d.moral_intuition &&
        !!d.aesthetic_value &&
        isHigh(d.moral_intuition.rawScore) &&
        isLow(d.aesthetic_value.rawScore),
    },
    {
      id: "value_3",
      title: "外部证明增强，生活质感变薄",
      description:
        "收入与成就仍较多定义你的价值感，同时生活中的美感与闲暇感受不足，功利逻辑压缩了质感空间。",
      relatedDimensions: ["wealth_view", "aesthetic_value"],
      relatedLayers: ["value"],
      priority: 5,
      requiredLayers: ["value"],
      match: (d) =>
        !!d.wealth_view &&
        !!d.aesthetic_value &&
        isLow(d.wealth_view.rawScore) &&
        isLow(d.aesthetic_value.rawScore),
    },
    {
      id: "value_4",
      title: "正在重新寻找价值坐标",
      description:
        "你在价值层面的多个维度都显示出调整期的特征，或许正在重新辨认什么值得、什么正确。",
      relatedDimensions: ["moral_intuition", "wealth_view", "aesthetic_value"],
      relatedLayers: ["value"],
      priority: 3,
      requiredLayers: ["value"],
      match: (d) =>
        !!d.moral_intuition &&
        !!d.wealth_view &&
        !!d.aesthetic_value &&
        isLow(d.moral_intuition.rawScore) &&
        isLow(d.wealth_view.rawScore) &&
        isLow(d.aesthetic_value.rawScore),
    },
    {
      id: "value_5",
      title: "原则、价值与生活质感较为一致",
      description:
        "你在道德直觉、财富观念与审美价值上呈现出相对一致的倾向，内在价值坐标较为稳定。",
      relatedDimensions: ["moral_intuition", "wealth_view", "aesthetic_value"],
      relatedLayers: ["value"],
      priority: 2,
      requiredLayers: ["value"],
      match: (d) =>
        !!d.moral_intuition &&
        !!d.wealth_view &&
        !!d.aesthetic_value &&
        isHigh(d.moral_intuition.rawScore) &&
        isHigh(d.wealth_view.rawScore) &&
        isHigh(d.aesthetic_value.rawScore),
    },
  ],
  cognition: [
    {
      id: "cognition_1",
      title: "信息很多，但认知秩序不足",
      description:
        "你较多地被反复思考困住，同时缺乏稳定的认知框架，信息丰富却难以转化为清晰判断。",
      relatedDimensions: ["cognitive_integration", "knowledge_structure"],
      relatedLayers: ["cognition"],
      priority: 5,
      requiredLayers: ["cognition"],
      match: (d) =>
        !!d.cognitive_integration &&
        !!d.knowledge_structure &&
        isLow(d.cognitive_integration.rawScore) &&
        isLow(d.knowledge_structure.rawScore),
    },
    {
      id: "cognition_2",
      title: "懂很多，却仍被焦虑困住",
      description:
        "思考与信息消耗较多，学习动力仍被焦虑驱动，「知道」与「做到」之间的落差持续存在。",
      relatedDimensions: ["cognitive_integration", "learning_willingness"],
      relatedLayers: ["cognition"],
      priority: 5,
      requiredLayers: ["cognition"],
      match: (d) =>
        !!d.cognitive_integration &&
        !!d.learning_willingness &&
        isLow(d.cognitive_integration.rawScore) &&
        isLow(d.learning_willingness.rawScore),
    },
    {
      id: "cognition_3",
      title: "成长被焦虑驱动，知识难以内化",
      description:
        "你仍在学习，但动力多来自怕被落下，知识结构也难以稳定沉淀为可用的判断框架。",
      relatedDimensions: ["learning_willingness", "knowledge_structure"],
      relatedLayers: ["cognition"],
      priority: 5,
      requiredLayers: ["cognition"],
      match: (d) =>
        !!d.learning_willingness &&
        !!d.knowledge_structure &&
        isLow(d.learning_willingness.rawScore) &&
        isLow(d.knowledge_structure.rawScore),
    },
    {
      id: "cognition_4",
      title: "思考、学习与信息都处在高消耗状态",
      description:
        "认知层面的多个维度都显示出高消耗特征，思考、学习与信息处理同时带来压力。",
      relatedDimensions: [
        "cognitive_integration",
        "learning_willingness",
        "knowledge_structure",
      ],
      relatedLayers: ["cognition"],
      priority: 3,
      requiredLayers: ["cognition"],
      match: (d) =>
        !!d.cognitive_integration &&
        !!d.learning_willingness &&
        !!d.knowledge_structure &&
        isLow(d.cognitive_integration.rawScore) &&
        isLow(d.learning_willingness.rawScore) &&
        isLow(d.knowledge_structure.rawScore),
    },
    {
      id: "cognition_5",
      title: "有判断框架的清醒思考者",
      description:
        "你能在思考中保持整合，学习由内驱动，并能主动建构认知框架，是较为清醒的认知状态。",
      relatedDimensions: [
        "cognitive_integration",
        "learning_willingness",
        "knowledge_structure",
      ],
      relatedLayers: ["cognition"],
      priority: 2,
      requiredLayers: ["cognition"],
      match: (d) =>
        !!d.cognitive_integration &&
        !!d.learning_willingness &&
        !!d.knowledge_structure &&
        isHigh(d.cognitive_integration.rawScore) &&
        isHigh(d.learning_willingness.rawScore) &&
        isHigh(d.knowledge_structure.rawScore),
    },
  ],
  life: [
    {
      id: "life_1",
      title: "重复感强，生命流动不足",
      description:
        "创造与表达出口不足，意义感也较难稳定连接，日常生活较多停留在重复与惯性中。",
      relatedDimensions: ["creativity", "meaning"],
      relatedLayers: ["life"],
      priority: 5,
      requiredLayers: ["life"],
      match: (d) =>
        !!d.creativity &&
        !!d.meaning &&
        isLow(d.creativity.rawScore) &&
        isLow(d.meaning.rawScore),
    },
    {
      id: "life_2",
      title: "方向不清，且自我定义不稳",
      description:
        "意义感模糊的同时，自我认同也不够稳定，你或许仍在辨认自己想成为谁。",
      relatedDimensions: ["meaning", "self_identity"],
      relatedLayers: ["life"],
      priority: 5,
      requiredLayers: ["life"],
      match: (d) =>
        !!d.meaning &&
        !!d.self_identity &&
        isLow(d.meaning.rawScore) &&
        isLow(d.self_identity.rawScore),
    },
    {
      id: "life_3",
      title: "表达出口不足，自我感被压缩",
      description:
        "自我表达与创造较少，自我认同也受角色束缚，你的生命感在表达层面受到压缩。",
      relatedDimensions: ["creativity", "self_identity"],
      relatedLayers: ["life"],
      priority: 5,
      requiredLayers: ["life"],
      match: (d) =>
        !!d.creativity &&
        !!d.self_identity &&
        isLow(d.creativity.rawScore) &&
        isLow(d.self_identity.rawScore),
    },
    {
      id: "life_4",
      title: "正在从惯性中醒来",
      description:
        "生命层面的多个维度都显示出调整特征，你或许正在从生存惯性中重新寻找自己的位置。",
      relatedDimensions: ["creativity", "meaning", "self_identity"],
      relatedLayers: ["life"],
      priority: 3,
      requiredLayers: ["life"],
      match: (d) =>
        !!d.creativity &&
        !!d.meaning &&
        !!d.self_identity &&
        isLow(d.creativity.rawScore) &&
        isLow(d.meaning.rawScore) &&
        isLow(d.self_identity.rawScore),
    },
    {
      id: "life_5",
      title: "有自我表达能力的生命实践者",
      description:
        "你仍能创造与表达，意义感相对清晰，自我认同也较稳定，生命感在多个维度上流动。",
      relatedDimensions: ["creativity", "meaning", "self_identity"],
      relatedLayers: ["life"],
      priority: 2,
      requiredLayers: ["life"],
      match: (d) =>
        !!d.creativity &&
        !!d.meaning &&
        !!d.self_identity &&
        isHigh(d.creativity.rawScore) &&
        isHigh(d.meaning.rawScore) &&
        isHigh(d.self_identity.rawScore),
    },
  ],
  social: [
    {
      id: "social_1",
      title: "高消耗关系中的责任承担者",
      description:
        "你在关系中较难守住边界，同时责任感多与压力相连，付出多却常感到被掏空。",
      relatedDimensions: ["relationship_building", "responsibility"],
      relatedLayers: ["social"],
      priority: 5,
      requiredLayers: ["social"],
      match: (d) =>
        !!d.relationship_building &&
        !!d.responsibility &&
        isLow(d.relationship_building.rawScore) &&
        isLow(d.responsibility.rawScore),
    },
    {
      id: "social_2",
      title: "付出很多，但情感流动不足",
      description:
        "你承担了许多责任，但情感表达与修复仍受阻，在乎却难以顺畅流动。",
      relatedDimensions: ["responsibility", "love_capacity"],
      relatedLayers: ["social"],
      priority: 5,
      requiredLayers: ["social"],
      match: (d) =>
        !!d.responsibility &&
        !!d.love_capacity &&
        isLow(d.responsibility.rawScore) &&
        isLow(d.love_capacity.rawScore),
    },
    {
      id: "social_3",
      title: "渴望连接，但表达与修复受阻",
      description:
        "你仍渴望真实连接，但边界模糊、情感也难以表达与修复，关系中的流动感不足。",
      relatedDimensions: ["relationship_building", "love_capacity"],
      relatedLayers: ["social"],
      priority: 5,
      requiredLayers: ["social"],
      match: (d) =>
        !!d.relationship_building &&
        !!d.love_capacity &&
        isLow(d.relationship_building.rawScore) &&
        isLow(d.love_capacity.rawScore),
    },
    {
      id: "social_4",
      title: "正在整理关系、责任与爱的边界",
      description:
        "社会层面的多个维度都显示出整理期的特征，你或许正在重新辨认关系中的位置与边界。",
      relatedDimensions: [
        "relationship_building",
        "responsibility",
        "love_capacity",
      ],
      relatedLayers: ["social"],
      priority: 3,
      requiredLayers: ["social"],
      match: (d) =>
        !!d.relationship_building &&
        !!d.responsibility &&
        !!d.love_capacity &&
        isLow(d.relationship_building.rawScore) &&
        isLow(d.responsibility.rawScore) &&
        isLow(d.love_capacity.rawScore),
    },
    {
      id: "social_5",
      title: "有边界也有连接能力的人",
      description:
        "你能在关系中保持边界，自愿承担责任，情感也能流动，连接与自我保护较为平衡。",
      relatedDimensions: [
        "relationship_building",
        "responsibility",
        "love_capacity",
      ],
      relatedLayers: ["social"],
      priority: 2,
      requiredLayers: ["social"],
      match: (d) =>
        !!d.relationship_building &&
        !!d.responsibility &&
        !!d.love_capacity &&
        isHigh(d.relationship_building.rawScore) &&
        isHigh(d.responsibility.rawScore) &&
        isHigh(d.love_capacity.rawScore),
    },
  ],
};

const CROSS_LAYER_RULES: TensionRule[] = [
  {
    id: "cross_vl_1",
    title: "知道什么值得，但难以真实地活着",
    description:
      "价值判断相对清晰，但生命层面的创造、意义与自我认同仍受阻，「值得」与「活着」之间存在落差。",
    relatedDimensions: [],
    relatedLayers: ["value", "life"],
    priority: 10,
    requiredLayers: ["value", "life"],
    match: (_, l) =>
      !!l.value && !!l.life && isHigh(l.value.rawScore) && isLow(l.life.rawScore),
  },
  {
    id: "cross_vl_2",
    title: "原则清晰，但意义连接不足",
    description:
      "你对原则与公平较敏感，但意义感仍模糊，道德清晰尚未完全转化为生命的意义连接。",
    relatedDimensions: ["moral_intuition", "meaning"],
    relatedLayers: ["value", "life"],
    priority: 9,
    requiredLayers: ["value", "life"],
    match: (d) =>
      !!d.moral_intuition &&
      !!d.meaning &&
      isHigh(d.moral_intuition.rawScore) &&
      isLow(d.meaning.rawScore),
  },
  {
    id: "cross_vl_3",
    title: "生活质感和自我表达同时受阻",
    description:
      "审美与生活质感感受稀薄的同时，创造与表达出口也不足，好生活与自我痕迹都难以留下。",
    relatedDimensions: ["aesthetic_value", "creativity"],
    relatedLayers: ["value", "life"],
    priority: 8,
    requiredLayers: ["value", "life"],
    match: (d) =>
      !!d.aesthetic_value &&
      !!d.creativity &&
      isLow(d.aesthetic_value.rawScore) &&
      isLow(d.creativity.rawScore),
  },
  {
    id: "cross_cl_1",
    title: "想得很多，但意义不清",
    description:
      "反复思考消耗较多，意义感却难以稳定，认知活跃与生命方向之间形成张力。",
    relatedDimensions: ["cognitive_integration", "meaning"],
    relatedLayers: ["cognition", "life"],
    priority: 9,
    requiredLayers: ["cognition", "life"],
    match: (d) =>
      !!d.cognitive_integration &&
      !!d.meaning &&
      isLow(d.cognitive_integration.rawScore) &&
      isLow(d.meaning.rawScore),
  },
  {
    id: "cross_cl_2",
    title: "判断框架较强，但表达出口不足",
    description:
      "你有较好的认知框架与判断标准，但创造与自我表达仍受阻，「看清」尚未充分转化为「活出」。",
    relatedDimensions: ["knowledge_structure", "creativity"],
    relatedLayers: ["cognition", "life"],
    priority: 7,
    requiredLayers: ["cognition", "life"],
    match: (d) =>
      !!d.knowledge_structure &&
      !!d.creativity &&
      isHigh(d.knowledge_structure.rawScore) &&
      isLow(d.creativity.rawScore),
  },
  {
    id: "cross_cl_3",
    title: "一直成长，却不确定自己想成为谁",
    description:
      "学习动力仍被焦虑驱动，自我认同也不够稳定，成长忙碌却方向感不足。",
    relatedDimensions: ["learning_willingness", "self_identity"],
    relatedLayers: ["cognition", "life"],
    priority: 8,
    requiredLayers: ["cognition", "life"],
    match: (d) =>
      !!d.learning_willingness &&
      !!d.self_identity &&
      isLow(d.learning_willingness.rawScore) &&
      isLow(d.self_identity.rawScore),
  },
  {
    id: "cross_sl_1",
    title: "责任压缩了自我表达",
    description:
      "责任感多与压力相连，同时创造与表达出口不足，责任承担挤占了自我表达的空间。",
    relatedDimensions: ["responsibility", "creativity"],
    relatedLayers: ["social", "life"],
    priority: 9,
    requiredLayers: ["social", "life"],
    match: (d) =>
      !!d.responsibility &&
      !!d.creativity &&
      isLow(d.responsibility.rawScore) &&
      isLow(d.creativity.rawScore),
  },
  {
    id: "cross_sl_2",
    title: "在关系里失去自我边界",
    description:
      "关系边界模糊的同时，自我认同也不稳定，你或许在连接中较难保持自己的位置。",
    relatedDimensions: ["relationship_building", "self_identity"],
    relatedLayers: ["social", "life"],
    priority: 10,
    requiredLayers: ["social", "life"],
    match: (d) =>
      !!d.relationship_building &&
      !!d.self_identity &&
      isLow(d.relationship_building.rawScore) &&
      isLow(d.self_identity.rawScore),
  },
  {
    id: "cross_sl_3",
    title: "渴望连接，但生命感变弱",
    description:
      "情感表达受阻的同时，意义感也模糊，关系中的渴望与生命的流动感同时减弱。",
    relatedDimensions: ["love_capacity", "meaning"],
    relatedLayers: ["social", "life"],
    priority: 8,
    requiredLayers: ["social", "life"],
    match: (d) =>
      !!d.love_capacity &&
      !!d.meaning &&
      isLow(d.love_capacity.rawScore) &&
      isLow(d.meaning.rawScore),
  },
  {
    id: "cross_vs_1",
    title: "原则感强，但关系边界难处理",
    description:
      "你对原则与公平较敏感，但在关系中仍较难守住边界，道德清晰与关系实践之间存在落差。",
    relatedDimensions: ["moral_intuition", "relationship_building"],
    relatedLayers: ["value", "social"],
    priority: 9,
    requiredLayers: ["value", "social"],
    match: (d) =>
      !!d.moral_intuition &&
      !!d.relationship_building &&
      isHigh(d.moral_intuition.rawScore) &&
      isLow(d.relationship_building.rawScore),
  },
  {
    id: "cross_vs_2",
    title: "外部证明和责任压力同时牵引你",
    description:
      "财富观念仍被外部证明牵引，责任感也与压力紧密相连，现实压力从价值与社会两侧同时作用。",
    relatedDimensions: ["wealth_view", "responsibility"],
    relatedLayers: ["value", "social"],
    priority: 8,
    requiredLayers: ["value", "social"],
    match: (d) =>
      !!d.wealth_view &&
      !!d.responsibility &&
      isLow(d.wealth_view.rawScore) &&
      isLow(d.responsibility.rawScore),
  },
  {
    id: "cross_vs_3",
    title: "你仍能感受好生活，但现实责任压缩了它",
    description:
      "你仍保有审美与生活质感，但责任压力较大，好生活的感受被现实承担所压缩。",
    relatedDimensions: ["aesthetic_value", "responsibility"],
    relatedLayers: ["value", "social"],
    priority: 7,
    requiredLayers: ["value", "social"],
    match: (d) =>
      !!d.aesthetic_value &&
      !!d.responsibility &&
      isHigh(d.aesthetic_value.rawScore) &&
      isLow(d.responsibility.rawScore),
  },
  {
    id: "cross_cs_1",
    title: "想得很多，也很难在关系中表达边界",
    description:
      "反复思考消耗较多，关系边界也模糊，认知活跃与关系中的自我保护同时受阻。",
    relatedDimensions: ["cognitive_integration", "relationship_building"],
    relatedLayers: ["cognition", "social"],
    priority: 9,
    requiredLayers: ["cognition", "social"],
    match: (d) =>
      !!d.cognitive_integration &&
      !!d.relationship_building &&
      isLow(d.cognitive_integration.rawScore) &&
      isLow(d.relationship_building.rawScore),
  },
  {
    id: "cross_cs_2",
    title: "理解能力强，但情感表达受阻",
    description:
      "你有较好的认知框架与判断能力，但情感表达与修复仍困难，理解与感受之间存在断层。",
    relatedDimensions: ["knowledge_structure", "love_capacity"],
    relatedLayers: ["cognition", "social"],
    priority: 8,
    requiredLayers: ["cognition", "social"],
    match: (d) =>
      !!d.knowledge_structure &&
      !!d.love_capacity &&
      isHigh(d.knowledge_structure.rawScore) &&
      isLow(d.love_capacity.rawScore),
  },
  {
    id: "cross_cs_3",
    title: "成长焦虑与责任压力相互强化",
    description:
      "学习仍被焦虑驱动，责任也多与压力相连，成长与承担两条线同时带来消耗。",
    relatedDimensions: ["learning_willingness", "responsibility"],
    relatedLayers: ["cognition", "social"],
    priority: 8,
    requiredLayers: ["cognition", "social"],
    match: (d) =>
      !!d.learning_willingness &&
      !!d.responsibility &&
      isLow(d.learning_willingness.rawScore) &&
      isLow(d.responsibility.rawScore),
  },
];

const LAYER_PORTRAIT_SUFFIX: Record<LayerKey, string> = {
  value: "价值寻找者",
  cognition: "秩序寻找者",
  life: "意义追问者",
  social: "边界整理者",
};

const FULL_PORTRAIT_SUFFIX = [
  "精神生活探索者",
  "内在结构整理者",
  "生命流动追问者",
  "关系与价值承压者",
  "清醒中的成长者",
];

function layersPresent(
  required: LayerKey[],
  completed: LayerKey[]
): boolean {
  return required.every((l) => completed.includes(l));
}

export function matchSingleLayerTensions(
  layer: LayerKey,
  dimensionResults: DimensionResult[]
): CoreTension[] {
  const dims = toDimMap(dimensionResults);
  return (SINGLE_LAYER_RULES[layer] ?? [])
    .filter((r) => r.match(dims, {}))
    .map(ruleToTension);
}

export function matchCrossLayerTensions(
  completedLayers: LayerKey[],
  dimensionResults: DimensionResult[],
  layerResults: LayerResult[]
): CoreTension[] {
  const dims = toDimMap(dimensionResults);
  const layers = toLayerMap(layerResults);
  return CROSS_LAYER_RULES.filter(
    (r) =>
      layersPresent(r.requiredLayers, completedLayers) && r.match(dims, layers)
  ).map(ruleToTension);
}

export function sortTensions(
  tensions: CoreTension[],
  dimensionResults: DimensionResult[]
): CoreTension[] {
  const lowest = [...dimensionResults].sort(
    (a, b) => a.rawScore - b.rawScore
  )[0]?.key;

  return [...tensions].sort((a, b) => {
    const aHasLowest = lowest && a.relatedDimensions.includes(lowest) ? 1 : 0;
    const bHasLowest = lowest && b.relatedDimensions.includes(lowest) ? 1 : 0;
    if (bHasLowest !== aHasLowest) return bHasLowest - aHasLowest;
    const aCross = (a.relatedLayers?.length ?? 0) > 1 ? 1 : 0;
    const bCross = (b.relatedLayers?.length ?? 0) > 1 ? 1 : 0;
    if (bCross !== aCross) return bCross - aCross;
    return (b.priority ?? 0) - (a.priority ?? 0);
  });
}

export function generateFallbackTitle(
  layer: LayerKey,
  dimensionResults: DimensionResult[]
): string {
  const layerDims = dimensionResults.filter((d) => d.layer === layer);
  const highest = [...layerDims].sort((a, b) => b.rawScore - a.rawScore)[0];
  const lowest = [...layerDims].sort((a, b) => a.rawScore - b.rawScore)[0];
  if (!highest || !lowest) return `${LAYER_LABELS[layer]}探索者`;
  const highMeta = DIMENSION_META[highest.key];
  const lowMeta = DIMENSION_META[lowest.key];
  return `${highMeta.highTrait}的${lowMeta.lowTrait}${LAYER_PORTRAIT_SUFFIX[layer]}`;
}

export function generateFullTitle(
  resources: DimensionResult[],
  blockedAreas: DimensionResult[]
): string {
  const top = resources[0];
  const low = blockedAreas[0];
  if (!top || !low) return FULL_PORTRAIT_SUFFIX[0];
  const topMeta = DIMENSION_META[top.key];
  const lowMeta = DIMENSION_META[low.key];
  const templates: Record<string, string> = {
    "moral_intuition|responsibility": "原则敏感的责任承压者",
    "aesthetic_value|creativity": "仍能感受美的表达受阻者",
    "knowledge_structure|meaning": "清醒分析中的意义追问者",
    "love_capacity|relationship_building": "情感深但边界待整理者",
    "wealth_view|self_identity": "价值清楚但自我仍在形成的人",
    "self_identity|responsibility": "自我清晰但现实承压的人",
  };
  const key = `${top.key}|${low.key}`;
  return (
    templates[key] ??
    `${topMeta.highTrait}的${lowMeta.lowTrait}${FULL_PORTRAIT_SUFFIX[2]}`
  );
}

export const PROFILE_SUMMARY =
  "这份报告不是为了判断你是否「正常」，也不是为了给你的精神生活打分。它试图描述你当前在价值判断、认知方式、生命感受与社会关系中的倾向结构，帮助你看见自己正在被什么牵引、被什么消耗，以及可能从哪里重新获得流动感。";

export const PHILOSOPHY_BY_LAYER: Record<LayerKey, string[]> = {
  value: [
    "亚里士多德认为，好生活（eudaimonia）不仅是快乐，而是按德性去活。你的价值层面结果，提示哪些德性实践仍与你同在，哪些被现实挤到了边缘。",
    "马克斯·韦伯区分了价值理性与工具理性——当你感到「知道什么对却做不到」时，往往是工具逻辑压过了价值逻辑。",
  ],
  cognition: [
    "康德提醒我们：敢于求知（Sapere aude）意味着用理性为自己立法，而非被动接受信息投喂。",
    "海德格尔说人常被「常人」与日常琐事淹没——你的认知状态，反映你是否仍能在忙碌中为自己保留思考的空间。",
  ],
  life: [
    "加缪在《西西弗斯神话》中写道：必须想象西西弗斯是幸福的——意义未必来自宏大答案，而来自你如何承担此刻的生活。",
    "尼采的「成为你自己」不是口号，而是持续辨认：哪些生命感属于你，哪些只是角色与惯性。",
  ],
  social: [
    "阿伦特区分了劳动、工作与行动——关系中的边界，让你有机会从「被需要」走向「被看见」。",
    "弗洛姆在《爱的艺术》中写道：成熟的爱是给予，而非索取——你的社会层面结果，提示爱在给予与边界之间如何摆动。",
  ],
};

export const PRACTICES_BY_LAYER: Record<LayerKey, string[]> = {
  value: [
    "写下三件最近让你觉得「值得」的事，并追问：它们与金钱、原则还是美感更相关？",
    "选一天，刻意留出 30 分钟做一件「无用但美好」的事，观察自己的感受变化。",
    "当面临选择时，先问：如果没有人知道我的决定，我仍会这样选吗？",
  ],
  cognition: [
    "每天固定 15 分钟「主动阅读」——只读你主动选择的内容，关闭算法推荐入口。",
    "当陷入反复思考时，写下「我现在能做的一件最小行动」，然后去做。",
    "每周用一句话总结：这周我真正学到了什么，而不只是「知道了什么」。",
  ],
  life: [
    "列出一样带有你个人痕迹的事物（文字、料理、对话、作品），每周增加一点。",
    "用 10 分钟写下：如果生命只剩一年，我会立刻停止什么、会立刻开始什么。",
    "在独处时问自己：抛开所有角色，此刻的我是谁？",
  ],
  social: [
    "练习一次温和而清晰的拒绝：「我现在无法承担这件事，但谢谢你想到我。」",
    "对一位重要的人表达在乎——可以是一条简短的消息。",
    "写下你目前的三条责任，标出哪些是真心愿意承担的，哪些可能需要重新协商。",
  ],
};

export function buildScopeNotice(
  completedLayers: LayerKey[],
  missingLayers: LayerKey[]
): string {
  if (missingLayers.length === 0) {
    return "你已完成价值、认知、生命与社会四个层面的测试。以下报告将从四层结构、十二个维度和跨层张力三个角度，呈现你的精神生活结构画像。";
  }
  if (completedLayers.length === 1) {
    const name = LAYER_LABELS[completedLayers[0]] ?? "";
    return `这是基于「${name}」生成的局部画像。它可以帮助你理解这一层面的当前状态，但不代表你的完整精神生活结构。完成其他层面后，系统可以生成更整体的分析。`;
  }
  const completed = completedLayers.map((l) => LAYER_LABELS[l]).join("、");
  const missing = missingLayers.map((l) => LAYER_LABELS[l]).join("、");
  return `以下分析基于你已完成的 ${completed}。${missing} 尚未纳入，因此当前画像仍是局部版本。`;
}
