"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { LayerSelectIndicator } from "@/components/LayerSelectIndicator";
import { MaterialIcon } from "@/components/MaterialIcon";
import { getContent } from "@/lib/content";
import { LAYER_ICONS } from "@/lib/layerIcons";
import { LAYER_ORDER, TEST_MODULES } from "@/lib/modules";
import { scrollToTop } from "@/lib/scroll";
import { beginTestRun, saveSession } from "@/lib/storage";
import type { LayerKey } from "@/lib/types";

const dimensionLabelsByLayer = () => {
  const dims = getContent().dimensions;
  const map = {} as Record<LayerKey, string[]>;
  for (const layer of LAYER_ORDER) {
    map[layer] = dims
      .filter((d) => d.layer === layer)
      .map((d) => d.label);
  }
  return map;
};

export function LandingModulePicker() {
  const router = useRouter();
  const dimLabels = useMemo(() => dimensionLabelsByLayer(), []);
  const [selected, setSelected] = useState<LayerKey[]>([...LAYER_ORDER]);

  const toggle = (layer: LayerKey) => {
    setSelected((prev) =>
      prev.includes(layer)
        ? prev.filter((l) => l !== layer)
        : LAYER_ORDER.filter((l) => [...prev, layer].includes(l))
    );
  };

  const startSelected = () => {
    const layers = LAYER_ORDER.filter((l) => selected.includes(l));
    if (layers.length === 0) return;
    const session = beginTestRun(layers, layers.length === 4 ? "full" : "partial");
    saveSession(session);
    router.push("/test");
    scrollToTop();
  };

  const startFull = () => {
    const session = beginTestRun([...LAYER_ORDER], "full");
    saveSession(session);
    router.push("/test");
    scrollToTop();
  };

  return (
    <section
      id="module-selection"
      className="mx-auto max-w-[1280px] px-6 md:px-10 py-16 md:py-20"
    >
      <div className="mb-16 text-center">
        <h2 className="font-display text-3xl text-primary mb-4">
          选择你想先了解的层面
        </h2>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
          可单层、组合或完整测试。每层 15 题，完成更多层面后报告会更完整。
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {TEST_MODULES.map((mod) => {
          const isSelected = selected.includes(mod.layer);
          const labels = dimLabels[mod.layer] ?? [];
          return (
            <label
              key={mod.layer}
              className={`module-card group cursor-pointer bg-surface-container-lowest border border-outline-variant/50 p-8 flex flex-col transition-all duration-300 hover:border-primary/40 relative rounded-lg ${
                isSelected ? "selected" : ""
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => toggle(mod.layer)}
                className="sr-only peer"
              />
              <div className="flex items-start justify-between gap-3 mb-4">
                <MaterialIcon
                  name={LAYER_ICONS[mod.layer]}
                  className="text-4xl text-primary/80 shrink-0"
                />
                <LayerSelectIndicator
                  checked={isSelected}
                  label={`${mod.title}已选中`}
                  className="shrink-0 mt-0.5"
                />
              </div>
              <div className="mb-6">
                <h3 className="font-display text-2xl text-primary mb-2">
                  {mod.title}
                </h3>
                <p className="text-[10px] font-label-caps text-on-surface-variant/70 mb-4 normal-case tracking-widest">
                  {mod.subtitle}
                </p>
              </div>
              <ul className="text-sm text-on-surface-variant space-y-2 flex-grow">
                {labels.map((label) => (
                  <li key={label} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary/40 rounded-full shrink-0" />
                    {label}
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-outline-variant/20 flex justify-between items-center text-on-surface-variant/60 font-label-caps text-[10px] normal-case">
                <span>15 题</span>
                <span className="flex items-center gap-1">
                  <MaterialIcon name="schedule" size={14} />
                  约 {mod.estimatedMinutes} 分钟
                </span>
              </div>
            </label>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-6">
        <button
          type="button"
          onClick={startSelected}
          disabled={selected.length === 0}
          className="bg-primary text-on-primary px-16 py-4 font-display text-xl rounded hover:bg-primary-container transition-all shadow-lg shadow-primary/10 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          开始所选测试
        </button>
        <button
          type="button"
          onClick={startFull}
          className="text-primary font-label-caps normal-case tracking-widest hover:underline flex items-center gap-2"
        >
          做完整测试（60 题，约 30 分钟）
          <MaterialIcon name="open_in_new" size={16} />
        </button>
      </div>
    </section>
  );
}
