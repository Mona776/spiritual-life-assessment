/**
 * 从现有 lib/*.ts 导出 data/csv（首次迁移 / 同步用）
 * 运行: npx tsx scripts/export-content.ts
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { writeCsv } from "./csv-utils.mjs";
const SITE_NAME = "望江哲学疗愈";
const ASSESSMENT_NAME = "精神生活质量检测";
const ASSESSMENT_TAGLINE =
  "一份关于价值、认知、生命与社会关系的自我理解工具";
import { TEST_MODULES, LAYER_ORDER } from "../lib/legacy/modules";
import { DIMENSION_META, LAYER_SUMMARIES } from "../lib/legacy/dimensionMeta";
import { QUESTIONS } from "../lib/legacy/questions";
import { LAYER_PORTRAITS } from "../lib/legacy/layerPortraits";
import { PORTRAITS } from "../lib/legacy/portraits";
const PROFILE_SUMMARY =
  "这份报告不是为了判断你是否「正常」，也不是为了给你的精神生活打分。它试图描述你当前在价值判断、认知方式、生命感受与社会关系中的倾向结构，帮助你看见自己正在被什么牵引、被什么消耗，以及可能从哪里重新获得流动感。";

const PHILOSOPHY_BY_LAYER: Record<LayerKey, string[]> = {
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

const PRACTICES_BY_LAYER: Record<LayerKey, string[]> = {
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
function buildPortraitImagePaths(
  portraitIds: string[],
  layerIds: string[]
): Record<string, string> {
  const keys = [...new Set([...portraitIds, ...layerIds])];
  return Object.fromEntries(
    keys.map((k) => [k, `/portraits/${k}.svg`])
  );
}
import type { LayerKey } from "../lib/types";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CSV_DIR = path.join(__dirname, "..", "data", "csv");

/** 单层画像匹配规则（与 portraitMatcher 逻辑一致） */
const LAYER_PORTRAIT_RULES = [
  { portrait_id: "value_principled_guardian", priority: 92, high_dimensions: "moral_intuition", exclude_low_dimensions: "wealth_view|aesthetic_value" },
  { portrait_id: "value_external_proof_seeker", priority: 90, low_dimensions: "wealth_view", exclude_low_dimensions: "aesthetic_value" },
  { portrait_id: "value_aesthetic_thinning", priority: 90, low_dimensions: "aesthetic_value", exclude_low_dimensions: "wealth_view" },
  { portrait_id: "value_coordinate_rebuilder", priority: 95, min_low_count: "2", require_no_high: "true" },
  { portrait_id: "cognition_clear_thinker", priority: 92, high_dimensions: "cognitive_integration|knowledge_structure" },
  { portrait_id: "cognition_order_seeker", priority: 93, low_dimensions: "knowledge_structure|cognitive_integration" },
  { portrait_id: "cognition_overthinking_blocked", priority: 88, low_dimensions: "cognitive_integration", exclude_high_dimensions: "knowledge_structure|learning_willingness" },
  { portrait_id: "cognition_anxious_learner", priority: 91, low_dimensions: "learning_willingness|knowledge_structure" },
  { portrait_id: "life_practitioner", priority: 92, high_dimensions: "creativity", high_dimensions_any: "meaning|self_identity" },
  { portrait_id: "life_meaning_seeker", priority: 88, low_dimensions: "meaning", exclude_low_dimensions: "creativity" },
  { portrait_id: "life_repetitive_self_searcher", priority: 93, low_dimensions: "creativity|self_identity" },
  { portrait_id: "life_vitality_blocked", priority: 94, low_dimensions: "creativity|meaning" },
  { portrait_id: "social_bounded_connected", priority: 92, high_dimensions: "relationship_building|love_capacity", exclude_low_dimensions: "responsibility" },
  { portrait_id: "social_boundary_editor", priority: 91, low_dimensions: "relationship_building" },
  { portrait_id: "social_responsibility_pressed", priority: 90, low_dimensions: "responsibility" },
  { portrait_id: "social_blocked_expression", priority: 88, low_dimensions: "love_capacity" },
];

/** 张力规则（声明式，替代 reportRules 中的 match 函数） */
const TENSION_RULES: Array<Record<string, string>> = [
  // value single
  { id: "value_1", scope: "single", layer_scope: "value", title: "价值标准强，但现实生存逻辑带来冲突", description: "你的原则感较为清晰，但财富观念仍较多被外部证明牵引，内在价值与现实生存逻辑之间存在张力。", priority: "5", required_layers: "value", related_dimensions: "moral_intuition|wealth_view", related_layers: "value", high_dimensions: "moral_intuition", low_dimensions: "wealth_view" },
  { id: "value_2", scope: "single", layer_scope: "value", title: "原则仍在，但生活质感被压缩", description: "你仍保有较强的原则感，但审美与生活质感感受相对稀薄，好生活的想象有时被现实挤到边缘。", priority: "5", required_layers: "value", related_dimensions: "moral_intuition|aesthetic_value", related_layers: "value", high_dimensions: "moral_intuition", low_dimensions: "aesthetic_value" },
  { id: "value_3", scope: "single", layer_scope: "value", title: "外部证明增强，生活质感变薄", description: "收入与成就仍较多定义你的价值感，同时生活中的美感与闲暇感受不足，功利逻辑压缩了质感空间。", priority: "5", required_layers: "value", related_dimensions: "wealth_view|aesthetic_value", related_layers: "value", low_dimensions: "wealth_view|aesthetic_value" },
  { id: "value_4", scope: "single", layer_scope: "value", title: "正在重新寻找价值坐标", description: "你在价值层面的多个维度都显示出调整期的特征，或许正在重新辨认什么值得、什么正确。", priority: "3", required_layers: "value", related_dimensions: "moral_intuition|wealth_view|aesthetic_value", related_layers: "value", low_dimensions: "moral_intuition|wealth_view|aesthetic_value" },
  { id: "value_5", scope: "single", layer_scope: "value", title: "原则、价值与生活质感较为一致", description: "你在道德直觉、财富观念与审美价值上呈现出相对一致的倾向，内在价值坐标较为稳定。", priority: "2", required_layers: "value", related_dimensions: "moral_intuition|wealth_view|aesthetic_value", related_layers: "value", high_dimensions: "moral_intuition|wealth_view|aesthetic_value" },
  // cognition single
  { id: "cognition_1", scope: "single", layer_scope: "cognition", title: "信息很多，但认知秩序不足", description: "你较多地被反复思考困住，同时缺乏稳定的认知框架，信息丰富却难以转化为清晰判断。", priority: "5", required_layers: "cognition", related_dimensions: "cognitive_integration|knowledge_structure", related_layers: "cognition", low_dimensions: "cognitive_integration|knowledge_structure" },
  { id: "cognition_2", scope: "single", layer_scope: "cognition", title: "懂很多，却仍被焦虑困住", description: "思考与信息消耗较多，学习动力仍被焦虑驱动，「知道」与「做到」之间的落差持续存在。", priority: "5", required_layers: "cognition", related_dimensions: "cognitive_integration|learning_willingness", related_layers: "cognition", low_dimensions: "cognitive_integration|learning_willingness" },
  { id: "cognition_3", scope: "single", layer_scope: "cognition", title: "成长被焦虑驱动，知识难以内化", description: "你仍在学习，但动力多来自怕被落下，知识结构也难以稳定沉淀为可用的判断框架。", priority: "5", required_layers: "cognition", related_dimensions: "learning_willingness|knowledge_structure", related_layers: "cognition", low_dimensions: "learning_willingness|knowledge_structure" },
  { id: "cognition_4", scope: "single", layer_scope: "cognition", title: "思考、学习与信息都处在高消耗状态", description: "认知层面的多个维度都显示出高消耗特征，思考、学习与信息处理同时带来压力。", priority: "3", required_layers: "cognition", related_dimensions: "cognitive_integration|learning_willingness|knowledge_structure", related_layers: "cognition", low_dimensions: "cognitive_integration|learning_willingness|knowledge_structure" },
  { id: "cognition_5", scope: "single", layer_scope: "cognition", title: "有判断框架的清醒思考者", description: "你能在思考中保持整合，学习由内驱动，并能主动建构认知框架，是较为清醒的认知状态。", priority: "2", required_layers: "cognition", related_dimensions: "cognitive_integration|learning_willingness|knowledge_structure", related_layers: "cognition", high_dimensions: "cognitive_integration|learning_willingness|knowledge_structure" },
  // life single
  { id: "life_1", scope: "single", layer_scope: "life", title: "重复感强，生命流动不足", description: "创造与表达出口不足，意义感也较难稳定连接，日常生活较多停留在重复与惯性中。", priority: "5", required_layers: "life", related_dimensions: "creativity|meaning", related_layers: "life", low_dimensions: "creativity|meaning" },
  { id: "life_2", scope: "single", layer_scope: "life", title: "方向不清，且自我定义不稳", description: "意义感模糊的同时，自我认同也不够稳定，你或许仍在辨认自己想成为谁。", priority: "5", required_layers: "life", related_dimensions: "meaning|self_identity", related_layers: "life", low_dimensions: "meaning|self_identity" },
  { id: "life_3", scope: "single", layer_scope: "life", title: "表达出口不足，自我感被压缩", description: "自我表达与创造较少，自我认同也受角色束缚，你的生命感在表达层面受到压缩。", priority: "5", required_layers: "life", related_dimensions: "creativity|self_identity", related_layers: "life", low_dimensions: "creativity|self_identity" },
  { id: "life_4", scope: "single", layer_scope: "life", title: "正在从惯性中醒来", description: "生命层面的多个维度都显示出调整特征，你或许正在从生存惯性中重新寻找自己的位置。", priority: "3", required_layers: "life", related_dimensions: "creativity|meaning|self_identity", related_layers: "life", low_dimensions: "creativity|meaning|self_identity" },
  { id: "life_5", scope: "single", layer_scope: "life", title: "有自我表达能力的生命实践者", description: "你仍能创造与表达，意义感相对清晰，自我认同也较稳定，生命感在多个维度上流动。", priority: "2", required_layers: "life", related_dimensions: "creativity|meaning|self_identity", related_layers: "life", high_dimensions: "creativity|meaning|self_identity" },
  // social single
  { id: "social_1", scope: "single", layer_scope: "social", title: "高消耗关系中的责任承担者", description: "你在关系中较难守住边界，同时责任感多与压力相连，付出多却常感到被掏空。", priority: "5", required_layers: "social", related_dimensions: "relationship_building|responsibility", related_layers: "social", low_dimensions: "relationship_building|responsibility" },
  { id: "social_2", scope: "single", layer_scope: "social", title: "付出很多，但情感流动不足", description: "你承担了许多责任，但情感表达与修复仍受阻，在乎却难以顺畅流动。", priority: "5", required_layers: "social", related_dimensions: "responsibility|love_capacity", related_layers: "social", low_dimensions: "responsibility|love_capacity" },
  { id: "social_3", scope: "single", layer_scope: "social", title: "渴望连接，但表达与修复受阻", description: "你仍渴望真实连接，但边界模糊、情感也难以表达与修复，关系中的流动感不足。", priority: "5", required_layers: "social", related_dimensions: "relationship_building|love_capacity", related_layers: "social", low_dimensions: "relationship_building|love_capacity" },
  { id: "social_4", scope: "single", layer_scope: "social", title: "正在整理关系、责任与爱的边界", description: "社会层面的多个维度都显示出整理期的特征，你或许正在重新辨认关系中的位置与边界。", priority: "3", required_layers: "social", related_dimensions: "relationship_building|responsibility|love_capacity", related_layers: "social", low_dimensions: "relationship_building|responsibility|love_capacity" },
  { id: "social_5", scope: "single", layer_scope: "social", title: "有边界也有连接能力的人", description: "你能在关系中保持边界，自愿承担责任，情感也能流动，连接与自我保护较为平衡。", priority: "2", required_layers: "social", related_dimensions: "relationship_building|responsibility|love_capacity", related_layers: "social", high_dimensions: "relationship_building|responsibility|love_capacity" },
  // cross
  { id: "cross_vl_1", scope: "cross", title: "知道什么值得，但难以真实地活着", description: "价值判断相对清晰，但生命层面的创造、意义与自我认同仍受阻，「值得」与「活着」之间存在落差。", priority: "10", required_layers: "value|life", related_layers: "value|life", high_layers: "value", low_layers: "life" },
  { id: "cross_vl_2", scope: "cross", title: "原则清晰，但意义连接不足", description: "你对原则与公平较敏感，但意义感仍模糊，道德清晰尚未完全转化为生命的意义连接。", priority: "9", required_layers: "value|life", related_dimensions: "moral_intuition|meaning", related_layers: "value|life", high_dimensions: "moral_intuition", low_dimensions: "meaning" },
  { id: "cross_vl_3", scope: "cross", title: "生活质感和自我表达同时受阻", description: "审美与生活质感感受稀薄的同时，创造与表达出口也不足，好生活与自我痕迹都难以留下。", priority: "8", required_layers: "value|life", related_dimensions: "aesthetic_value|creativity", related_layers: "value|life", low_dimensions: "aesthetic_value|creativity" },
  { id: "cross_cl_1", scope: "cross", title: "想得很多，但意义不清", description: "反复思考消耗较多，意义感却难以稳定，认知活跃与生命方向之间形成张力。", priority: "9", required_layers: "cognition|life", related_dimensions: "cognitive_integration|meaning", related_layers: "cognition|life", low_dimensions: "cognitive_integration|meaning" },
  { id: "cross_cl_2", scope: "cross", title: "判断框架较强，但表达出口不足", description: "你有较好的认知框架与判断标准，但创造与自我表达仍受阻，「看清」尚未充分转化为「活出」。", priority: "7", required_layers: "cognition|life", related_dimensions: "knowledge_structure|creativity", related_layers: "cognition|life", high_dimensions: "knowledge_structure", low_dimensions: "creativity" },
  { id: "cross_cl_3", scope: "cross", title: "一直成长，却不确定自己想成为谁", description: "学习动力仍被焦虑驱动，自我认同也不够稳定，成长忙碌却方向感不足。", priority: "8", required_layers: "cognition|life", related_dimensions: "learning_willingness|self_identity", related_layers: "cognition|life", low_dimensions: "learning_willingness|self_identity" },
  { id: "cross_sl_1", scope: "cross", title: "责任压缩了自我表达", description: "责任感多与压力相连，同时创造与表达出口不足，责任承担挤占了自我表达的空间。", priority: "9", required_layers: "social|life", related_dimensions: "responsibility|creativity", related_layers: "social|life", low_dimensions: "responsibility|creativity" },
  { id: "cross_sl_2", scope: "cross", title: "在关系里失去自我边界", description: "关系边界模糊的同时，自我认同也不稳定，你或许在连接中较难保持自己的位置。", priority: "10", required_layers: "social|life", related_dimensions: "relationship_building|self_identity", related_layers: "social|life", low_dimensions: "relationship_building|self_identity" },
  { id: "cross_sl_3", scope: "cross", title: "渴望连接，但生命感变弱", description: "情感表达受阻的同时，意义感也模糊，关系中的渴望与生命的流动感同时减弱。", priority: "8", required_layers: "social|life", related_dimensions: "love_capacity|meaning", related_layers: "social|life", low_dimensions: "love_capacity|meaning" },
  { id: "cross_vs_1", scope: "cross", title: "原则感强，但关系边界难处理", description: "你对原则与公平较敏感，但在关系中仍较难守住边界，道德清晰与关系实践之间存在落差。", priority: "9", required_layers: "value|social", related_dimensions: "moral_intuition|relationship_building", related_layers: "value|social", high_dimensions: "moral_intuition", low_dimensions: "relationship_building" },
  { id: "cross_vs_2", scope: "cross", title: "外部证明和责任压力同时牵引你", description: "财富观念仍被外部证明牵引，责任感也与压力紧密相连，现实压力从价值与社会两侧同时作用。", priority: "8", required_layers: "value|social", related_dimensions: "wealth_view|responsibility", related_layers: "value|social", low_dimensions: "wealth_view|responsibility" },
  { id: "cross_vs_3", scope: "cross", title: "你仍能感受好生活，但现实责任压缩了它", description: "你仍保有审美与生活质感，但责任压力较大，好生活的感受被现实承担所压缩。", priority: "7", required_layers: "value|social", related_dimensions: "aesthetic_value|responsibility", related_layers: "value|social", high_dimensions: "aesthetic_value", low_dimensions: "responsibility" },
  { id: "cross_cs_1", scope: "cross", title: "想得很多，也很难在关系中表达边界", description: "反复思考消耗较多，关系边界也模糊，认知活跃与关系中的自我保护同时受阻。", priority: "9", required_layers: "cognition|social", related_dimensions: "cognitive_integration|relationship_building", related_layers: "cognition|social", low_dimensions: "cognitive_integration|relationship_building" },
  { id: "cross_cs_2", scope: "cross", title: "理解能力强，但情感表达受阻", description: "你有较好的认知框架与判断能力，但情感表达与修复仍困难，理解与感受之间存在断层。", priority: "8", required_layers: "cognition|social", related_dimensions: "knowledge_structure|love_capacity", related_layers: "cognition|social", high_dimensions: "knowledge_structure", low_dimensions: "love_capacity" },
  { id: "cross_cs_3", scope: "cross", title: "成长焦虑与责任压力相互强化", description: "学习仍被焦虑驱动，责任也多与压力相连，成长与承担两条线同时带来消耗。", priority: "8", required_layers: "cognition|social", related_dimensions: "learning_willingness|responsibility", related_layers: "cognition|social", low_dimensions: "learning_willingness|responsibility" },
];

const LAYER_SUFFIX: Record<LayerKey, string> = {
  value: "价值寻找者",
  cognition: "秩序寻找者",
  life: "意义追问者",
  social: "边界整理者",
};

const FULL_SUFFIX = [
  "精神生活探索者",
  "内在结构整理者",
  "生命流动追问者",
  "关系与价值承压者",
  "清醒中的成长者",
];

function main() {
  fs.mkdirSync(CSV_DIR, { recursive: true });

  writeCsv(path.join(CSV_DIR, "brand.csv"), ["site_name", "assessment_name", "assessment_tagline", "profile_summary"], [
    { site_name: SITE_NAME, assessment_name: ASSESSMENT_NAME, assessment_tagline: ASSESSMENT_TAGLINE, profile_summary: PROFILE_SUMMARY },
  ]);

  writeCsv(
    path.join(CSV_DIR, "layers.csv"),
    ["key", "title", "subtitle", "description", "estimated_minutes", "dimensions", "summary", "portrait_suffix"],
    TEST_MODULES.map((m) => ({
      key: m.layer,
      title: m.title,
      subtitle: m.subtitle,
      description: m.description,
      estimated_minutes: String(m.estimatedMinutes),
      dimensions: m.dimensions.join("|"),
      summary: LAYER_SUMMARIES[m.layer],
      portrait_suffix: LAYER_SUFFIX[m.layer],
    }))
  );

  writeCsv(
    path.join(CSV_DIR, "dimensions.csv"),
    ["key", "label", "layer", "left_label", "right_label", "high_trait", "low_trait", "interp_strong", "interp_clear", "interp_moderate", "interp_blocked", "interp_severely_blocked"],
    Object.values(DIMENSION_META).map((d) => ({
      key: d.key,
      label: d.label,
      layer: d.layer,
      left_label: d.leftLabel,
      right_label: d.rightLabel,
      high_trait: d.highTrait,
      low_trait: d.lowTrait,
      interp_strong: d.interpretations.strong,
      interp_clear: d.interpretations.clear,
      interp_moderate: d.interpretations.moderate,
      interp_blocked: d.interpretations.blocked,
      interp_severely_blocked: d.interpretations.severely_blocked,
    }))
  );

  writeCsv(
    path.join(CSV_DIR, "questions.csv"),
    ["id", "index", "layer", "dimension", "text", "reverse", "safety_flag"],
    QUESTIONS.map((q) => ({
      id: q.id,
      index: String(q.index),
      layer: q.layer,
      dimension: q.dimension,
      text: q.text,
      reverse: String(q.reverse),
      safety_flag: String(!!q.safetyFlag),
    }))
  );

  writeCsv(
    path.join(CSV_DIR, "layer_portraits.csv"),
    ["id", "layer", "title", "short_summary", "long_summary", "image_key", "image_prompt", "primary_tension", "resource_description", "blocked_description", "philosophy_1", "philosophy_2", "practice_1", "practice_2", "practice_3"],
    LAYER_PORTRAITS.map((p) => ({
      id: p.id,
      layer: p.layer,
      title: p.title,
      short_summary: p.shortSummary,
      long_summary: p.longSummary,
      image_key: p.imageKey,
      image_prompt: p.imagePrompt,
      primary_tension: p.primaryTension,
      resource_description: p.resourceDescription,
      blocked_description: p.blockedDescription,
      philosophy_1: p.philosophyLens[0] ?? "",
      philosophy_2: p.philosophyLens[1] ?? "",
      practice_1: p.practices[0] ?? "",
      practice_2: p.practices[1] ?? "",
      practice_3: p.practices[2] ?? "",
    }))
  );

  writeCsv(
    path.join(CSV_DIR, "layer_portrait_rules.csv"),
    ["portrait_id", "priority", "high_dimensions", "low_dimensions", "high_dimensions_any", "exclude_low_dimensions", "exclude_high_dimensions", "min_low_count", "require_no_high"],
    LAYER_PORTRAIT_RULES.map((r) => ({
      portrait_id: r.portrait_id,
      priority: String(r.priority),
      high_dimensions: r.high_dimensions ?? "",
      low_dimensions: r.low_dimensions ?? "",
      high_dimensions_any: r.high_dimensions_any ?? "",
      exclude_low_dimensions: r.exclude_low_dimensions ?? "",
      exclude_high_dimensions: r.exclude_high_dimensions ?? "",
      min_low_count: r.min_low_count ?? "",
      require_no_high: r.require_no_high ?? "",
    }))
  );

  writeCsv(
    path.join(CSV_DIR, "core_portraits.csv"),
    ["id", "title", "short_summary", "long_summary", "image_key", "image_prompt", "primary_tension", "resource_description", "blocked_description", "philosophy_1", "philosophy_2", "practice_1", "practice_2", "practice_3"],
    PORTRAITS.map((p) => ({
      id: p.id,
      title: p.title,
      short_summary: p.shortSummary,
      long_summary: p.longSummary,
      image_key: p.imageKey,
      image_prompt: p.imagePrompt,
      primary_tension: p.primaryTension,
      resource_description: p.resourceDescription,
      blocked_description: p.blockedDescription,
      philosophy_1: p.philosophyLens[0] ?? "",
      philosophy_2: p.philosophyLens[1] ?? "",
      practice_1: p.practices[0] ?? "",
      practice_2: p.practices[1] ?? "",
      practice_3: p.practices[2] ?? "",
    }))
  );

  const pmrRows: Record<string, string>[] = [];
  for (const p of PORTRAITS) {
    for (const r of p.matchRules) {
      pmrRows.push({
        rule_id: r.id,
        portrait_id: p.id,
        priority: String(r.priority),
        required_layers: (r.requiredCompletedLayers ?? []).join("|"),
        high_dimensions: (r.highDimensions ?? []).join("|"),
        low_dimensions: (r.lowDimensions ?? []).join("|"),
        high_layers: (r.highLayers ?? []).join("|"),
        low_layers: (r.lowLayers ?? []).join("|"),
        tension_ids: (r.tensionIds ?? []).join("|"),
      });
    }
  }
  writeCsv(
    path.join(CSV_DIR, "portrait_match_rules.csv"),
    ["rule_id", "portrait_id", "priority", "required_layers", "high_dimensions", "low_dimensions", "high_layers", "low_layers", "tension_ids"],
    pmrRows
  );

  writeCsv(
    path.join(CSV_DIR, "tension_rules.csv"),
    ["id", "scope", "layer_scope", "title", "description", "priority", "required_layers", "related_dimensions", "related_layers", "high_dimensions", "low_dimensions", "high_layers", "low_layers"],
    TENSION_RULES
  );

  const philRows: Record<string, string>[] = [];
  for (const layer of LAYER_ORDER) {
    for (const text of PHILOSOPHY_BY_LAYER[layer] ?? []) {
      philRows.push({ layer, text });
    }
  }
  writeCsv(path.join(CSV_DIR, "philosophy.csv"), ["layer", "text"], philRows);

  const pracRows: Record<string, string>[] = [];
  for (const layer of LAYER_ORDER) {
    for (const text of PRACTICES_BY_LAYER[layer] ?? []) {
      pracRows.push({ layer, text });
    }
  }
  writeCsv(path.join(CSV_DIR, "practices.csv"), ["layer", "text"], pracRows);

  const imagePaths = buildPortraitImagePaths(
    PORTRAITS.map((p) => p.imageKey),
    LAYER_PORTRAITS.map((p) => p.imageKey)
  );
  writeCsv(
    path.join(CSV_DIR, "portrait_images.csv"),
    ["image_key", "path"],
    Object.entries(imagePaths).map(([image_key, p]) => ({ image_key, path: p }))
  );

  writeCsv(
    path.join(CSV_DIR, "full_title_suffixes.csv"),
    ["suffix"],
    FULL_SUFFIX.map((suffix) => ({ suffix }))
  );

  console.log(`✓ Exported CSV files to ${CSV_DIR}`);
}

main();
