"use client";

import type { KeyboardEvent, MouseEvent } from "react";
import { LAYER_ICONS } from "@/lib/layerIcons";
import type { LayerKey, TestModule } from "@/lib/types";
import { LayerSelectIndicator } from "./LayerSelectIndicator";
import { MaterialIcon } from "./MaterialIcon";

const DIMENSION_LABELS: Record<string, string> = {
  moral_intuition: "道德直觉",
  wealth_view: "财富观念",
  aesthetic_value: "审美价值",
  cognitive_integration: "认知整合",
  learning_willingness: "学习意愿",
  knowledge_structure: "知识结构",
  creativity: "创造力",
  meaning: "意义感",
  self_identity: "自我认同",
  relationship_building: "关系建构",
  responsibility: "责任意识",
  love_capacity: "爱的能力",
};

const LAYER_EN: Record<LayerKey, string> = {
  value: "Value",
  cognition: "Cognition",
  life: "Life",
  social: "Social",
};

export type LayerCardStatus = "completed" | "pending";

type LayerSelectionCardProps = {
  module: TestModule;
  selected: boolean;
  status: LayerCardStatus;
  onToggle: (layer: LayerKey) => void;
  onViewReport?: (layer: LayerKey) => void;
};

export function LayerSelectionCard({
  module,
  selected,
  status,
  onToggle,
  onViewReport,
}: LayerSelectionCardProps) {
  const isCompleted = status === "completed";

  const handleCardClick = () => {
    onToggle(module.layer);
  };

  const handleCardKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle(module.layer);
    }
  };

  const handleViewReport = (e: MouseEvent) => {
    e.stopPropagation();
    onViewReport?.(module.layer);
  };

  return (
    <div className="block h-full">
      <div
        role="button"
        tabIndex={0}
        onClick={handleCardClick}
        onKeyDown={handleCardKeyDown}
        className={`tension-card group h-full p-8 border relative overflow-hidden flex flex-col transition-all duration-300 outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-primary/40 ${
          selected
            ? "bg-surface-bright border-primary shadow-[0_4px_20px_-2px_rgba(39,46,32,0.1)]"
            : isCompleted
              ? "bg-surface-container-low/60 border-outline-variant/40"
              : "bg-surface-container-low border-outline-variant/30 hover:border-primary/35"
        }`}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <MaterialIcon
            name={LAYER_ICONS[module.layer]}
            className={`shrink-0 ${
              isCompleted && !selected ? "text-on-surface-variant/50" : "text-primary"
            }`}
            size={32}
          />
          {isCompleted ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-label-caps tracking-wider text-primary normal-case shrink-0">
              <MaterialIcon name="check_circle" filled size={14} />
              已完成
            </span>
          ) : (
            <LayerSelectIndicator
              checked={selected}
              label={`${module.title}已选中`}
              className="shrink-0 mt-0.5"
            />
          )}
        </div>

        <div className="mb-3">
          <h3
            className={`font-display text-2xl ${
              isCompleted && !selected ? "text-on-surface-variant" : "text-primary"
            }`}
          >
            {LAYER_EN[module.layer]} {module.title}
          </h3>
        </div>
        <p className="text-on-surface-variant mb-6 leading-relaxed flex-grow">
          {module.description}
        </p>
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2 font-label-caps text-on-surface-variant/70">
            <span className="w-1 h-1 bg-outline rounded-full" />
            子维度
          </div>
          <ul className="text-on-surface space-y-1">
            {module.dimensions.map((d) => (
              <li key={d} className="italic text-sm">
                · {DIMENSION_LABELS[d]}
              </li>
            ))}
          </ul>
        </div>

        {isCompleted && onViewReport && (
          <button
            type="button"
            onClick={handleViewReport}
            className="mb-4 w-full py-2.5 border border-primary/30 text-primary text-xs font-label-caps tracking-wider hover:bg-primary/5 transition-colors"
          >
            查看{module.title}报告
          </button>
        )}

        <div className="flex justify-between items-center border-t border-outline-variant/20 pt-3 mt-auto">
          <span className="font-label-caps text-on-surface-variant/60">15 题</span>
          <span className="font-label-caps text-on-surface-variant/60">
            约 {module.estimatedMinutes} 分钟
          </span>
        </div>
      </div>
    </div>
  );
}
