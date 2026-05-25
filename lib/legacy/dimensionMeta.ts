import type { DimensionKey, LayerKey, ResultLevel } from "../types";

export type DimensionMeta = {
  key: DimensionKey;
  label: string;
  layer: LayerKey;
  leftLabel: string;
  rightLabel: string;
  highTrait: string;
  lowTrait: string;
  interpretations: Record<ResultLevel, string>;
};

export const DIMENSION_META: Record<DimensionKey, DimensionMeta> = {
  moral_intuition: {
    key: "moral_intuition",
    label: "道德直觉",
    layer: "value",
    leftLabel: "现实适应",
    rightLabel: "原则清晰",
    highTrait: "原则敏感",
    lowTrait: "原则模糊",
    interpretations: {
      strong: "你对原则、公平和自我一致性高度敏感，内在准则清晰而稳定。",
      clear: "你对原则、公平和自我一致性较敏感，不容易完全接受「现实就是这样」的解释。",
      moderate: "你有时会在原则与现实之间摇摆，尚未形成稳定的内在准则。",
      blocked: "你更倾向于接受现实的复杂性，原则感有时被搁置或模糊。",
      severely_blocked: "对错与原则在你生活中较少成为决策依据，更多随情境调整。",
    },
  },
  wealth_view: {
    key: "wealth_view",
    label: "财富观念",
    layer: "value",
    leftLabel: "外部证明",
    rightLabel: "价值清楚",
    highTrait: "价值清楚",
    lowTrait: "外部证明强",
    interpretations: {
      strong: "你能清晰区分金钱、工作与自我价值，不被收入单一定义。",
      clear: "你大致能分清赚钱的目的与自我价值，较少被外部证明牵引。",
      moderate: "你有时清楚自己看重什么，有时仍会用收入或成就衡量自己。",
      blocked: "收入与成就仍较多地定义你的自我价值感。",
      severely_blocked: "你较难区分金钱、成功与真正的自我价值，外部证明感较强。",
    },
  },
  aesthetic_value: {
    key: "aesthetic_value",
    label: "审美价值",
    layer: "value",
    leftLabel: "功能生活",
    rightLabel: "质感生活",
    highTrait: "质感敏锐",
    lowTrait: "质感稀薄",
    interpretations: {
      strong: "你仍能敏锐感受生活中的美、闲暇与非功利价值，生活有质地。",
      clear: "你仍会在忙碌中保留对美好与质感的感受，知道什么让生活值得。",
      moderate: "你偶尔能感受生活质感，但常被功利任务挤占。",
      blocked: "生活中的美感与闲暇感较少进入你的日常觉察。",
      severely_blocked: "生活较多停留在功能与任务层面，质感与美感感受稀薄。",
    },
  },
  cognitive_integration: {
    key: "cognitive_integration",
    label: "认知整合",
    layer: "cognition",
    leftLabel: "思维缠绕",
    rightLabel: "认知整合",
    highTrait: "整合清晰",
    lowTrait: "思维缠绕",
    interpretations: {
      strong: "你能在分析与直觉之间找到平衡，较少被反复思考困住。",
      clear: "你大致能整合复杂信息，知道何时该停下来行动。",
      moderate: "你有时能整合思考，有时仍被「想太多」消耗。",
      blocked: "反复思考与过度分析较多地消耗你的精力。",
      severely_blocked: "你常被想不通的事困住，知道与做到之间落差明显。",
    },
  },
  learning_willingness: {
    key: "learning_willingness",
    label: "学习意愿",
    layer: "cognition",
    leftLabel: "成长焦虑",
    rightLabel: "内在成长",
    highTrait: "内在成长",
    lowTrait: "成长焦虑",
    interpretations: {
      strong: "你的学习动力主要来自真实的成长兴趣，而非怕被落下。",
      clear: "你较多地为真正想成长而学习，能区分道理与生活。",
      moderate: "你的学习动力混合了内在兴趣与外部焦虑。",
      blocked: "成长焦虑较多地驱动你的学习，内在动力不足。",
      severely_blocked: "你学了很多，但仍感到焦虑，难以把成长转化为生活。",
    },
  },
  knowledge_structure: {
    key: "knowledge_structure",
    label: "知识结构",
    layer: "cognition",
    leftLabel: "信息投喂",
    rightLabel: "主动建构",
    highTrait: "主动建构",
    lowTrait: "信息过载",
    interpretations: {
      strong: "你有主动筛选信息与建构认知框架的能力，信息为你所用。",
      clear: "你较多地主动选择信息来源，有自己的判断标准。",
      moderate: "你有时主动建构认知，有时仍被信息流牵着走。",
      blocked: "碎片化信息较多地影响你，难以形成稳定认知秩序。",
      severely_blocked: "信息越多你越焦虑，缺乏可靠的认知框架。",
    },
  },
  creativity: {
    key: "creativity",
    label: "创造力",
    layer: "life",
    leftLabel: "重复执行",
    rightLabel: "自我表达",
    highTrait: "自我表达",
    lowTrait: "重复感强",
    interpretations: {
      strong: "你在生活中仍有创造、表达和不可替代感，过程本身让你投入。",
      clear: "你仍能找到带有自己痕迹的表达，不只为结果而活。",
      moderate: "你偶尔有创造与表达，但日常重复感仍较强。",
      blocked: "重复执行较多地占据你的生活，自我表达出口不足。",
      severely_blocked: "你感到每天像在重复昨天，难以说出属于自己的东西。",
    },
  },
  meaning: {
    key: "meaning",
    label: "意义感",
    layer: "life",
    leftLabel: "生存惯性",
    rightLabel: "意义清晰",
    highTrait: "意义清晰",
    lowTrait: "意义模糊",
    interpretations: {
      strong: "你能感到当下的事有意义，并能说清楚意义在哪里。",
      clear: "你大致能连接当下行动与生命意义，方向感相对稳定。",
      moderate: "你有时感到有意义，有时仍被惯性与证明驱动。",
      blocked: "意义感时常模糊，较多按惯性或他人期待生活。",
      severely_blocked: "你较多感到生存惯性，难以稳定回答「为什么活着」。",
    },
  },
  self_identity: {
    key: "self_identity",
    label: "自我认同",
    layer: "life",
    leftLabel: "角色定义",
    rightLabel: "自我定义",
    highTrait: "自我清晰",
    lowTrait: "角色束缚",
    interpretations: {
      strong: "你能在角色之外知道自己是谁、要什么，自我感稳定。",
      clear: "你较多地按自己的意愿生活，而非仅活成别人期待的样子。",
      moderate: "你有时清楚自我，有时仍被角色与社会期待定义。",
      blocked: "你较多地活成别人期待的样子，自我边界不够清晰。",
      severely_blocked: "抛开职位与身份，你较难稳定地知道自己是谁、要什么。",
    },
  },
  relationship_building: {
    key: "relationship_building",
    label: "关系建构",
    layer: "social",
    leftLabel: "边界模糊",
    rightLabel: "边界清晰",
    highTrait: "边界清晰",
    lowTrait: "边界模糊",
    interpretations: {
      strong: "你能建立真实、有边界的关系，较少被消耗性连接拖垮。",
      clear: "你大致知道自己的关系位置与边界，能拒绝过度索取。",
      moderate: "你有时能守住边界，有时仍不好意思拒绝或感到被掏空。",
      blocked: "关系中的边界较难守住，消耗感时常出现。",
      severely_blocked: "你较难在关系中保持清晰边界，常感到被关系掏空。",
    },
  },
  responsibility: {
    key: "responsibility",
    label: "责任意识",
    layer: "social",
    leftLabel: "责任困住",
    rightLabel: "自愿承担",
    highTrait: "自愿承担",
    lowTrait: "责任困住",
    interpretations: {
      strong: "你的责任感与自愿、价值相连，能区分真心承担与被迫付出。",
      clear: "你较多地自愿承担重要责任，较少感到完全为别人活着。",
      moderate: "你的责任感混合了自愿与压力，有时仍感到忙不完。",
      blocked: "你较多感到被责任困住，休息总被「忙完这些」推迟。",
      severely_blocked: "责任感强烈但多与压力相连，难以感到为自己而活。",
    },
  },
  love_capacity: {
    key: "love_capacity",
    label: "爱的能力",
    layer: "social",
    leftLabel: "情感压抑",
    rightLabel: "情感流动",
    highTrait: "情感流动",
    lowTrait: "情感压抑",
    interpretations: {
      strong: "你能表达与接受爱，能处理关系裂痕，情感流动较顺畅。",
      clear: "你仍能表达在乎、面对裂痕，能区分被爱与被需要。",
      moderate: "你有时能表达情感，有时仍说不出口或倾向逃避。",
      blocked: "情感表达与修复较多受阻，在乎却难以说出口。",
      severely_blocked: "情感压抑较多，难以表达、修复或面对关系中的失去。",
    },
  },
};

export const LEVEL_LABELS: Record<ResultLevel, string> = {
  strong: "强烈显现",
  clear: "明显显现",
  moderate: "中度显现",
  blocked: "受阻显现",
  severely_blocked: "明显受阻",
};

export const LAYER_SUMMARIES: Record<LayerKey, string> = {
  value:
    "这一层面反映你如何判断值得、正确与好生活——原则、财富观与审美如何共同塑造你的价值坐标。",
  cognition:
    "这一层面反映你如何理解世界与做决定——思考是否整合、学习是否由内驱动、信息是否为你所用。",
  life:
    "这一层面反映你是否感到真实地活着——创造、意义与自我认同如何支撑你的生命感。",
  social:
    "这一层面反映你如何处理关系与责任——边界、承担与爱的能力如何影响你的连接方式。",
};
