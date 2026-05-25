"use client";

import { useState } from "react";
import type { DimensionResult, LayerResult } from "@/lib/types";
import { MaterialIcon } from "./MaterialIcon";

type DetailDataAccordionProps = {
  layerResults: LayerResult[];
  dimensionResults: DimensionResult[];
};

export function DetailDataAccordion({
  layerResults,
  dimensionResults,
}: DetailDataAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <section className="mt-12 border-t border-outline-variant/30">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-8 text-on-surface hover:text-primary transition-colors group"
      >
        <span className="font-label-caps text-[11px] text-outline group-hover:text-primary transition-colors normal-case tracking-widest">
          详细数据视图
        </span>
        <MaterialIcon
          name="expand_more"
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 bg-surface-container-low/50 border border-outline-variant/20 ${
          open ? "max-h-[800px] p-8 md:p-10" : "max-h-0 p-0 border-0"
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h4 className="font-label-caps text-primary mb-4">层面概览</h4>
            <div className="space-y-2 text-sm">
              {layerResults.map((l) => (
                <div
                  key={l.key}
                  className="flex justify-between border-b border-outline-variant/20 py-2"
                >
                  <span className="text-on-surface">{l.label}</span>
                  <span className="text-on-surface-variant">
                    {l.levelLabel} · {Math.round(l.normalizedScore)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-label-caps text-primary mb-4">维度明细</h4>
            <div className="space-y-2 text-sm max-h-64 overflow-y-auto">
              {dimensionResults.map((d) => (
                <div
                  key={d.key}
                  className="flex justify-between border-b border-outline-variant/20 py-2 gap-4"
                >
                  <span className="text-on-surface shrink-0">{d.label}</span>
                  <span className="text-on-surface-variant text-right">
                    {d.levelLabel} · {Math.round(d.normalizedScore)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
