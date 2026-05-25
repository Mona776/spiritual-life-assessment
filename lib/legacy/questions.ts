import type { Question } from "../types";

export const QUESTIONS: Question[] = [
  // A. 价值层面 - 道德直觉
  { id: "q1", index: 1, layer: "value", dimension: "moral_intuition", text: "做了违背自己原则的事，我会反复回想。", reverse: false },
  { id: "q2", index: 2, layer: "value", dimension: "moral_intuition", text: "看到别人通过不正当方式获得好处，我内心会明显不舒服。", reverse: false },
  { id: "q3", index: 3, layer: "value", dimension: "moral_intuition", text: "我觉得很多事情没有必要分得太清楚，对错并不重要。", reverse: true },
  { id: "q4", index: 4, layer: "value", dimension: "moral_intuition", text: "即使现实复杂，我仍然相信有些事是不能轻易妥协的。", reverse: false },
  { id: "q5", index: 5, layer: "value", dimension: "moral_intuition", text: "做了正确但吃亏的事，我通常不会后悔。", reverse: false },
  // 财富观念
  { id: "q6", index: 6, layer: "value", dimension: "wealth_view", text: "我很清楚自己努力赚钱最终是为了什么。", reverse: false },
  { id: "q7", index: 7, layer: "value", dimension: "wealth_view", text: "如果不上班或没有收入增长，我会很难证明自己的价值。", reverse: true },
  { id: "q8", index: 8, layer: "value", dimension: "wealth_view", text: "我认为钱可以解决大部分人生问题。", reverse: true },
  { id: "q9", index: 9, layer: "value", dimension: "wealth_view", text: "在收入和热爱发生冲突时，我至少知道自己真正看重什么。", reverse: false },
  { id: "q10", index: 10, layer: "value", dimension: "wealth_view", text: "即使赚得更多，我也未必会感到更快乐。", reverse: false },
  // 审美价值
  { id: "q11", index: 11, layer: "value", dimension: "aesthetic_value", text: "最近一次让我觉得「这就是我想要的生活」的时刻，我记得很清楚。", reverse: false },
  { id: "q12", index: 12, layer: "value", dimension: "aesthetic_value", text: "除了赚钱、学习和完成任务，我仍然会真正享受一些事情。", reverse: false },
  { id: "q13", index: 13, layer: "value", dimension: "aesthetic_value", text: "如果有半年时间不做任何「有用」的事，我知道自己想怎么生活。", reverse: false },
  { id: "q14", index: 14, layer: "value", dimension: "aesthetic_value", text: "我觉得自己现在的生活是有质感的。", reverse: false },
  { id: "q15", index: 15, layer: "value", dimension: "aesthetic_value", text: "我已经很久没有因为一件无用但美好的事感到满足。", reverse: true },
  // B. 认知层面 - 认知整合
  { id: "q16", index: 16, layer: "cognition", dimension: "cognitive_integration", text: "遇到想不通的事，我会一直想，直到非常疲惫。", reverse: true },
  { id: "q17", index: 17, layer: "cognition", dimension: "cognitive_integration", text: "别人的一句话，有时会让我长时间陷入反复思考。", reverse: true },
  { id: "q18", index: 18, layer: "cognition", dimension: "cognitive_integration", text: "做决定时，我能在分析和直觉之间找到平衡。", reverse: false },
  { id: "q19", index: 19, layer: "cognition", dimension: "cognitive_integration", text: "别人说我「想太多」，我通常承认但很难停下来。", reverse: true },
  { id: "q20", index: 20, layer: "cognition", dimension: "cognitive_integration", text: "我比较清楚自己「知道但做不到」的原因是什么。", reverse: false },
  // 学习意愿
  { id: "q21", index: 21, layer: "cognition", dimension: "learning_willingness", text: "现在让我焦虑的事，和几年前本质上还是同一类。", reverse: true },
  { id: "q22", index: 22, layer: "cognition", dimension: "learning_willingness", text: "我学了很多东西，但仍然觉得没有真正过好自己的生活。", reverse: true },
  { id: "q23", index: 23, layer: "cognition", dimension: "learning_willingness", text: "如果不为了升职、赚钱或竞争，我不确定自己还想学什么。", reverse: true },
  { id: "q24", index: 24, layer: "cognition", dimension: "learning_willingness", text: "我现在学习的动力，更多来自真正想成长，而不是怕被落下。", reverse: false },
  { id: "q25", index: 25, layer: "cognition", dimension: "learning_willingness", text: "我能区分「懂很多道理」和「真正把生活过好」。", reverse: false },
  // 知识结构
  { id: "q26", index: 26, layer: "cognition", dimension: "knowledge_structure", text: "我意识到算法推荐的内容正在影响我的兴趣和判断。", reverse: false },
  { id: "q27", index: 27, layer: "cognition", dimension: "knowledge_structure", text: "我现在获取信息的方式主要是主动选择，而不是被动刷到。", reverse: false },
  { id: "q28", index: 28, layer: "cognition", dimension: "knowledge_structure", text: "我有自己的判断标准，用来评估一个观点是否可靠。", reverse: false },
  { id: "q29", index: 29, layer: "cognition", dimension: "knowledge_structure", text: "信息越多，我反而越焦虑，而不是越清晰。", reverse: true },
  { id: "q30", index: 30, layer: "cognition", dimension: "knowledge_structure", text: "碎片化学习让我觉得自己懂很多，但实际很难形成体系。", reverse: true },
  // C. 生命层面 - 创造力
  { id: "q31", index: 31, layer: "life", dimension: "creativity", text: "现在很多事情换个人来做，结果似乎也不会有什么不同。", reverse: true },
  { id: "q32", index: 32, layer: "life", dimension: "creativity", text: "有一件事，我做起来不是为了结果，而是因为过程本身让我投入。", reverse: false },
  { id: "q33", index: 33, layer: "life", dimension: "creativity", text: "我觉得每天都在重复昨天，很少有新鲜感。", reverse: true },
  { id: "q34", index: 34, layer: "life", dimension: "creativity", text: "如果人生只剩赚钱和完成任务，我会觉得难以接受。", reverse: false },
  { id: "q35", index: 35, layer: "life", dimension: "creativity", text: "我能说出至少一样「带有我自己痕迹」的东西。", reverse: false },
  // 意义感
  { id: "q36", index: 36, layer: "life", dimension: "meaning", text: "如果生命只剩一年，我会立刻停止很多现在正在做的事。", reverse: true },
  { id: "q37", index: 37, layer: "life", dimension: "meaning", text: "我有过「活着没什么意思」的时刻。", reverse: true, safetyFlag: true },
  { id: "q38", index: 38, layer: "life", dimension: "meaning", text: "我觉得自己现在做的事是有意义的，也能说清楚意义在哪里。", reverse: false },
  { id: "q39", index: 39, layer: "life", dimension: "meaning", text: "如果不需要向任何人证明自己，我会不知道该做什么。", reverse: true },
  { id: "q40", index: 40, layer: "life", dimension: "meaning", text: "我经常问自己「为什么活着」，但很难得到稳定答案。", reverse: true, safetyFlag: true },
  // 自我认同
  { id: "q41", index: 41, layer: "life", dimension: "self_identity", text: "抛开职位、身份、家庭角色，我仍然知道自己是谁。", reverse: false },
  { id: "q42", index: 42, layer: "life", dimension: "self_identity", text: "我知道自己真正想要什么，而不只是社会觉得我该要什么。", reverse: false },
  { id: "q43", index: 43, layer: "life", dimension: "self_identity", text: "我大部分时候是在活成别人期待的样子。", reverse: true },
  { id: "q44", index: 44, layer: "life", dimension: "self_identity", text: "我理想中「最好的自己」和现在的我之间，并不是完全断裂的。", reverse: false },
  { id: "q45", index: 45, layer: "life", dimension: "self_identity", text: "在重要关系里，我比较清楚自己是谁、要什么、不能接受什么。", reverse: false },
  // D. 社会层面 - 关系建构
  { id: "q46", index: 46, layer: "social", dimension: "relationship_building", text: "认识的人越来越多，但能说心里话的人越来越少。", reverse: true },
  { id: "q47", index: 47, layer: "social", dimension: "relationship_building", text: "和某些人相处后，我会有被掏空的感觉。", reverse: true },
  { id: "q48", index: 48, layer: "social", dimension: "relationship_building", text: "我常常不好意思拒绝别人的请求。", reverse: true },
  { id: "q49", index: 49, layer: "social", dimension: "relationship_building", text: "别人眼中的我，和我自己眼中的我，大体上是同一个人。", reverse: false },
  { id: "q50", index: 50, layer: "social", dimension: "relationship_building", text: "在关系里，我知道自己的位置和边界。", reverse: false },
  // 责任意识
  { id: "q51", index: 51, layer: "social", dimension: "responsibility", text: "我有一种「在为别人活着」的感觉。", reverse: true },
  { id: "q52", index: 52, layer: "social", dimension: "responsibility", text: "如果可以放下一个责任，我很确定是哪一个。", reverse: true },
  { id: "q53", index: 53, layer: "social", dimension: "responsibility", text: "我为家庭、工作或重要关系付出很多，但其中有些是我真心愿意承担的。", reverse: false },
  { id: "q54", index: 54, layer: "social", dimension: "responsibility", text: "我常说「等我忙完这些就休息」，但这些事情好像永远忙不完。", reverse: true },
  { id: "q55", index: 55, layer: "social", dimension: "responsibility", text: "我有被某些责任困住、走不出来的感觉。", reverse: true },
  // 爱的能力
  { id: "q56", index: 56, layer: "social", dimension: "love_capacity", text: "我最近曾经对重要的人表达过「我在乎你」或类似意思。", reverse: false },
  { id: "q57", index: 57, layer: "social", dimension: "love_capacity", text: "明明很在乎一个人，但我常常说不出口。", reverse: true },
  { id: "q58", index: 58, layer: "social", dimension: "love_capacity", text: "关系出现裂痕时，我更倾向于处理，而不是逃避。", reverse: false },
  { id: "q59", index: 59, layer: "social", dimension: "love_capacity", text: "如果最在意的人突然离开，我完全无法想象自己如何面对。", reverse: true },
  { id: "q60", index: 60, layer: "social", dimension: "love_capacity", text: "我比较清楚「被爱」和「被需要」对我来说有什么不同。", reverse: false },
];

export function getQuestionsForLayers(layers: string[]): Question[] {
  const set = new Set(layers);
  return QUESTIONS.filter((q) => set.has(q.layer)).sort((a, b) => a.index - b.index);
}
