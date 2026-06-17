"use client";

import { useState } from "react";
import type { DimensionResult } from "@/lib/types";
import { MaterialIcon } from "./MaterialIcon";

type DetailDataAccordionProps = {
  dimensionResults: DimensionResult[];
};

export function DetailDataAccordion({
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0">
          {dimensionResults.map((d) => (
            <div
              key={d.key}
              className="flex justify-between border-b border-outline-variant/20 py-2 gap-4 text-sm"
            >
              <span className="text-on-surface shrink-0">{d.label}</span>
              <span className="text-on-surface-variant text-right">
                {d.levelLabel} · {Math.round(d.normalizedScore)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
