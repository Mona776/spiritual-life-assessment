import type { LayerKey, Portrait } from "../types";

/** 单层局部画像（§9.2A.2）：每层 4 个，仅用于 single_layer 报告 */
export type LayerPortrait = Portrait & { layer: LayerKey };

export const LAYER_PORTRAITS: LayerPortrait[] = [
  // —— 价值层面 ——
  {
    id: "value_principled_guardian",
    layer: "value",
    title: "原则敏感的价值守护者",
    shortSummary:
      "你对原则、公平和自我一致性较敏感，财富观念与审美价值暂未呈现明显受阻。",
    longSummary:
      "你在价值判断上仍保有较清晰的原则感，外部证明与生活质感尚未明显压缩你的价值坐标。",
    imageKey: "value_principled_guardian",
    imagePrompt:
      "A quiet editorial illustration of a person beside a simple stone marker, warm beige palette, minimal, contemplative, no text, 4:3",
    primaryTension: "原则感仍在，价值坐标相对稳定。",
    resourceDescription: "道德直觉是你当前价值层面的主要资源。",
    blockedDescription: "财富观念与审美价值暂未明显承压。",
    philosophyLens: [
      "康德：道德律令需要在关系中落实，而不只停留在内心自责。",
    ],
    practices: [
      "当面临选择时，先问：如果没有人知道我的决定，我仍会这样选吗？",
      "记录一次让你觉得「这就是我想要的生活」的时刻。",
    ],
    matchRules: [],
  },
  {
    id: "value_external_proof_seeker",
    layer: "value",
    title: "外部证明中的价值寻找者",
    shortSummary:
      "收入、成就或工作状态正在较多牵引你的价值感，你仍在辨认什么才真正值得。",
    longSummary:
      "财富观念维度显示外部证明仍较多定义你的价值感，内在「什么值得」的判断需要被重新听见。",
    imageKey: "value_external_proof_seeker",
    imagePrompt:
      "A minimal illustration between a coin-shaped light and a small plant, muted gold and gray, no text, 4:3",
    primaryTension: "外部证明仍在牵引价值感，内在标准需要被重新辨认。",
    resourceDescription: "你仍在追问什么值得，说明价值觉察并未关闭。",
    blockedDescription: "财富观念维度承压，外部结果较多定义价值。",
    philosophyLens: [
      "韦伯：工具理性压过价值理性时，人会被收入与职位反复牵引。",
    ],
    practices: [
      "在收入与热爱冲突时，写下你真正看重的是什么。",
      "列出三项只为竞争而做的选择，尝试停掉其中一项一周。",
    ],
    matchRules: [],
  },
  {
    id: "value_aesthetic_thinning",
    layer: "value",
    title: "质感变薄的好生活寻找者",
    shortSummary:
      "生活中的美感、闲暇和非功利感受正在被压缩，你仍在寻找好生活的质地。",
    longSummary:
      "审美价值维度显示质感、闲暇与非功利感受相对稀薄，好生活的想象有时被现实挤到边缘。",
    imageKey: "value_aesthetic_thinning",
    imagePrompt:
      "A serene illustration by a window with a ceramic cup, muted cream tones, no text, 4:3",
    primaryTension: "生活质感变薄，好生活的想象需要被重新展开。",
    resourceDescription: "对「好生活」的渴望仍在，这是重新展开质感的起点。",
    blockedDescription: "审美价值维度承压，美感与闲暇感受不足。",
    philosophyLens: [
      "亚里士多德：好生活不仅是快乐，而是按德性去活——质感是德性在日常中的可见形式。",
    ],
    practices: [
      "选一天，刻意留出 30 分钟做一件「无用但美好」的事。",
      "记录一次让你觉得「这就是我想要的生活」的时刻。",
    ],
    matchRules: [],
  },
  {
    id: "value_coordinate_rebuilder",
    layer: "value",
    title: "正在重建价值坐标的人",
    shortSummary:
      "你可能正在重新整理什么是值得、什么是重要、什么是好生活。",
    longSummary:
      "价值层面多个维度同时承压，或尚未形成明显高维资源，你正处在重新辨认价值坐标的阶段。",
    imageKey: "value_coordinate_rebuilder",
    imagePrompt:
      "A person looking at a hand-drawn map under soft light, muted sand palette, no text, 4:3",
    primaryTension: "价值坐标尚在重建，什么值得、什么正确仍在被重新辨认。",
    resourceDescription: "调整期的觉察本身，是重建价值坐标的开始。",
    blockedDescription: "多个价值维度同时承压，或缺乏明显高维资源。",
    philosophyLens: [
      "马克斯·韦伯：价值理性与工具理性的拉扯，往往出现在坐标重建期。",
    ],
    practices: [
      "写下三条你真心认同的价值，以及三条你正在怀疑的价值。",
      "选一天，只做一件与收入无关、但让你感到「值得」的小事。",
    ],
    matchRules: [],
  },

  // —— 认知层面 ——
  {
    id: "cognition_clear_thinker",
    layer: "cognition",
    title: "有判断框架的清醒思考者",
    shortSummary:
      "你较能筛选信息，也能在复杂问题中形成判断，认知秩序相对稳定。",
    longSummary:
      "认知整合与知识结构均较清晰，你具备较好的信息筛选与判断框架。",
    imageKey: "cognition_clear_thinker",
    imagePrompt:
      "A calm figure with ordered papers, muted blue gray, minimal, no text, 4:3",
    primaryTension: "认知秩序较稳定，思考能转化为判断框架。",
    resourceDescription: "认知整合与知识结构是主要资源。",
    blockedDescription: "认知层面暂未呈现明显单一受阻。",
    philosophyLens: ["康德：敢于求知，意味着用理性为自己立法。"],
    practices: [
      "每天固定 15 分钟主动阅读——只读你主动选择的内容。",
      "用一句话总结：这周我真正学到了什么。",
    ],
    matchRules: [],
  },
  {
    id: "cognition_order_seeker",
    layer: "cognition",
    title: "信息过载中的秩序寻找者",
    shortSummary:
      "信息很多，但认知秩序尚未稳定形成，你正在寻找整理与判断的框架。",
    longSummary:
      "知识结构偏低、认知整合不足，接触了很多信息，却难以形成稳定判断秩序。",
    imageKey: "cognition_order_seeker",
    imagePrompt:
      "Floating paper fragments like a constellation, muted blue ivory, no text, 4:3",
    primaryTension: "信息很多，认知秩序尚未稳定形成。",
    resourceDescription: "对信息的警觉与整理渴望仍在。",
    blockedDescription: "知识结构、认知整合均承压。",
    philosophyLens: ["康德：用理性为自己立法，而非被动接受信息投喂。"],
    practices: [
      "每天固定 15 分钟主动阅读。",
      "写下「我现在能做的一件最小行动」，然后去做。",
    ],
    matchRules: [],
  },
  {
    id: "cognition_overthinking_blocked",
    layer: "cognition",
    title: "理性过载的行动受阻者",
    shortSummary:
      "你习惯理解问题，但思考容易停在反复推演中，行动出口相对不足。",
    longSummary:
      "认知整合偏低，学习或知识结构未形成稳定支撑，理解多、转化少。",
    imageKey: "cognition_overthinking_blocked",
    imagePrompt:
      "A person at a desk with a small door of light, warm gray, no text, 4:3",
    primaryTension: "理解很多，但思考难以转化成行动与改变。",
    resourceDescription: "认知敏感与反思能力仍是资源。",
    blockedDescription: "认知整合偏低，行动出口不足。",
    philosophyLens: [
      "海德格尔：有时停下来行动，比继续分析更能找回自己。",
    ],
    practices: [
      "写下一件「知道但做不到」的事，并列出最小外部条件。",
      "完成一件只需 20 分钟、能带来新反馈的小行动。",
    ],
    matchRules: [],
  },
  {
    id: "cognition_anxious_learner",
    layer: "cognition",
    title: "成长焦虑中的知识囤积者",
    shortSummary:
      "学习更多来自焦虑和追赶，尚未真正转化为稳定的生活秩序。",
    longSummary:
      "学习意愿与知识结构均偏低，积累了很多内容，却难以内化与整合。",
    imageKey: "cognition_anxious_learner",
    imagePrompt:
      "Books turning into small birds, sage green beige, no text, 4:3",
    primaryTension: "一直在学习，但学习来自焦虑而非内在生长。",
    resourceDescription: "学习意愿与成长渴望仍在。",
    blockedDescription: "学习意愿、知识结构均承压。",
    philosophyLens: ["尼采：若学习只为追赶，自我仍会被焦虑定义。"],
    practices: [
      "每周用一句话总结：这周我真正学到了什么。",
      "列出三项只为竞争而学的习惯，尝试停掉其中一项一周。",
    ],
    matchRules: [],
  },

  // —— 生命层面 ——
  {
    id: "life_practitioner",
    layer: "life",
    title: "有自我表达能力的生命实践者",
    shortSummary:
      "你仍能在生活中保有表达、热情和自我痕迹，生命感有一定流动。",
    longSummary:
      "创造力较高，意义感或自我认同至少一项清晰，生活仍留有自我表达空间。",
    imageKey: "life_practitioner",
    imagePrompt:
      "A person with a small flame in open hands, earth tones, no text, 4:3",
    primaryTension: "生命感仍在流动，表达与热情尚未被完全压缩。",
    resourceDescription: "创造力、意义或自我认同是主要资源。",
    blockedDescription: "生命层面暂未呈现明显双重受阻。",
    philosophyLens: ["尼采：成为你自己——在行动中辨认真正的你。"],
    practices: [
      "列出一样带有你个人痕迹的事物，本周增加一点。",
      "用 10 分钟写下：如果生命只剩一年，我会立刻开始什么。",
    ],
    matchRules: [],
  },
  {
    id: "life_meaning_seeker",
    layer: "life",
    title: "意义追问中的方向寻找者",
    shortSummary:
      "你正在追问生活为何值得，但稳定答案尚未形成。",
    longSummary:
      "意义感维度承压，方向感不稳定，但追问本身说明你在意生命方向。",
    imageKey: "life_meaning_seeker",
    imagePrompt:
      "A thin stream of water in a dry field, earth tones pale blue, no text, 4:3",
    primaryTension: "意义感尚未稳定，方向仍在寻找中。",
    resourceDescription: "意义追问本身是重要的精神资源。",
    blockedDescription: "意义感维度承压。",
    philosophyLens: ["加缪：意义来自你如何承担此刻的生活。"],
    practices: [
      "用 10 分钟写下：如果生命只剩一年，我会立刻停止什么、开始什么。",
      "在独处时问自己：抛开所有角色，此刻的我是谁？",
    ],
    matchRules: [],
  },
  {
    id: "life_repetitive_self_searcher",
    layer: "life",
    title: "重复生活中的自我寻找者",
    shortSummary:
      "重复感与角色感正在压缩你的自我表达，你在寻找「我」的痕迹。",
    longSummary:
      "创造力与自我认同均偏低，日常重复感较强，自我定义易被角色覆盖。",
    imageKey: "life_repetitive_self_searcher",
    imagePrompt:
      "A corridor of doorways one softly lit, beige gray, no text, 4:3",
    primaryTension: "重复感与角色感正在压缩自我表达。",
    resourceDescription: "对重复的觉察是改变的起点。",
    blockedDescription: "创造力、自我认同均承压。",
    philosophyLens: ["尼采：在重复中辨认哪些属于角色，哪些属于真正的你。"],
    practices: [
      "在独处时问自己：抛开所有角色，此刻的我是谁？",
      "列出一样带有你个人痕迹的事物，每周增加一点。",
    ],
    matchRules: [],
  },
  {
    id: "life_vitality_blocked",
    layer: "life",
    title: "生命流动受阻的意义追问者",
    shortSummary:
      "日常生活的热情、创造和意义连接都处在受阻状态。",
    longSummary:
      "创造力与意义感均偏低，生命流动感不足，意义追问与日常热情脱节。",
    imageKey: "life_vitality_blocked",
    imagePrompt:
      "A dry field with one thin stream beginning, earth tones, no text, 4:3",
    primaryTension: "热情、创造与意义连接同时受阻。",
    resourceDescription: "意义追问说明你在意生命方向。",
    blockedDescription: "创造力、意义感均承压。",
    philosophyLens: ["加缪：意义未必来自宏大答案，而来自承担此刻的生活。"],
    practices: [
      "用 10 分钟写下：如果生命只剩一年，我会立刻开始什么。",
      "本周完成一件只需 20 分钟、能带来新的生命反馈的小行动。",
    ],
    matchRules: [],
  },

  // —— 社会层面 ——
  {
    id: "social_bounded_connected",
    layer: "social",
    title: "有边界也有连接能力的人",
    shortSummary:
      "你较能在关系中保持连接，也能保留自己的边界。",
    longSummary:
      "关系建构与爱的能力较好，责任意识未明显承压，社会层面流动较平衡。",
    imageKey: "social_bounded_connected",
    imagePrompt:
      "Two people across a table with open space between, warm neutral, no text, 4:3",
    primaryTension: "连接与边界在社会关系中较为平衡。",
    resourceDescription: "关系建构、爱的能力、责任意识是资源。",
    blockedDescription: "社会层面暂未呈现明显单一受阻。",
    philosophyLens: ["弗洛姆：成熟的爱是给予——边界让给予可持续。"],
    practices: [
      "对一位重要的人表达在乎。",
      "写下你目前真心愿意承担的三条责任。",
    ],
    matchRules: [],
  },
  {
    id: "social_boundary_editor",
    layer: "social",
    title: "关系消耗中的边界整理者",
    shortSummary:
      "你可能在关系中承担过多，边界需要重新整理。",
    longSummary:
      "关系建构维度承压，在关系里投入多、边界不够清晰，容易被消耗。",
    imageKey: "social_boundary_editor",
    imagePrompt:
      "A person drawing a circle on the ground, warm neutral, no text, 4:3",
    primaryTension: "关系投入多，边界不够清晰，容易被消耗。",
    resourceDescription: "你仍在乎关系，愿意投入。",
    blockedDescription: "关系建构维度承压。",
    philosophyLens: [
      "阿伦特：边界让你从「被需要」走向「被看见」。",
    ],
    practices: [
      "练习一次温和而清晰的拒绝。",
      "写下三条责任，标出哪些是真心愿意承担的。",
    ],
    matchRules: [],
  },
  {
    id: "social_responsibility_pressed",
    layer: "social",
    title: "责任承压者",
    shortSummary:
      "责任、义务或角色期待正在明显消耗你的精神空间。",
    longSummary:
      "责任意识维度承压，外部期待与义务感正在压缩精神流动。",
    imageKey: "social_responsibility_pressed",
    imagePrompt:
      "A person beside a stone column holding a thread of light, beige charcoal, no text, 4:3",
    primaryTension: "责任与义务正在明显消耗精神空间。",
    resourceDescription: "责任意识本身说明你在乎他人与承诺。",
    blockedDescription: "责任意识维度承压。",
    philosophyLens: ["康德：道德律令需要边界，否则会变成沉重自责。"],
    practices: [
      "写下三条真心愿意承担的责任，与三条想重新协商的责任。",
      "当面临选择时，先问：如果没有人知道，我仍会这样选吗？",
    ],
    matchRules: [],
  },
  {
    id: "social_blocked_expression",
    layer: "social",
    title: "情感深但表达受阻者",
    shortSummary:
      "你可能有很深的在乎，但表达、修复和处理裂痕的能力受阻。",
    longSummary:
      "爱的能力维度承压，情感并不浅，但表达与修复难以顺畅展开。",
    imageKey: "social_blocked_expression",
    imagePrompt:
      "A person holding a sealed letter to the chest, muted rose gray, no text, 4:3",
    primaryTension: "在乎仍在，但表达与修复能力受阻。",
    resourceDescription: "情感深度与在乎仍在。",
    blockedDescription: "爱的能力维度承压。",
    philosophyLens: ["弗洛姆：表达是成熟之爱的第一步。"],
    practices: [
      "对一位重要的人表达在乎——可以是一条简短的消息。",
      "写下「被爱」和「被需要」对你来说有什么不同。",
    ],
    matchRules: [],
  },
];

export function getLayerPortraitsForLayer(layer: LayerKey): LayerPortrait[] {
  return LAYER_PORTRAITS.filter((p) => p.layer === layer);
}
