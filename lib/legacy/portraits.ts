import type { Portrait } from "../types";

export const PORTRAITS: Portrait[] = [
  {
    id: "principled_burden_bearer",
    title: "原则敏感的责任承压者",
    shortSummary:
      "你对原则、公平和自我一致性较敏感，但现实中的责任、义务和角色期待正在消耗你的精神空间。",
    longSummary:
      "你知道什么是对的，但现实责任让自己很难完全按照内在原则生活。这份画像描述的是：原则感仍在，但承担过多、边界不清的责任正在挤压你的精神流动。",
    imageKey: "principled_burden_bearer",
    imagePrompt:
      "A quiet humanistic editorial illustration of a person standing beside a stone column, holding a thin thread of light between both hands, minimal composition, warm beige and muted charcoal palette, philosophical atmosphere, subtle texture, soft natural light, no text, no logo, refined and contemplative, high-end magazine style, 4:3 aspect ratio",
    primaryTension: "知道什么是对的，但现实责任让自己很难按照内在原则生活。",
    resourceDescription: "道德直觉与内在准则仍是你重要的精神资源。",
    blockedDescription: "责任意识与外部期待可能正在消耗你。",
    philosophyLens: [
      "康德提醒我们：道德律令若只停留在内心，而从未在关系中落实边界，就会变成沉重的自责。",
    ],
    practices: [
      "写下三条你真心愿意承担的责任，与三条你想重新协商的责任。",
      "当面临选择时，先问：如果没有人知道我的决定，我仍会这样选吗？",
    ],
    matchRules: [
      {
        id: "p01_main",
        highDimensions: ["moral_intuition"],
        lowDimensions: ["responsibility"],
        priority: 92,
      },
      {
        id: "p01_tension",
        tensionIds: ["cross_vs_2", "social_1"],
        priority: 88,
      },
    ],
  },
  {
    id: "clear_values_realistic_tension",
    title: "价值清醒的现实拉扯者",
    shortSummary:
      "你并不完全相信外部成功等于人生价值，但现实压力仍会迫使你不断用收入、职位或结果证明自己。",
    longSummary:
      "仍然知道什么值得，但现实收益、工作评价和外部证明持续拉扯自己。你在价值上并非迷失，而是被现实逻辑反复牵引。",
    imageKey: "clear_values_realistic_tension",
    imagePrompt:
      "A minimal humanistic illustration of a person standing between a coin-shaped sun and a small blooming plant, restrained composition, muted gold and warm gray palette, thoughtful and elegant, subtle paper grain, soft shadows, philosophical stillness, no text, no logo, premium editorial style, 4:3 aspect ratio",
    primaryTension: "仍然知道什么值得，但现实收益、工作评价和外部证明持续拉扯自己。",
    resourceDescription: "你对「什么值得」仍有内在判断。",
    blockedDescription: "外部证明仍较多地定义你的价值感。",
    philosophyLens: [
      "马克斯·韦伯区分了价值理性与工具理性——当你感到被收入与职位牵引时，往往是工具逻辑压过了价值逻辑。",
    ],
    practices: [
      "在收入和热爱发生冲突时，写下你真正看重的是什么，哪怕暂时无法完全做到。",
      "选一天，刻意留出 30 分钟做一件「无用但美好」的事。",
    ],
    matchRules: [
      {
        id: "p02_main",
        lowDimensions: ["wealth_view"],
        highDimensions: ["moral_intuition"],
        priority: 90,
      },
      {
        id: "p02_alt",
        lowDimensions: ["wealth_view"],
        highDimensions: ["aesthetic_value"],
        priority: 88,
      },
      {
        id: "p02_tension",
        tensionIds: ["cross_vl_1", "value_1"],
        priority: 85,
      },
    ],
  },
  {
    id: "aesthetic_sensitive_under_pressure",
    title: "质感敏锐但现实承压者",
    shortSummary:
      "你并没有失去对美、闲暇和生活质感的感受力，只是当下的现实安排让这些部分难以展开。",
    longSummary:
      "仍能感受好生活的质地，但现实任务、责任和效率逻辑压缩了它。美感与原则感可能仍在，但生活空间被挤压。",
    imageKey: "aesthetic_sensitive_under_pressure",
    imagePrompt:
      "A serene editorial illustration of a person sitting near a window with a single ceramic cup and a folded paper, warm morning light, minimal interior, muted cream and clay tones, humanistic, quiet, textured, refined, contemplative, no text, no logo, 4:3 aspect ratio",
    primaryTension: "仍能感受好生活的质地，但现实任务、责任和效率逻辑压缩了它。",
    resourceDescription: "审美与生活质感感受仍是你的精神资源。",
    blockedDescription: "现实责任或外部证明正在压缩质感空间。",
    philosophyLens: [
      "亚里士多德认为好生活不仅是快乐，而是按德性去活——质感是德性在日常中的可见形式。",
    ],
    practices: [
      "记录一次最近让你觉得「这就是我想要的生活」的时刻，并追问它与金钱、原则还是美感更相关。",
      "选一天，刻意留出 30 分钟做一件「无用但美好」的事。",
    ],
    matchRules: [
      {
        id: "p03_main",
        highDimensions: ["aesthetic_value"],
        lowDimensions: ["responsibility"],
        priority: 91,
      },
      {
        id: "p03_alt",
        highDimensions: ["aesthetic_value"],
        lowDimensions: ["wealth_view"],
        priority: 89,
      },
      {
        id: "p03_tension",
        tensionIds: ["value_2", "cross_vs_3"],
        priority: 86,
      },
    ],
  },
  {
    id: "information_overload_order_seeker",
    title: "信息过载的秩序寻找者",
    shortSummary:
      "你并不是不思考，而是信息、观点和选择太多，让认知系统持续处在整理不完的状态里。",
    longSummary:
      "接触了很多信息，却很难形成稳定的判断秩序。你需要的是筛选与整合，而不只是更多信息。",
    imageKey: "information_overload_order_seeker",
    imagePrompt:
      "A thoughtful human figure surrounded by floating paper fragments arranged like a loose constellation, minimal editorial illustration, muted blue gray and ivory palette, calm but slightly tense atmosphere, soft grain texture, philosophical, clean composition, no text, no logo, 4:3 aspect ratio",
    primaryTension: "接触了很多信息，却很难形成稳定的判断秩序。",
    resourceDescription: "你对信息保持警觉，仍有整理秩序的渴望。",
    blockedDescription: "认知整合与知识结构仍不稳定。",
    philosophyLens: [
      "康德提醒我们：敢于求知意味着用理性为自己立法，而非被动接受信息投喂。",
    ],
    practices: [
      "每天固定 15 分钟「主动阅读」——只读你主动选择的内容。",
      "当陷入反复思考时，写下「我现在能做的一件最小行动」，然后去做。",
    ],
    matchRules: [
      {
        id: "p04_main",
        lowDimensions: ["knowledge_structure", "cognitive_integration"],
        priority: 93,
      },
      {
        id: "p04_tension",
        tensionIds: ["cognition_1"],
        priority: 88,
      },
    ],
  },
  {
    id: "rational_overload_blocked_action",
    title: "理性过载的行动受阻者",
    shortSummary:
      "你习惯从认知上理解问题，但有些问题无法靠继续分析解决，需要通过小行动获得新的反馈。",
    longSummary:
      "理解很多，但行动出口不足，思考难以转化成生活改变。分析能力强，但生命层面的表达与意义连接仍受阻。",
    imageKey: "rational_overload_blocked_action",
    imagePrompt:
      "A minimalist illustration of a person seated at a desk with a small open door of light in front of them, papers neatly stacked, restrained warm gray palette, quiet philosophical mood, humanistic and refined, subtle texture, no text, no logo, premium editorial style, 4:3 aspect ratio",
    primaryTension: "理解很多，但行动出口不足，思考难以转化成生活改变。",
    resourceDescription: "认知敏感与反思能力仍是资源。",
    blockedDescription: "创造、意义或行动出口仍不足。",
    philosophyLens: [
      "海德格尔说人常被「常人」与日常琐事淹没——有时停下来行动，比继续分析更能找回自己。",
    ],
    practices: [
      "写下一件「知道但做不到」的事，并列出阻碍它的一个最小外部条件。",
      "本周完成一件只需 20 分钟、但能带来新反馈的小行动。",
    ],
    matchRules: [
      {
        id: "p05_main",
        lowDimensions: ["cognitive_integration"],
        lowDimensions: ["creativity"],
        priority: 90,
      },
      {
        id: "p05_alt",
        lowDimensions: ["cognitive_integration"],
        lowDimensions: ["meaning"],
        priority: 88,
      },
      {
        id: "p05_tension",
        tensionIds: ["cross_cl_2", "cognition_2"],
        priority: 85,
      },
    ],
  },
  {
    id: "growth_anxiety_knowledge_collector",
    title: "成长焦虑中的知识囤积者",
    shortSummary:
      "你可能积累了很多知识、课程和方法，但这些内容未必真正转化成稳定的生活秩序。",
    longSummary:
      "一直在学习，但学习更多来自焦虑和追赶，而不是内在生长。知识囤积与成长焦虑相互强化。",
    imageKey: "growth_anxiety_knowledge_collector",
    imagePrompt:
      "A quiet editorial illustration of a person carrying a stack of books that gradually turn into small birds, muted sage green and beige palette, humanistic, refined, minimal, soft light, subtle grain, contemplative, no text, no logo, 4:3 aspect ratio",
    primaryTension: "一直在学习，但学习更多来自焦虑和追赶，而不是内在生长。",
    resourceDescription: "学习意愿与成长渴望仍在。",
    blockedDescription: "知识难以内化，焦虑驱动明显。",
    philosophyLens: [
      "尼采的「成为你自己」不是口号——若学习只为追赶，自我仍会被焦虑定义。",
    ],
    practices: [
      "每周用一句话总结：这周我真正学到了什么，而不只是「知道了什么」。",
      "列出三项只为竞争而学的习惯，尝试停掉其中一项一周。",
    ],
    matchRules: [
      {
        id: "p06_main",
        lowDimensions: ["learning_willingness", "knowledge_structure"],
        priority: 92,
      },
      {
        id: "p06_tension",
        tensionIds: ["cognition_3"],
        priority: 86,
      },
    ],
  },
  {
    id: "blocked_vitality_meaning_seeker",
    title: "生命流动受阻的意义追问者",
    shortSummary:
      "你不是没有感受力，而是当前生活过于重复，属于自己的表达和意义连接被压缩了。",
    longSummary:
      "你在追问意义，但日常生活中的热情、创造和流动感不足。重复感与意义模糊同时存在。",
    imageKey: "blocked_vitality_meaning_seeker",
    imagePrompt:
      "A poetic minimal illustration of a person standing in a dry field where one thin stream of water begins to flow, muted earth tones and pale blue, humanistic, contemplative, refined, soft natural light, subtle texture, no text, no logo, 4:3 aspect ratio",
    primaryTension: "你在追问意义，但日常生活中的热情、创造和流动感不足。",
    resourceDescription: "意义追问本身说明你在意生命方向。",
    blockedDescription: "创造力与意义感仍受阻。",
    philosophyLens: [
      "加缪在《西西弗斯神话》中写道：意义未必来自宏大答案，而来自你如何承担此刻的生活。",
    ],
    practices: [
      "用 10 分钟写下：如果生命只剩一年，我会立刻停止什么、会立刻开始什么。",
      "列出一样带有你个人痕迹的事物，本周增加一点。",
    ],
    matchRules: [
      {
        id: "p07_main",
        lowDimensions: ["creativity", "meaning"],
        priority: 94,
      },
      {
        id: "p07_tension",
        tensionIds: ["life_1", "cross_cl_1"],
        priority: 88,
      },
    ],
  },
  {
    id: "repetitive_life_self_searcher",
    title: "重复生活中的自我寻找者",
    shortSummary:
      "你可能已经完成了很多该完成的事，但仍会问：这些事情里，有多少真正带有我的痕迹？",
    longSummary:
      "日常重复感较强，且自我定义容易被角色、身份和外部安排覆盖。你在寻找「我」的痕迹。",
    imageKey: "repetitive_life_self_searcher",
    imagePrompt:
      "A refined editorial illustration of a person walking through a corridor of identical doorways, one doorway softly lit, muted beige and gray palette, minimal composition, philosophical atmosphere, humanistic, subtle paper texture, no text, no logo, 4:3 aspect ratio",
    primaryTension: "日常重复感较强，且自我定义容易被角色、身份和外部安排覆盖。",
    resourceDescription: "对重复的觉察本身是改变的起点。",
    blockedDescription: "自我认同与创造表达仍不足。",
    philosophyLens: [
      "尼采的「成为你自己」——在重复中辨认哪些属于角色，哪些属于真正的你。",
    ],
    practices: [
      "在独处时问自己：抛开所有角色，此刻的我是谁？",
      "列出一样带有你个人痕迹的事物，每周增加一点。",
    ],
    matchRules: [
      {
        id: "p08_main",
        lowDimensions: ["creativity", "self_identity"],
        priority: 93,
      },
      {
        id: "p08_tension",
        tensionIds: ["life_3"],
        priority: 87,
      },
    ],
  },
  {
    id: "meaning_identity_coordinate_seeker",
    title: "意义与自我之间的坐标寻找者",
    shortSummary:
      "你可能不是完全没有目标，而是目标与自我定义之间的连接还没有重新建立起来。",
    longSummary:
      "方向感不稳定，同时对「我是谁、我要什么」的回答也不够清晰。意义与自我两条线都在寻找坐标。",
    imageKey: "meaning_identity_coordinate_seeker",
    imagePrompt:
      "A minimal humanistic illustration of a person looking at a small hand-drawn map under soft light, sparse room, muted sand and ink palette, refined philosophical mood, quiet, textured, no text, no logo, 4:3 aspect ratio",
    primaryTension: "方向感不稳定，同时对「我是谁、我要什么」的回答也不够清晰。",
    resourceDescription: "你仍在主动寻找意义与自我。",
    blockedDescription: "意义感与自我认同仍不稳定。",
    philosophyLens: [
      "加缪与尼采都提醒我们：意义与自我不是一次回答，而是持续辨认的过程。",
    ],
    practices: [
      "用 10 分钟写下：如果不需要向任何人证明自己，我想做什么。",
      "在重要关系里，写下：我是谁、要什么、不能接受什么。",
    ],
    matchRules: [
      {
        id: "p09_main",
        lowDimensions: ["meaning", "self_identity"],
        priority: 94,
      },
      {
        id: "p09_tension",
        tensionIds: ["life_2", "cross_cl_3"],
        priority: 88,
      },
    ],
  },
  {
    id: "relationship_exhaustion_boundary_editor",
    title: "关系消耗中的边界整理者",
    shortSummary:
      "你可能不是不在乎关系，而是在关系里承担了太多未被说清的期待和义务。",
    longSummary:
      "在关系和责任中投入很多，但边界不够清晰，容易被消耗。你在学习重新整理关系中的位置。",
    imageKey: "relationship_exhaustion_boundary_editor",
    imagePrompt:
      "A calm editorial illustration of a person gently drawing a circle on the ground with a thin line, another faint figure outside the circle, warm neutral palette, humanistic, minimal, dignified, soft light, subtle texture, no text, no logo, 4:3 aspect ratio",
    primaryTension: "在关系和责任中投入很多，但边界不够清晰，容易被消耗。",
    resourceDescription: "你仍在乎关系，愿意投入。",
    blockedDescription: "边界与责任压力需要重新整理。",
    philosophyLens: [
      "阿伦特区分劳动、工作与行动——关系中的边界，让你有机会从「被需要」走向「被看见」。",
    ],
    practices: [
      "练习一次温和而清晰的拒绝：「我现在无法承担这件事，但谢谢你想到我。」",
      "写下你目前的三条责任，标出哪些是真心愿意承担的。",
    ],
    matchRules: [
      {
        id: "p10_main",
        lowDimensions: ["relationship_building", "responsibility"],
        priority: 93,
      },
      {
        id: "p10_tension",
        tensionIds: ["social_1", "cross_sl_2"],
        priority: 88,
      },
    ],
  },
  {
    id: "deep_feeling_blocked_expression",
    title: "情感深但表达受阻者",
    shortSummary:
      "你可能有很深的在乎，只是这些感受不总能顺利说出口，也不总能转化成真实连接。",
    longSummary:
      "情感并不浅，但表达、修复和处理裂痕的能力受阻。在乎与表达之间存在断层。",
    imageKey: "deep_feeling_blocked_expression",
    imagePrompt:
      "A delicate humanistic illustration of a person holding a sealed letter close to the chest, soft muted rose and gray palette, minimal composition, quiet emotional depth, subtle paper texture, warm diffuse light, no text, no logo, 4:3 aspect ratio",
    primaryTension: "情感并不浅，但表达、修复和处理裂痕的能力受阻。",
    resourceDescription: "情感深度与在乎仍在。",
    blockedDescription: "表达与修复能力仍受阻。",
    philosophyLens: [
      "弗洛姆在《爱的艺术》中写道：成熟的爱是给予，而非索取——表达是给予的第一步。",
    ],
    practices: [
      "对一位重要的人表达在乎——可以是一条简短的消息。",
      "写下「被爱」和「被需要」对你来说有什么不同。",
    ],
    matchRules: [
      {
        id: "p11_main",
        lowDimensions: ["love_capacity"],
        lowDimensions: ["relationship_building"],
        priority: 91,
      },
      {
        id: "p11_alt",
        lowDimensions: ["love_capacity", "responsibility"],
        priority: 87,
      },
      {
        id: "p11_tension",
        tensionIds: ["social_2", "social_3"],
        priority: 85,
      },
    ],
  },
  {
    id: "clear_self_under_real_pressure",
    title: "自我清晰但现实承压者",
    shortSummary:
      "你并非不知道自己要什么，只是当下的现实结构让你很难持续按照这个自我感生活。",
    longSummary:
      "你对自己是谁有一定清晰度，但现实责任和外部证明仍在压缩自我空间。自我感与现实结构之间存在张力。",
    imageKey: "clear_self_under_real_pressure",
    imagePrompt:
      "A refined editorial illustration of a person holding a small mirror reflecting a calm horizon, muted blue gray and cream palette, humanistic, minimal, philosophical, soft light, subtle grain texture, no text, no logo, 4:3 aspect ratio",
    primaryTension: "你对自己是谁有一定清晰度，但现实责任和外部证明仍在压缩自我空间。",
    resourceDescription: "自我认同相对清晰。",
    blockedDescription: "现实责任或外部证明仍在施压。",
    philosophyLens: [
      "尼采的「成为你自己」——清晰只是开始，持续按自我感生活才是实践。",
    ],
    practices: [
      "在重要关系里，写下：我是谁、要什么、不能接受什么。",
      "写下三条你真心愿意承担的责任，与三条你想重新协商的责任。",
    ],
    matchRules: [
      {
        id: "p12_main",
        highDimensions: ["self_identity"],
        lowDimensions: ["responsibility"],
        priority: 90,
      },
      {
        id: "p12_alt",
        highDimensions: ["self_identity"],
        lowDimensions: ["wealth_view"],
        priority: 88,
      },
    ],
  },
  {
    id: "deep_connection_boundary_needed",
    title: "情感深但边界待整理者",
    shortSummary:
      "你有情感深度和连接愿望，但需要让关系更清楚地容纳自我边界，而不是只依靠付出维系。",
    longSummary:
      "有连接能力，也能感受爱，但关系边界仍然容易模糊。情感深与边界清晰可以并存。",
    imageKey: "deep_connection_boundary_needed",
    imagePrompt:
      "A humanistic illustration of two figures connected by a soft thread of light, each standing in their own small circle, muted warm gray and amber palette, minimal, refined, emotional but restrained, subtle texture, no text, no logo, 4:3 aspect ratio",
    primaryTension: "有连接能力，也能感受爱，但关系边界仍然容易模糊。",
    resourceDescription: "爱的能力与情感深度是资源。",
    blockedDescription: "关系边界仍需整理。",
    philosophyLens: [
      "弗洛姆：成熟的爱是给予——边界让给予可持续，而非耗尽自己。",
    ],
    practices: [
      "对一位重要的人表达在乎——可以是一条简短的消息。",
      "练习一次温和而清晰的拒绝。",
    ],
    matchRules: [
      {
        id: "p13_main",
        highDimensions: ["love_capacity"],
        lowDimensions: ["relationship_building"],
        priority: 89,
      },
      {
        id: "p13_tension",
        tensionIds: ["cross_cs_2"],
        priority: 86,
      },
    ],
  },
  {
    id: "clear_analysis_meaning_seeker",
    title: "清醒分析中的意义追问者",
    shortSummary:
      "你能分析问题，也能识别观点质量，但理性清晰并不自动带来意义清晰。",
    longSummary:
      "判断框架较强，但生命意义的答案仍然不稳定。认知清晰与意义清晰需要分开看见。",
    imageKey: "clear_analysis_meaning_seeker",
    imagePrompt:
      "A minimal editorial illustration of a person observing a small constellation through a simple frame, muted navy, ivory, and warm gray palette, contemplative, intellectual, humanistic, refined texture, no text, no logo, 4:3 aspect ratio",
    primaryTension: "判断框架较强，但生命意义的答案仍然不稳定。",
    resourceDescription: "知识结构与分析能力是资源。",
    blockedDescription: "意义感仍不稳定。",
    philosophyLens: [
      "康德：理性可以立法，但意义往往来自你如何承担具体的生活，而非分析本身。",
    ],
    practices: [
      "用 10 分钟写下：如果生命只剩一年，我会立刻停止什么、会立刻开始什么。",
      "每天固定 15 分钟主动阅读，建构自己的判断标准。",
    ],
    matchRules: [
      {
        id: "p14_main",
        highDimensions: ["knowledge_structure"],
        lowDimensions: ["meaning"],
        priority: 91,
      },
      {
        id: "p14_tension",
        tensionIds: ["cross_cl_2", "cross_vl_2"],
        priority: 87,
      },
    ],
  },
  {
    id: "principled_aesthetic_sensitive",
    title: "原则与质感都敏锐的人",
    shortSummary:
      "你在原则与生活质感上都有较强感受力，这使你更看重生活是否值得、是否正当、是否有内在品质。",
    longSummary:
      "对对错和好生活都敏感，因此不容易被单一成功标准满足。原则与美感共同塑造你的价值坐标。",
    imageKey: "principled_aesthetic_sensitive",
    imagePrompt:
      "A quiet high-end editorial illustration of a person arranging a small stone and a flower on a simple table, balanced composition, muted cream, charcoal, and soft green palette, philosophical, humanistic, minimal, subtle paper grain, no text, no logo, 4:3 aspect ratio",
    primaryTension: "对对错和好生活都敏感，因此不容易被单一成功标准满足。",
    resourceDescription: "道德直觉与审美价值均较敏锐。",
    blockedDescription: "暂无显著单一受阻维度。",
    philosophyLens: [
      "亚里士多德：德性不仅关乎对错，也关乎生活是否有质地、有闲暇、有非功利的美。",
    ],
    practices: [
      "记录一次「这就是我想要的生活」的时刻。",
      "当面临选择时，先问：如果没有人知道我的决定，我仍会这样选吗？",
    ],
    matchRules: [
      {
        id: "p15_main",
        highDimensions: ["moral_intuition", "aesthetic_value"],
        requiredCompletedLayers: ["value"],
        priority: 88,
      },
      {
        id: "p15_full",
        highDimensions: ["moral_intuition", "aesthetic_value"],
        requiredCompletedLayers: ["value", "cognition", "life", "social"],
        priority: 75,
      },
    ],
  },
  {
    id: "bounded_connected_person",
    title: "有边界也有连接能力的人",
    shortSummary:
      "你有一定的关系成熟度：既能在乎别人，也能保留自己；既能承担责任，也不完全被责任吞没。",
    longSummary:
      "能够在关系中保持连接，也较能看见自己的位置和边界。社会层面的流动与边界较为平衡。",
    imageKey: "bounded_connected_person",
    imagePrompt:
      "A serene humanistic illustration of two people sitting across from each other with a small table and open space between them, warm neutral palette, minimal composition, mature emotional tone, soft natural light, subtle texture, no text, no logo, 4:3 aspect ratio",
    primaryTension: "能够在关系中保持连接，也较能看见自己的位置和边界。",
    resourceDescription: "关系建构、责任意识与爱的能力均较好。",
    blockedDescription: "暂无显著单一受阻维度。",
    philosophyLens: [
      "弗洛姆：成熟的爱是给予——你正在实践一种有边界也有深度的连接。",
    ],
    practices: [
      "对一位重要的人表达在乎。",
      "写下你目前真心愿意承担的三条责任。",
    ],
    matchRules: [
      {
        id: "p16_main",
        highDimensions: [
          "relationship_building",
          "love_capacity",
          "responsibility",
        ],
        requiredCompletedLayers: ["social"],
        priority: 80,
      },
      {
        id: "p16_full",
        highDimensions: ["relationship_building", "love_capacity"],
        requiredCompletedLayers: ["value", "cognition", "life", "social"],
        priority: 70,
      },
    ],
  },
];

export function getPortraitById(id: string): Portrait | undefined {
  return PORTRAITS.find((p) => p.id === id);
}
